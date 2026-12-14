'use client';

import Link from 'next/link';
import { Wordmark } from '@/components/ui';
import { ThemeToggle } from '@/components/theme-toggle';
import { Medal } from '@/components/medal';
import { hasPassed, isChampion, isMaster, nextLevel, SESSION_SKILL_NAMES, SESSION_SKILLS, type Session, type StepRecord } from '@/lib/sessions/shared';
import { useSessionProgress } from '@/lib/sessions/use-progress';
import '@/components/mock/mock.css';
import '@/app/sessions/sessions.css';

/** All levelled sessions with the badges earned so far. */
export function SessionHub({ sessions }: { sessions: Pick<Session, 'id' | 'skill' | 'title'>[] }) {
  const { done: saved, failed, retry } = useSessionProgress();
  const done = saved ?? [];
  return (
    <div className="mk">
      <header className="mk-top"><Wordmark /><div className="mk-title"><small>Practice</small><b>Levelled practice</b></div><ThemeToggle /><Link className="btn secondary small" href="/dashboard">Dashboard</Link></header>
      <main className="mk-body">
        <div className="ls-intro">
          <p className="label">Levelled practice · by Smart Labs</p>
          <h1>Beginner, Medium, then Hard</h1>
          <p className="muted">Each session has three steps of 5 questions. Score 4 or more to earn the badge and open the next step.</p>
        </div>
        {failed && <p role="alert" className="form-error">Your badges could not be loaded. <button type="button" className="btn secondary small" onClick={() => void retry()}>Try again</button></p>}
        <SessionBadges sessions={sessions} done={done} />
      </main>
    </div>
  );
}

/** Every session by skill, with its medals and where to go next. Also shown on the profile page. */
export function SessionBadges({ sessions, done }: { sessions: Pick<Session, 'id' | 'skill' | 'title'>[]; done: StepRecord[] }) {
  return <>
    {SESSION_SKILLS.map(skill => {
      const list = sessions.filter(s => s.skill === skill), name = SESSION_SKILL_NAMES[skill], champion = isChampion(done, sessions, skill);
      return (
        <section key={skill} id={skill} className="ls-skill" aria-labelledby={`h-${skill}`}>
          <div className="section-head"><h2 id={`h-${skill}`}>{name}</h2>
            <span className={`tag${champion ? ' accent' : ''}`}>{champion ? `★ ${name} Champion` : `${name} Champion: ${list.filter(s => isMaster(done, s.id)).length} of ${list.length} sessions mastered`}</span></div>
          <div className="ls-grid">
            {list.map(s => (
              <Link key={s.id} className="ls-card" href={`/sessions/${s.id}`}>
                <b>{s.title}</b>
                <span className="ls-medals">{(['bronze', 'silver', 'gold'] as const).map((b, i) => <Medal key={b} badge={b} earned={hasPassed(done, s.id, i + 1)} />)}</span>
                <span className="muted">{isMaster(done, s.id) ? 'Session Master · practise again →' : done.some(r => r.sessionId === s.id) ? `Continue with Step ${nextLevel(done, s.id)} →` : 'Start Step 1 →'}</span>
              </Link>
            ))}
          </div>
        </section>
      );
    })}
  </>;
}
