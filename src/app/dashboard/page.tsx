'use client';

import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { ThemeToggle } from '@/components/theme-toggle';
import { useRouter } from 'next/navigation';
import { signOut } from 'firebase/auth';
import { collection, doc, getDoc, getDocs, limit, orderBy, query } from 'firebase/firestore';
import { useAuth, useFirestore, useUser } from '@/firebase';
import { RequireAuth } from '@/components/require-auth';
import './dashboard.css';
import '@/app/profile/profile.css';
import { Pic, Wordmark } from '@/components/ui';
import { CountUp, WordsReveal } from '@/components/motion';
import { PLAN_PRICES, planLabel, planOf } from '@/lib/plans';
import { SESSION_SKILL_NAMES } from '@/lib/sessions/shared';

type Profile = Record<string, any>; // eslint-disable-line @typescript-eslint/no-explicit-any
interface MockResult { title: string; overall: number; listening: { band: number }; reading: { band: number }; writing: { band: number } }

const TIPS = [
  'In Listening, the answers come in the same order as the questions. If you miss one, move on.',
  'In Reading, skim the passage first for its structure, then scan for the words in each question.',
  'Writing Task 2 is worth twice as much as Task 1, so give it about 40 minutes.',
  'Check the word limit: "NO MORE THAN TWO WORDS" means a three-word answer is marked wrong.',
  'Spelling counts in Listening and Reading. Practise common words like accommodation and environment.',
  'For True / False / Not Given, Not Given means the passage says nothing about it, not that it is false.',
  'In Task 1, write an overview of the main trends. It is the single biggest step up in band.',
];
const band = (n?: number) => (typeof n === 'number' ? n.toFixed(1) : '—');
const daysUntil = (iso?: string) => {
  if (!iso) return null;
  const ms = new Date(`${iso}T00:00:00`).getTime() - new Date(new Date().toDateString()).getTime();
  return Number.isFinite(ms) && ms >= 0 ? Math.round(ms / 86400000) : null;
};
const greeting = () => { const h = new Date().getHours(); return h < 12 ? 'Good morning' : h < 18 ? 'Good afternoon' : 'Good evening'; };

function Dashboard() {
  const router = useRouter();
  const auth = useAuth();
  const db = useFirestore();
  const { user } = useUser();
  const [profile, setProfile] = useState<Profile | null>(null);
  const [mocks, setMocks] = useState<{ id: string; result: MockResult; at: Date | null }[] | null>(null);

  useEffect(() => {
    if (!user) return;
    let live = true;
    // Same users/{uid} profile and mock history as smartlabs.lk.
    getDoc(doc(db, 'users', user.uid)).then(s => live && setProfile(s.data() ?? {})).catch(() => live && setProfile({}));
    getDocs(query(collection(db, 'users', user.uid, 'ielts_mock_attempts'), orderBy('startedAt', 'desc'), limit(20)))
      .then(s => live && setMocks(s.docs.map(d => ({ id: d.id, result: d.data().result, at: d.data().completedAt?.toDate?.() ?? null })).filter(m => m.result)))
      .catch(() => live && setMocks([]));
    return () => { live = false; };
  }, [user, db]);

  const plan = planOf(profile);
  const latest = mocks?.[0]?.result;
  const name = (profile?.displayName || user?.displayName || user?.email || '').split(' ')[0];
  const countdown = daysUntil(profile?.ieltsTestDate);
  const target = profile?.ieltsTargetBand as number | undefined;
  const mockCredits = (profile?.ieltsMockPaidCredits as number | undefined) ?? 0;
  const badge = plan === 'free' ? 'badge-free' : 'badge-paid';
  const skills = useMemo(() => [
    { id: 'listening', name: 'Listening', href: '/practice/listening', note: 'Free · books 15–21' },
    { id: 'reading', name: 'Reading', href: '/practice/reading', note: 'Free · books 15–21' },
    { id: 'writing', name: 'Writing', href: '/writing', note: plan === 'free' ? '1 free essay' : plan === 'plus' ? '5 a day per task' : 'No daily limit' },
    { id: 'speaking', name: 'Speaking', href: '/speaking', note: plan === 'free' ? 'Plus and Unlimited' : 'Included in your plan' },
  ] as const, [plan]);

  return (
    <div className="app">
      <aside className="side">
        <Wordmark />
        <nav aria-label="Main">
          <Link href="/dashboard" aria-current="page">Dashboard</Link>
          <p>Practice</p>
          {skills.map((s, i) => <Link key={s.id} href={s.href} style={{ '--i': i + 2 } as React.CSSProperties}><span className="nl"><Pic name={s.id} className={s.id === 'speaking' && plan === 'free' ? 'ic faded' : 'ic'} />{s.name}</span></Link>)}
          <Link href="/sessions"><span className="nl"><Pic name="results" />Levelled practice</span></Link>
          <p>Tests</p>
          <Link href="/mocks"><span className="nl"><Pic name="mocks" />Mock tests</span><small>${PLAN_PRICES.mock}</small></Link>
          <p>Account</p>
          <Link href="/profile"><span className="nl"><Pic name={badge} />My profile</span></Link>
          <Link className="no-app" href="/?plans"><span className="nl"><Pic name="credits" />Plans</span></Link>
          <ThemeToggle className="nav-button" withLabel />
          <button type="button" className="nav-button" onClick={() => signOut(auth).then(() => router.replace('/login'))}><span className="nl"><Pic name="signout" />Sign out</span></button>
        </nav>
        <div className="me">
          <div className="me-row"><Pic name={badge} className="me-badge" alt={`${planLabel[plan]} plan`} /><div><Link href="/profile">{profile?.displayName || user?.email}</Link><span>{profile?.ieltsModule === 'general' ? 'General Training' : 'Academic'}{target ? ` · target ${band(target)}` : ''}</span></div></div>
          <Link className={`plan-chip no-app${plan === 'free' ? ' free' : ''}`} href="/?plans">{plan === 'free' ? 'Free plan · Upgrade' : `${planLabel[plan]} plan`}</Link>
        </div>
      </aside>

      <div>
        <div className="topbar"><Wordmark badge={false} /><span className="top-right"><ThemeToggle /><Link className="btn secondary small" href="/?plans">Plans</Link><Link className="pf-face small" href="/profile" aria-label="My profile">{(name || 'S')[0].toUpperCase()}</Link></span></div>
        <div className="dash-grid">
        <main className="main">
          <section className="greeting" aria-labelledby="hello">
            <div>
              <p className="date">{new Date().toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long' })}</p>
              <WordsReveal as="h1" text={`${greeting()}${name ? `, ${name}` : ''}`} key={name} />
              <p className="plan-line"><Pic name={badge} className="plan-badge" />{planLabel[plan]} plan{plan === 'free' ? ' · Listening and Reading are free' : ''}</p>
            </div>
            <div className="facts">
              <div><span>Target</span><b className="num">{target ? <CountUp value={target} decimals={1} /> : <small>Not set</small>}</b></div>
              <div><span>Latest mock</span><b className="num">{latest ? <CountUp value={latest.overall} decimals={1} /> : <small>None yet</small>}</b></div>
              <div><span>Test day</span><b className="num">{countdown !== null ? <><CountUp value={countdown} /> <small>{countdown === 1 ? 'day' : 'days'}</small></> : <small>Not set</small>}</b></div>
            </div>
          </section>

          <section className="section" aria-labelledby="next">
            <div className="continue hero-banner">
              <div className="hero-copy">
                <p className="label" style={{ margin: 0 }}>Start practising</p>
                <h3 id="next">Free Listening and Reading tests, books 15–21</h3>
                <p>Timed like the real test, with your score and the correct answers as soon as you finish.</p>
                <span className="hero-actions"><Link className="btn accent" href="/practice/listening">Start Listening</Link><Link className="btn secondary" href="/practice/reading">Try Reading</Link></span>
              </div>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img className="hero-art" src="/studio/art/desk.webp" alt="" width={1600} height={900} />
            </div>
          </section>

          <section className="section" aria-labelledby="skills-h">
            <div className="section-head"><h2 id="skills-h">Your skills</h2><span className="muted" style={{ fontSize: 14 }}>{latest ? 'Bands from your latest mock' : 'Bands appear after a mock test'}</span></div>
            <div className="skills">
              {skills.map((s, i) => {
                const r = latest && (s.id === 'listening' || s.id === 'reading' || s.id === 'writing') ? latest[s.id] : null;
                const locked = s.id === 'speaking' && plan === 'free';
                return (
                  <Link key={s.id} className={`skill spot${locked ? ' locked' : ''}`} href={locked ? '/' : s.href} style={{ '--i': i } as React.CSSProperties}>
                    <Pic name={s.id} className={locked ? 'skill-ic faded' : 'skill-ic'} />
                    <h3>{s.name}</h3>
                    {r ? <><span className="band num"><CountUp value={r.band} decimals={1} /> <small>/ 9</small></span><span className="band-bar"><i style={{ '--w': `${(r.band / 9) * 100}%` } as React.CSSProperties} /></span></> : <span className="band soon-band">{locked ? 'Plus plan' : 'No mock yet'}</span>}
                    <p>{s.note}</p>
                    <span className="go">{locked ? 'See plans →' : 'Open →'}</span>
                  </Link>
                );
              })}
            </div>
          </section>

          <section className="section" aria-labelledby="levels-h">
            <div className="section-head"><h2 id="levels-h">Levelled practice</h2><Link href="/sessions">See your badges →</Link></div>
            <div className="catalog-grid levels">
              {([['reading', '6 sessions'], ['listening', '2 sessions'], ['grammar', '7 sessions']] as const).map(([k, n]) => (
                <Link key={k} className="catalog-card" href={`/sessions#${k}`}><b>{SESSION_SKILL_NAMES[k]}</b><span className="muted">{n} · Beginner to Hard →</span></Link>
              ))}
            </div>
          </section>

          <div className="two section">
            <section aria-labelledby="results-h">
              <div className="section-head"><h2 id="results-h" className="ic-head"><Pic name="results" />Mock results</h2></div>
              {mocks === null ? <p className="empty" role="status">Loading…</p> : mocks.length === 0 ? <p className="empty">No mock results yet. Your bands appear here after a full mock test.</p> : (
                <table className="list">
                  <thead><tr><th scope="col">Mock</th><th scope="col" className="hide-sm">Date</th><th scope="col">Overall</th></tr></thead>
                  <tbody>{mocks.slice(0, 6).map((m, i) => (
                    <tr key={m.id} style={{ '--i': i } as React.CSSProperties}><td>{m.result.title}<br /><span className="muted" style={{ fontSize: 13 }}>L {band(m.result.listening?.band)} · R {band(m.result.reading?.band)} · W {band(m.result.writing?.band)}</span></td><td className="hide-sm num muted">{m.at?.toLocaleDateString('en-GB', { day: 'numeric', month: 'short' })}</td><td className="score num">{band(m.result.overall)}</td></tr>
                  ))}</tbody>
                </table>
              )}
            </section>
            <section className="panel spot" aria-labelledby="credits-h">
              <h3 id="credits-h" className="ic-head"><Pic name="credits" />Your plan</h3>
              <div className="credit-row"><span>Plan</span><b>{planLabel[plan]}</b></div>
              <div className="credit-row"><span>Mock test credits</span><b className="num">{profile ? <CountUp value={mockCredits} /> : '—'}</b></div>
              <p className="muted" style={{ fontSize: 13, margin: '10px 0 14px' }}>Same account as Smart Labs.<span className="no-app"> Mock tests are ${PLAN_PRICES.mock} each.</span></p>
              <Link className="btn secondary small block no-app" href="/?plans">{plan === 'free' ? 'See plans' : 'Manage plan'}</Link>
            </section>
          </div>
        </main>

        <aside className="rail" aria-label="More for you">
          <Link className="rail-card spot" href="/mocks">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/studio/art/mock.webp" alt="" width={800} height={600} />
            <div>
              <p className="label">Full mock tests</p>
              <h3>Sit a complete IELTS mock</h3>
              <p>Listening, Reading and Writing, timed like test day, with an overall band and AI Writing feedback.</p>
              <span className="rail-foot"><span><b className="num">{profile ? mockCredits : '—'}</b> {mockCredits === 1 ? 'credit' : 'credits'} · ${PLAN_PRICES.mock} each</span><span className="go">Open →</span></span>
            </div>
          </Link>
          <div className="rail-card">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/studio/art/testday.webp" alt="" width={800} height={600} />
            <div>
              <p className="label">Test day</p>
              {countdown !== null
                ? <><h3><span className="num big"><CountUp value={countdown} /></span> {countdown === 1 ? 'day' : 'days'} to go</h3><p>A mock test every week or two shows how close you are to {target ? `band ${band(target)}` : 'your target'}.</p></>
                : <><h3>No test date yet</h3><p>Booked your IELTS? Add the date to <Link href="/profile">your profile</Link> and we will count down with you.</p></>}
            </div>
          </div>
          <div className="rail-card tip">
            <p className="label">Tip of the day</p>
            <p className="tip-text">{TIPS[new Date().getDate() % TIPS.length]}</p>
          </div>
        </aside>
        </div>
      </div>

      <nav className="tabbar" aria-label="Main">
        <Link href="/dashboard" aria-current="page">Home</Link>
        <Link href="/practice/listening">Listening</Link>
        <Link href="/practice/reading">Reading</Link>
        <Link href="/writing">Writing</Link>
        <Link href="/mocks">Mocks</Link>
      </nav>
    </div>
  );
}

export default function DashboardPage() {
  return <RequireAuth><Dashboard /></RequireAuth>;
}
