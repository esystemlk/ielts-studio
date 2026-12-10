import { NextResponse } from 'next/server';
import { FieldValue } from 'firebase-admin/firestore';
import { adminDb, uidFrom } from '@/lib/admin.server';
import { planOf } from '@/lib/plans';
import { isCatalogTest, loadTest } from '@/lib/catalog';
import { writingDay } from '@/lib/writing/limits';
import { acceptedAnswers, explainAnswer, groupText } from '@/lib/explain.server';
import { AiBusyError } from '@/lib/writing/gemini.server';
import type { LayoutGroup } from '@/components/ielts/exam-paper';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';
export const maxDuration = 60;

// shortcut: one generous daily cap protects the AI keys from a runaway client; make it per-plan if Plus needs a smaller one.
const DAILY_CAP = 150;

/** AI feedback on one marked Reading/Listening answer. Plus and Unlimited only. */
export async function POST(request: Request) {
  const who = await uidFrom(request);
  if (!who) return NextResponse.json({ error: 'Please sign in to get AI feedback.', code: 'UNAUTHENTICATED' }, { status: 401 });

  const body = await request.json().catch(() => ({}));
  const skill = body.skill === 'reading' || body.skill === 'listening' ? body.skill : null;
  const testId = String(body.testId ?? '');
  const q = Number(body.question);
  const answer = typeof body.answer === 'string' ? body.answer.slice(0, 200) : '';
  const m = testId.match(/^cambridge-(\d+)-test-([1-4])$/);
  if (!skill || !m || !isCatalogTest(skill, testId) || !Number.isInteger(q) || q < 1 || q > 40) {
    return NextResponse.json({ error: 'Unknown question.' }, { status: 400 });
  }

  const db = adminDb();
  const user = db.collection('users').doc(who.uid);
  const dayRef = user.collection('studio_usage').doc(writingDay());
  const [profile, day] = await Promise.all([user.get(), dayRef.get()]);
  if (planOf(profile.data()) === 'free') {
    return NextResponse.json({ error: 'AI feedback on answers comes with Plus and Unlimited.', code: 'UPGRADE' }, { status: 402 });
  }
  if ((day.data()?.explain ?? 0) >= DAILY_CAP) {
    return NextResponse.json({ error: 'You have used today’s AI feedback. It resets tomorrow.', code: 'LIMIT' }, { status: 429 });
  }

  const data = await loadTest(skill, testId) as { title: string; layout: LayoutGroup[]; passages?: { title: string; intro?: string; paragraphs: { ref?: string; text: string }[] }[] };
  const group = data.layout?.find(g => q >= g.from && q <= g.to);
  const accepted = await acceptedAnswers(skill, Number(m[1]), Number(m[2]), q);
  if (!group || !accepted) return NextResponse.json({ error: 'Unknown question.' }, { status: 400 });
  const p = skill === 'reading' ? data.passages?.[group.part] : undefined;
  const passage = p ? [p.title, p.intro, ...p.paragraphs.map(x => (x.ref ? `${x.ref} ` : '') + x.text)].filter(Boolean).join('\n') : undefined;

  try {
    const explanation = await explainAnswer({ skill, title: data.title, question: q, group: groupText(group, q), accepted, answer, passage });
    await dayRef.set({ explain: FieldValue.increment(1) }, { merge: true });
    return NextResponse.json({ explanation }, { headers: { 'Cache-Control': 'no-store' } });
  } catch (e) {
    if (e instanceof AiBusyError) return NextResponse.json({ error: 'The AI teacher is busy right now. Please try again in a moment.', code: 'AI_BUSY' }, { status: 503 });
    console.error('[explain] failed', e instanceof Error ? e.message : e);
    return NextResponse.json({ error: 'AI feedback is not available right now. Please try again later.' }, { status: 500 });
  }
}
