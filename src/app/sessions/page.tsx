import { RequireAuth } from '@/components/require-auth';
import { SessionHub } from '@/components/session-hub';
import { SESSION_LIST } from '@/lib/sessions/sessions.server';

export const metadata = { title: 'Levelled practice · IELTS Studio' };
export default function SessionsPage() {
  return <RequireAuth><SessionHub sessions={SESSION_LIST} /></RequireAuth>;
}
