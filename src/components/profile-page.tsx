'use client';

import { useCallback, useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { EmailAuthProvider, GoogleAuthProvider, reauthenticateWithCredential, reauthenticateWithPopup, sendPasswordResetEmail, signOut, updatePassword, updateProfile } from 'firebase/auth';
import { collection, doc, getDoc, getDocs, limit, orderBy, query, setDoc } from 'firebase/firestore';
import { useAuth, useFirestore, useUser } from '@/firebase';
import { authErrorMessage, Wordmark } from '@/components/ui';
import { ThemeToggle } from '@/components/theme-toggle';
import { BADGE_NAMES, Medal } from '@/components/medal';
import { SessionBadges } from '@/components/session-hub';
import { writingTestName } from '@/lib/ielts-writing/tests';
import { planLabel, planOf } from '@/lib/plans';
import { isMaster, type Session } from '@/lib/sessions/shared';
import { useSessionProgress } from '@/lib/sessions/use-progress';
import { SPEAKING_TESTS } from '@/lib/speaking/questions';
import '@/components/mock/mock.css';
import '@/app/sessions/sessions.css';
import '@/app/profile/profile.css';

type Profile = Record<string, any>; // eslint-disable-line @typescript-eslint/no-explicit-any
interface Result { id: string; name: string; band: number; at: Date | null; href?: string }
const BANDS = [5, 5.5, 6, 6.5, 7, 7.5, 8, 8.5, 9];
const day = (d?: Date | null) => d?.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' }) ?? '';

/** The student's account in one place: details, password, badges, plan and marked results. */
export function ProfilePage({ sessions }: { sessions: Pick<Session, 'id' | 'skill' | 'title'>[] }) {
  const db = useFirestore(), auth = useAuth(), router = useRouter();
  const { user } = useUser();
  const { done: saved, failed, retry } = useSessionProgress();
  const [profile, setProfile] = useState<Profile | null>(null);
  const [profileFailed, setProfileFailed] = useState(false);
  const [results, setResults] = useState<Result[] | null>(null);
  const [resultsFailed, setResultsFailed] = useState(false);

  const load = useCallback(async () => {
    if (!user) return;
    setProfileFailed(false); setResultsFailed(false);
    const list = (name: string, by: string) => getDocs(query(collection(db, 'users', user.uid, name), orderBy(by, 'desc'), limit(20)));
    const [p, m, w, s] = await Promise.allSettled([getDoc(doc(db, 'users', user.uid)), list('ielts_mock_attempts', 'startedAt'), list('studio_writing', 'createdAt'), list('studio_speaking', 'createdAt')]);
    if (p.status === 'fulfilled') setProfile(p.value.data() ?? {}); else setProfileFailed(true);
    setResultsFailed([m, w, s].some(x => x.status === 'rejected'));
    setResults([
      ...(m.status === 'fulfilled' ? m.value.docs.filter(d => d.data().result).map(d => ({ id: d.id, name: d.data().result.title as string, band: d.data().result.overall as number, at: d.data().completedAt?.toDate?.() ?? null })) : []),
      ...(w.status === 'fulfilled' ? w.value.docs.map(d => ({ id: d.id, name: `Writing Task ${d.data().task} · ${writingTestName(d.data().testN)}`, band: d.data().band as number, at: d.data().createdAt?.toDate?.() ?? null, href: `/writing/${d.data().testN}/${d.data().task}?r=${d.id}` })) : []),
      ...(s.status === 'fulfilled' ? s.value.docs.map(d => ({ id: d.id, name: `Speaking Part ${d.data().part} · ${SPEAKING_TESTS.find(t => t.id === d.data().testId)?.theme ?? 'Speaking'}`, band: d.data().band as number, at: d.data().createdAt?.toDate?.() ?? null })) : []),
    ].sort((a, b) => (b.at?.getTime() ?? 0) - (a.at?.getTime() ?? 0)));
  }, [user, db]);
  useEffect(() => { void load(); }, [load]);

  if (!user) return null;
  const done = saved ?? [], plan = planOf(profile);
  const name = profile?.displayName || user.displayName || user.email || 'Student';
  const until = plan !== 'free' ? profile?.studioPlanExpiry?.toDate?.() as Date | undefined : undefined;
  const again = (text: string, run: () => void) => <p role="alert" className="form-error">{text} <button type="button" className="btn secondary small" onClick={run}>Try again</button></p>;

  return (
    <div className="mk">
      <header className="mk-top"><Wordmark /><div className="mk-title"><small>Account</small><b>My profile</b></div><ThemeToggle /><Link className="btn secondary small" href="/dashboard">Dashboard</Link></header>
      <main className="mk-body">
        <div className="pf-head">
          <span className="pf-face" aria-hidden="true">{name[0].toUpperCase()}</span>
          <div><h1>{name}</h1><p>{user.email}{user.metadata.creationTime ? ` · joined ${day(new Date(user.metadata.creationTime))}` : ''}</p></div>
          <button type="button" className="btn secondary small" onClick={() => signOut(auth).then(() => router.replace('/login'))}>Sign out</button>
        </div>

        {failed ? again('Your badges could not be loaded.', () => void retry()) : (
          <section className="pf-counts" aria-label="Badges earned">
            {(['bronze', 'silver', 'gold'] as const).map((b, i) => {
              const n = done.filter(r => r.level === i + 1 && r.passed).length;
              return <div key={b}><Medal badge={b} earned={n > 0} size={38} /><span><b className="num">{saved ? n : '…'}</b><span>{BADGE_NAMES[b]}</span></span></div>;
            })}
            <div><span><b className="num">{saved ? `${sessions.filter(s => isMaster(done, s.id)).length} / ${sessions.length}` : '…'}</b><span>Session Master</span></span></div>
          </section>
        )}

        <div className="pf-grid">
          {profileFailed ? <section className="mk-card">{again('Your details could not be loaded.', () => void load())}</section>
            : profile ? <Details profile={profile} onSaved={p => setProfile(x => ({ ...x, ...p }))} /> : <section className="mk-card"><p className="muted" role="status">Loading…</p></section>}
          <Password />
          <section className="mk-card" aria-labelledby="pf-plan">
            <div className="mk-head"><h3 id="pf-plan">My plan</h3></div>
            <div className="credit-row"><span>Plan</span><b>{profile ? planLabel[plan] : '…'}</b></div>
            {until && <div className="credit-row"><span>Active until</span><b>{day(until)}</b></div>}
            <div className="credit-row"><span>Mock test credits</span><b className="num">{profile ? profile.ieltsMockPaidCredits ?? 0 : '…'}</b></div>
            <Link className="btn secondary small block no-app" style={{ marginTop: 12 }} href="/?plans">{plan === 'free' ? 'See plans' : 'Manage plan'}</Link>
          </section>
          <section className="mk-card" aria-labelledby="pf-results">
            <div className="mk-head"><h3 id="pf-results">My results</h3></div>
            {resultsFailed && again('Some results could not be loaded.', () => void load())}
            {results === null ? <p className="muted" role="status">Loading…</p> : results.length ? <ul className="pf-results">{results.slice(0, 12).map(r => {
              const row = <><span>{r.name}</span><span className="muted">{day(r.at)}</span><b className="num">{r.band?.toFixed(1) ?? '–'}</b></>;
              return <li key={r.id}>{r.href ? <Link href={r.href}>{row}</Link> : <span>{row}</span>}</li>;
            })}</ul> : !resultsFailed && <p className="muted">No marked results yet. Mock tests, Writing and Speaking bands appear here.</p>}
          </section>
        </div>

        {!failed && <><h2 style={{ font: '500 26px var(--serif)', margin: '34px 0 -14px' }}>My badges</h2><SessionBadges sessions={sessions} done={done} /></>}
      </main>
    </div>
  );
}

function Details({ profile, onSaved }: { profile: Profile; onSaved: (p: Profile) => void }) {
  const db = useFirestore();
  const { user } = useUser();
  const [form, setForm] = useState({ name: profile.displayName || user?.displayName || '', module: profile.ieltsModule ?? 'academic', target: String(profile.ieltsTargetBand ?? ''), date: profile.ieltsTestDate ?? '' });
  const [busy, setBusy] = useState(false);
  const [note, setNote] = useState('');
  const [error, setError] = useState('');
  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => { setNote(''); setForm(f => ({ ...f, [k]: e.target.value })); };
  async function save(e: React.FormEvent) {
    e.preventDefault();
    const displayName = form.name.trim();
    setNote('');
    if (displayName.length < 2) { setError('Enter your full name.'); return; }
    setBusy(true); setError('');
    const p = { displayName, ieltsModule: form.module, ...(form.target ? { ieltsTargetBand: Number(form.target) } : {}), ieltsTestDate: form.date };
    try {
      await setDoc(doc(db, 'users', user!.uid), p, { merge: true });
      if (user!.displayName !== displayName) await updateProfile(user!, { displayName });
      onSaved(p); setNote('Saved. The app and Smart Labs show the same details.');
    } catch { setError('Could not save. Check your connection and try again.'); }
    setBusy(false);
  }
  return (
    <form className="mk-card" aria-labelledby="pf-details" onSubmit={save}>
      <div className="mk-head"><h3 id="pf-details">My details</h3></div>
      <div className="field"><label htmlFor="pf-name">Full name</label><input id="pf-name" autoComplete="name" maxLength={80} required value={form.name} onChange={set('name')} /></div>
      <div className="pf-pair">
        <div className="field"><label htmlFor="pf-module">Test type</label><select id="pf-module" value={form.module} onChange={set('module')}><option value="academic">Academic</option><option value="general">General Training</option><option value="unsure">Not sure yet</option></select></div>
        <div className="field"><label htmlFor="pf-target">Target band</label><select id="pf-target" value={form.target} onChange={set('target')}>{!profile.ieltsTargetBand && <option value="">Not set</option>}{BANDS.map(b => <option key={b} value={String(b)}>{b.toFixed(1)}</option>)}</select></div>
      </div>
      <div className="field"><label htmlFor="pf-date">Test date (optional)</label><input id="pf-date" type="date" value={form.date} onChange={set('date')} /></div>
      {error && <p role="alert" className="form-error">{error}</p>}
      {note && <p role="status" className="pf-good">{note}</p>}
      <button className="btn" type="submit" disabled={busy}>{busy ? 'Saving…' : 'Save details'}</button>
    </form>
  );
}

/** Change the password (the current one is checked first), set one on a Google account, or get a reset link by email. */
function Password() {
  const auth = useAuth();
  const { user } = useUser();
  const [now, setNow] = useState('');
  const [next, setNext] = useState('');
  const [repeat, setRepeat] = useState('');
  const [busy, setBusy] = useState<'' | 'change' | 'email'>('');
  const [note, setNote] = useState('');
  const [error, setError] = useState('');
  if (!user?.email) return null;
  const email = user.email, uses = (id: string) => user.providerData.some(p => p.providerId === id);
  const has = uses('password'), google = uses('google.com');

  const run = async (what: 'change' | 'email', fn: () => Promise<void>) => {
    setBusy(what); setError(''); setNote('');
    try { await fn(); } catch (e) {
      const code = (e as { code?: string }).code ?? '';
      setError(['auth/wrong-password', 'auth/invalid-credential'].includes(code) ? 'Your current password is not correct.'
        : code === 'auth/user-mismatch' ? `Choose the Google account for ${email}.`
        : code === 'auth/popup-blocked' ? 'Your browser blocked the Google window. Allow pop-ups and try again.' : authErrorMessage(e));
    }
    setBusy('');
  };
  function change(e: React.FormEvent) {
    e.preventDefault(); setNote('');
    if (next.length < 8) { setError('Choose a password with at least 8 characters.'); return; }
    if (next !== repeat) { setError('The two new passwords are not the same.'); return; }
    void run('change', async () => {
      // Prove it is the account owner, not someone using an open browser.
      if (has) await reauthenticateWithCredential(user!, EmailAuthProvider.credential(email, now));
      else await reauthenticateWithPopup(user!, new GoogleAuthProvider());
      await updatePassword(user!, next);
      setNow(''); setNext(''); setRepeat('');
      setNote(has ? 'Password changed. Use the new one for the website, the app and Smart Labs.' : 'Password set. You can now sign in with your email too.');
    });
  }
  return (
    <section className="mk-card" aria-labelledby="pf-password">
      <div className="mk-head"><h3 id="pf-password">{has ? 'Change password' : 'Set a password'}</h3></div>
      {(has || google) && <form onSubmit={change}>
        {!has && <p className="muted">You sign in with Google. Add a password to sign in with your email as well. Google will ask you to confirm it is you.</p>}
        {/* Lets password managers save the new password under the right account. */}
        <input type="email" autoComplete="username" value={email} readOnly hidden />
        {has && <div className="field"><label htmlFor="pf-now">Current password</label><input id="pf-now" type="password" autoComplete="current-password" required value={now} onChange={e => setNow(e.target.value)} /></div>}
        <div className="field"><label htmlFor="pf-next">New password</label><input id="pf-next" type="password" autoComplete="new-password" minLength={8} required value={next} onChange={e => setNext(e.target.value)} aria-describedby="pf-hint" /><span className="hint" id="pf-hint">At least 8 characters.</span></div>
        <div className="field"><label htmlFor="pf-repeat">New password again</label><input id="pf-repeat" type="password" autoComplete="new-password" required value={repeat} onChange={e => setRepeat(e.target.value)} /></div>
        {error && <p role="alert" className="form-error">{error}</p>}
        {note && <p role="status" className="pf-good">{note}</p>}
        <button className="btn" type="submit" disabled={!!busy}>{busy === 'change' ? 'Saving…' : has ? 'Change password' : 'Set password'}</button>
      </form>}
      {!has && !google && <>{error && <p role="alert" className="form-error">{error}</p>}{note && <p role="status" className="pf-good">{note}</p>}</>}
      <p className="muted" style={{ margin: '18px 0 8px', fontSize: 14 }}>{has ? 'Forgot your current password?' : 'Or set it from your email.'}</p>
      <button type="button" className="btn secondary small" disabled={!!busy} onClick={() => void run('email', async () => { await sendPasswordResetEmail(auth, email); setNote(`We sent a reset link to ${email}. Check your spam folder too.`); })}>{busy === 'email' ? 'Sending…' : 'Email me a reset link'}</button>
    </section>
  );
}
