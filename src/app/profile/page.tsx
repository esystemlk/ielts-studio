import { ProfilePage } from '@/components/profile-page';
import { RequireAuth } from '@/components/require-auth';
import { SESSION_LIST } from '@/lib/sessions/sessions.server';

export const metadata = { title: 'My profile' };
export default function Page() {
  return <RequireAuth><ProfilePage sessions={SESSION_LIST} /></RequireAuth>;
}
