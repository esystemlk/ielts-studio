import 'server-only';
import { randomBytes } from 'node:crypto';
import { FieldValue } from 'firebase-admin/firestore';
import { adminDb } from '@/lib/admin.server';
import { getMock } from '@/lib/ielts-mock/mocks';
import { getListeningBundle, getReadingBundle, reviewTest } from '@/lib/ielts-mock/registry.server';
import { generateWithFailover } from '@/lib/writing/gemini.server';
import type { IeltsMockResult, MockReviewQuestion } from '@/lib/ielts-mock/types';
import type { LayoutGroup, Result } from '@/components/ielts/exam-paper';

// Lecturer report links: /report/<token>. The token is the only key (anyone with the link can view),
// so it is long and random; studio_mock_shares/{token} points at users/{uid}/ielts_mock_attempts/{attemptId}.

export type ReportSkill = { label: string; raw?: number; total?: number; band: number; layout: LayoutGroup[]; answers: Record<string, string>; results: Record<number, Result>; sections?: { part: number; subtitle?: string }[] };
export type MockReport = {
  student: string; title: string; scoredAt?: string; aiReview?: string;
  overall: number; overallLabel: string;
  listening: ReportSkill | null; reading: ReportSkill | null; writing: IeltsMockResult['writing'];
};

const attemptRef = (uid: string, attemptId: string) => adminDb().collection('users').doc(uid).collection('ielts_mock_attempts').doc(attemptId);

async function loadAttempt(uid: string, attemptId: string) {
  const a = (await attemptRef(uid, attemptId).get()).data();
  if (!a || a.status !== 'completed' || !a.result) return null;
  const result = a.result as IeltsMockResult;
  const mock = getMock(String(result.mockId));
  if (!mock) return null;
  const lb = getListeningBundle(mock.listening.testId), rb = getReadingBundle(mock.reading.testId);
  if (!lb || !rb) return null;
  return {
    result, mock, lb, rb,
    listening: a.listeningAnswers ? reviewTest(lb, a.listeningAnswers) : null,
    reading: a.readingAnswers ? reviewTest(rb, a.readingAnswers) : null,
  };
}

const toResults = (rows: MockReviewQuestion[]) => Object.fromEntries(rows.map(q => [q.id, { id: q.id, answer: q.given, accepted: q.accepted, correct: q.correct }]));
const toAnswers = (rows: MockReviewQuestion[]) => Object.fromEntries(rows.map(q => [String(q.id), q.given]));

const SYSTEM = `You are an experienced IELTS lecturer writing a short review of one student's full mock test for their teacher.
Plain text only, no markdown symbols. Use exactly these four lines as headings, each followed by 2-4 sentences:
Overall:
Listening:
Reading:
Writing:
Then a final line "Study priorities:" followed by three numbered points (1. 2. 3.).
Be specific: name the question types and the kinds of mistakes (spelling, plurals, word limit, distractors, paraphrase, matching, True/False/Not Given, etc.). Under 280 words.`;

async function aiReview(a: NonNullable<Awaited<ReturnType<typeof loadAttempt>>>): Promise<string | undefined> {
  const wrong = (rows: MockReviewQuestion[] | null) => (rows ?? []).filter(q => !q.correct)
    .map(q => `Q${q.id}: ${q.prompt ? q.prompt.slice(0, 140) + ' | ' : ''}student: ${q.given.trim() || '(blank)'} | correct: ${q.accepted.join(' / ')}`).join('\n');
  const r = a.result;
  const prompt = `${r.title}. Overall band ${r.overall}.
Listening band ${r.listening.band} (${r.listening.raw}/${r.listening.total}). Wrong or blank:
${wrong(a.listening) || 'none'}

Reading band ${r.reading.band} (${r.reading.raw}/${r.reading.total}). Wrong or blank:
${wrong(a.reading) || 'none'}

Writing band ${r.writing.band}. Task 1 band ${r.writing.task1Band}: ${r.writing.task1?.overallExplanation ?? ''}
Task 2 band ${r.writing.task2Band}: ${r.writing.task2?.overallExplanation ?? ''}`;
  try {
    const { text } = await generateWithFailover({
      systemInstruction: { parts: [{ text: SYSTEM }] },
      contents: [{ role: 'user', parts: [{ text: prompt }] }],
      generationConfig: { temperature: 0.3, maxOutputTokens: 900 },
      deadlineMs: 45_000,
    });
    return text.replace(/\*\*?|#+\s/g, '').trim();
  } catch (e) {
    console.error('[mock-share] AI review failed', e instanceof Error ? e.message : e);
    return undefined;
  }
}

/** The student's share link for one finished mock: reuses the existing one, else makes it (with the AI review). */
export async function shareMock(uid: string, attemptId: string): Promise<string | null> {
  const db = adminDb();
  const mine = db.collection('users').doc(uid).collection('studio_mock_shares').doc(attemptId);
  const existing = (await mine.get()).data()?.token as string | undefined;
  if (existing) return existing;
  const a = await loadAttempt(uid, attemptId);
  if (!a) return null;
  const token = randomBytes(18).toString('base64url');
  const review = await aiReview(a);
  await db.collection('studio_mock_shares').doc(token).set({ uid, attemptId, aiReview: review ?? null, createdAt: FieldValue.serverTimestamp() });
  await mine.set({ token, createdAt: FieldValue.serverTimestamp() });
  return token;
}

/** Everything the lecturer page shows, or null for an unknown link. */
export async function loadReport(token: string): Promise<MockReport | null> {
  if (!/^[\w-]{20,40}$/.test(token)) return null;
  const db = adminDb();
  const share = (await db.collection('studio_mock_shares').doc(token).get()).data();
  if (!share) return null;
  const [a, profile] = await Promise.all([loadAttempt(share.uid, share.attemptId), db.collection('users').doc(share.uid).get()]);
  if (!a) return null;
  const r = a.result;
  const skill = (rows: MockReviewQuestion[] | null, b: typeof a.lb, label: string, s: IeltsMockResult['listening']): ReportSkill | null => rows && {
    label, raw: s.raw, total: s.total, band: s.band, layout: b.data.layout ?? [], answers: toAnswers(rows), results: toResults(rows),
    sections: b.data.sections?.map((x: { part: number; subtitle?: string }) => ({ part: x.part, subtitle: x.subtitle })),
  };
  return {
    student: String(profile.data()?.displayName || 'Student'),
    title: r.title, scoredAt: r.scoredAt, aiReview: share.aiReview ?? undefined,
    overall: r.overall, overallLabel: r.overallLabel,
    listening: skill(a.listening, a.lb, a.mock.listening.label, r.listening),
    reading: skill(a.reading, a.rb, a.mock.reading.label, r.reading),
    writing: r.writing,
  };
}
