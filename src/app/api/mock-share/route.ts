import { NextResponse } from 'next/server';
import { uidFrom } from '@/lib/admin.server';
import { shareMock } from '@/lib/mock-share.server';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';
export const maxDuration = 60;

/** Make (or reuse) the lecturer link for one of the student's own finished mocks. */
export async function POST(request: Request) {
  const who = await uidFrom(request);
  if (!who) return NextResponse.json({ error: 'Please sign in.', code: 'UNAUTHENTICATED' }, { status: 401 });
  const { attemptId } = await request.json().catch(() => ({}));
  if (typeof attemptId !== 'string' || !/^[\w-]{1,80}$/.test(attemptId)) return NextResponse.json({ error: 'Unknown mock attempt.' }, { status: 400 });
  try {
    const token = await shareMock(who.uid, attemptId);
    if (!token) return NextResponse.json({ error: 'This mock has not been marked yet.' }, { status: 404 });
    return NextResponse.json({ url: `${new URL(request.url).origin}/report/${token}` });
  } catch (e) {
    console.error('[mock-share]', e);
    return NextResponse.json({ error: 'Could not make the link. Please try again.' }, { status: 500 });
  }
}
