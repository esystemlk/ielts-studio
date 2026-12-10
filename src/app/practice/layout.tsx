import '@/components/ielts/ielts-base.css';
import { RequireAuth } from '@/components/require-auth';
import { Wordmark } from '@/components/ui';
import { ThemeToggle } from '@/components/theme-toggle';

export default function PracticeLayout({ children }: { children: React.ReactNode }) {
  return (
    <RequireAuth>
      <div className="practice-top"><Wordmark /><span className="top-right"><ThemeToggle /><a className="btn secondary small" href="/dashboard">Dashboard</a></span></div>
      <div className="ielts-studio">{children}</div>
    </RequireAuth>
  );
}
