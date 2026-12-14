import { notFound } from 'next/navigation';
import { RequireAuth } from '@/components/require-auth';
import { SessionPractice } from '@/components/session-practice';
import { publicSession, SESSIONS } from '@/lib/sessions/sessions.server';

export const dynamicParams = false;
export const generateStaticParams = () => SESSIONS.map(s => ({ id: s.id }));

export default async function SessionPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const s = SESSIONS.find(x => x.id === id);
  if (!s) notFound();
  return <RequireAuth><SessionPractice session={publicSession(s)} /></RequireAuth>;
}
