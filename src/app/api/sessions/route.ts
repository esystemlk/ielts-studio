import { NextResponse } from 'next/server';
import { adminDb, uidFrom } from '@/lib/admin.server';
import { SessionError, submitLevel } from '@/lib/sessions/sessions.server';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

const signIn = () => NextResponse.json({ error: 'Please sign in.', code: 'UNAUTHENTICATED' }, { status: 401 });

/** The student's saved steps, for badges and unlocking. */
export async function GET(request: Request) {
  const who = await uidFrom(request);
  if (!who) return signIn();
  const snap = await adminDb().collection('users').doc(who.uid).collection('studio_sessions').get();
  return NextResponse.json({ done: snap.docs.map(d => d.data()) }, { headers: { 'Cache-Control': 'no-store' } });
}

/** Mark one step of a levelled session and save the result. */
export async function POST(request: Request) {
  const who = await uidFrom(request);
  if (!who) return signIn();
  const body = await request.json().catch(() => ({}));
  try {
    return NextResponse.json(await submitLevel(adminDb(), who.uid, body?.sessionId, body?.level, body?.answers), { headers: { 'Cache-Control': 'no-store' } });
  } catch (e) {
    if (e instanceof SessionError) return NextResponse.json({ error: e.message, code: e.code }, { status: e.status });
    console.error('[sessions] could not save', e);
    return NextResponse.json({ error: 'Your answers could not be saved. Please try again.' }, { status: 500 });
  }
}
