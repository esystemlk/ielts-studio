'use client';

import { Fragment, useCallback, useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { useUser } from '@/firebase';
import { Wordmark } from '@/components/ui';
import { BADGE_NAMES, Medal } from '@/components/medal';
import { hasPassed, highlight, isUnlocked, nextLevel, passMessage, recordOf, SESSION_SKILL_NAMES, shuffled, withRecord, type Level, type Marked, type MarkedLevel, type Option, type Question, type Session } from '@/lib/sessions/shared';
import { useSessionProgress } from '@/lib/sessions/use-progress';
import '@/components/mock/mock.css';
import '@/app/sessions/sessions.css';

type Answers = Record<number, string>;
const clock = (s: number) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
const letter = (i: number) => String.fromCharCode(65 + i);
const bold = (t: string) => t.split('**').map((x, i) => (i % 2 ? <b key={i}>{x}</b> : <Fragment key={i}>{x}</Fragment>));

export function SessionPractice({ session: s }: { session: Session }) {
  const { done, setDone, failed, retry } = useSessionProgress();
  const [level, setLevel] = useState<number | null>(null);
  const [open, setOpen] = useState(0); // counts each start, so a retry begins fresh
  const now = level ?? nextLevel(done ?? [], s.id);
  const l = s.levels[now - 1];
  const choose = (n: number) => { setLevel(n); setOpen(0); window.scrollTo({ top: 0 }); };
  // Fixes the step as well: passing it must not move the page on before the results are read.
  const start = () => { setLevel(now); setOpen(o => o + 1); window.scrollTo({ top: 0 }); };

  return (
    <div className="mk">
      <header className="mk-top"><Wordmark /><div className="mk-title"><small>{SESSION_SKILL_NAMES[s.skill]}</small><b>{s.title}</b></div><Link className="btn secondary small" href={`/sessions#${s.skill}`}>Sessions</Link></header>
      <main className="mk-body">
        {failed ? <p role="alert" className="form-error">Your progress could not be loaded. <button type="button" className="btn secondary small" onClick={() => void retry()}>Try again</button></p>
          : !done ? <p className="muted" role="status">Loading…</p> : <>
            <nav className="ls-steps" aria-label="Steps">
              {s.levels.map(x => {
                const free = isUnlocked(done, s.id, x.level), r = recordOf(done, s.id, x.level);
                return <button key={x.level} type="button" disabled={!free} aria-current={x.level === now ? 'step' : undefined} onClick={() => choose(x.level)}>
                  <Medal badge={x.badge} earned={!!r?.passed} /><span>Step {x.level}: {x.name}<small>{r ? `Best ${r.score} / 5` : free ? 'Ready to start' : `Pass Step ${x.level - 1} to open`}</small></span>
                </button>;
              })}
            </nav>
            {open ? <Step key={`${now}-${open}`} s={s} l={l} shuffle={!!recordOf(done, s.id, now)} again={start}
              onMarked={m => setDone(d => withRecord(d ?? [], m.record))} next={now < 3 ? () => choose(now + 1) : undefined} />
              : <Intro s={s} l={l} start={start} passed={hasPassed(done, s.id, now)} />}
          </>}
      </main>
    </div>
  );
}

function Intro({ s, l, start, passed }: { s: Session; l: Level; start: () => void; passed: boolean }) {
  const facts = ['5 questions', `Pass mark ${l.passMark} out of 5`, l.timeLimitSec ? `${l.timeLimitSec / 60} minutes` : 'No time limit', ...(l.plays ? [l.plays === 1 ? 'Recording plays once' : 'Recording plays up to twice'] : [])];
  return (
    <section className="mk-card mk-intro">
      <p className="label">Step {l.level} · {l.name}</p>
      <h1>{l.title ?? s.title}</h1>
      {s.intro && <p className="muted">{s.intro}</p>}
      <ul className="ls-facts">{facts.map(f => <li key={f}>{f}</li>)}</ul>
      {s.rule && <p className="mk-note"><b>Quick rule card</b><br />{s.rule}</p>}
      {s.reminder && <p className="mk-note"><b>Remember</b><br />{s.reminder}</p>}
      <button type="button" className="btn accent block" onClick={start}>{passed ? `Practise Step ${l.level} again` : `Start Step ${l.level}`}</button>
      <p className="mk-hint">{passed ? `You already have the ${BADGE_NAMES[l.badge]} badge. You keep it whatever you score.` : `Pass to earn the ${BADGE_NAMES[l.badge]} badge.`}</p>
      {s.wordBank && <details style={{ marginTop: 18 }}><summary>Word bank for daily writing</summary><table className="ls-bank"><thead><tr><th>Everyday word</th><th>Academic alternatives</th></tr></thead><tbody>{s.wordBank.map(([a, b]) => <tr key={a}><td>{a}</td><td>{b}</td></tr>)}</tbody></table></details>}
    </section>
  );
}

function Step({ s, l, shuffle, onMarked, again, next }: { s: Session; l: Level; shuffle: boolean; onMarked: (m: MarkedLevel) => void; again: () => void; next?: () => void }) {
  const { user } = useUser();
  const [answers, setAnswers] = useState<Answers>({});
  const [marked, setMarked] = useState<MarkedLevel | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [left, setLeft] = useState(l.timeLimitSec);
  // On a retry the options change places. Paragraph letters, names and True/False/Not Given stay put.
  const [box] = useState<Option[]>(() => (shuffle && l.options ? shuffled(l.options) : l.options ?? []));
  const [questions] = useState<Question[]>(() => l.questions.map(q => (shuffle && s.skill === 'grammar' && q.options ? { ...q, options: shuffled(q.options) } : q)));
  const set = (n: number, v: string) => setAnswers(a => ({ ...a, [n]: v }));
  const count = l.questions.filter(q => answers[q.n]?.trim()).length;

  async function submit() {
    if (!user) return;
    setBusy(true); setError('');
    try {
      const r = await fetch('/api/sessions', { method: 'POST', headers: { 'content-type': 'application/json', authorization: `Bearer ${await user.getIdToken()}` }, body: JSON.stringify({ sessionId: s.id, level: l.level, answers }) });
      const d = await r.json();
      if (!r.ok) throw new Error(d.error);
      setMarked(d); onMarked(d);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch (e) { setError((e instanceof Error && e.message) || 'Your answers could not be checked. Please try again.'); }
    finally { setBusy(false); }
  }

  // Counts down from the clock, so a sleeping tab cannot add time. At zero the answers are sent once.
  const send = useRef(submit); send.current = submit;
  useEffect(() => {
    if (!l.timeLimitSec || marked) return;
    const end = Date.now() + l.timeLimitSec * 1000;
    const iv = setInterval(() => {
      const t = Math.max(0, Math.ceil((end - Date.now()) / 1000));
      setLeft(t);
      if (!t) { clearInterval(iv); void send.current(); }
    }, 500);
    return () => clearInterval(iv);
  }, [l.timeLimitSec, marked]);

  const out = left === 0 && !marked;
  const text = marked?.script ? <Text title="Script" paragraphs={marked.script.map(x => ({ label: x.speaker, text: x.text }))} marked={marked} />
    : l.passage ? <Text title={l.passage.title} paragraphs={l.passage.paragraphs} marked={marked} /> : null;
  const work = (
    <section className="mk-card" aria-label="Questions">
      {l.data && <div className="mk-summary"><b>Data</b><p>{l.data}</p></div>}
      {marked ? <>
        {l.questions.map(q => <Review key={q.n} l={l} q={q} r={marked.results.find(r => r.n === q.n)!} />)}
        {marked.note && <p className="mk-note" style={{ marginTop: 14 }}><b>Tip</b><br />{marked.note}</p>}
      </> : <fieldset disabled={busy || out} style={{ border: 0, padding: 0, margin: 0, minWidth: 0 }}>
        {(l.instructions ?? s.instructions) && <p className="mk-instr">{l.instructions ?? s.instructions}</p>}
        {l.options && !l.summary && <ul className="mk-options">{box.map((o, i) => <li key={o.k}><b>{letter(i)}</b> {o.t}</li>)}</ul>}
        {l.summary ? <Summary l={l} box={box} answers={answers} set={set} /> : questions.map(q => <Ask key={q.n} l={l} q={q} box={box} value={answers[q.n] ?? ''} set={v => set(q.n, v)} letters={s.skill !== 'grammar'} />)}
      </fieldset>}
    </section>
  );

  return <>
    {marked ? (
      <div className="ls-result" role="status">
        <Medal badge={l.badge} earned={marked.passed} size={64} />
        <div><h2>{marked.passed ? passMessage(l.level) : 'Not yet. Read the explanations, then try again.'}</h2><p>You scored <b className="num">{marked.score} out of {marked.total}</b>. The pass mark is {l.passMark}.{marked.passed ? ` ${BADGE_NAMES[l.badge]} badge earned.` : ''}</p></div>
        <span className="mk-buy">{marked.passed && next && <button type="button" className="btn accent" onClick={next}>Go to Step {l.level + 1}</button>}<button type="button" className={marked.passed ? 'btn secondary' : 'btn accent'} onClick={again}>Try again</button>{marked.passed && !next && <Link className="btn accent" href={`/sessions#${s.skill}`}>More sessions</Link>}</span>
      </div>
    ) : (
      <div className="ls-bar">
        {l.audioUrl ? <Recording l={l} stop={busy} /> : <span className="muted">{l.passage ? '' : l.title ?? s.title}</span>}
        {left !== null && <span className={`mk-timer${left <= 60 ? ' low' : ''}`} role="timer" aria-label={`Time left ${clock(left)}`}>{clock(left)}</span>}
      </div>
    )}
    {text ? <div className="ls-two">{text}{work}</div> : <div className="ls-one">{work}</div>}
    {!marked && <div className="ls-one" style={{ marginTop: 16 }}>
      {error && <p role="alert" className="form-error">{error}</p>}
      {out && !error && <p className="mk-hint" role="status">Time is up. Checking your answers…</p>}
      <button type="button" className="btn accent block" disabled={busy || (!count && !out)} onClick={() => void submit()}>{busy ? 'Checking…' : 'Check my answers'}</button>
      <p className="mk-hint">{count} of {l.questions.length} answered</p>
    </div>}
  </>;
}

/** Passage or script. After marking, the sentence holding each answer is highlighted with its question number. */
function Text({ title, paragraphs, marked }: { title: string; paragraphs: { label?: string; text: string }[]; marked: MarkedLevel | null }) {
  return (
    <section className="mk-card mk-passage ls-text" aria-label={title} tabIndex={0}>
      <h3>{title}</h3>
      {paragraphs.map((p, i) => <p key={i}>{p.label && <b>{p.label}{p.label.length > 1 ? ':' : ''} </b>}{(marked ? highlight(p.text, i, marked.results) : [{ text: p.text, qs: [] }]).map((x, j) => (x.qs.length ? <mark key={j}><sup>Q{x.qs.join(', ')}</sup>{x.text}</mark> : <Fragment key={j}>{x.text}</Fragment>))}</p>)}
    </section>
  );
}

function Ask({ l, q, box, value, set, letters }: { l: Level; q: Question; box: Option[]; value: string; set: (v: string) => void; letters: boolean }) {
  const options = q.options ?? box, id = `q${q.n}`;
  const [before, after] = (q.prompt ?? '').split(/_{3,}/);
  return (
    <div className="mk-q"><span className="mk-qn">{q.n}</span><div className="mk-qbody">
      {q.type === 'text' ? <p className="mk-prompt">{before}<Typed q={q} l={l} value={value} set={set} />{after}</p> : <p className="mk-prompt" id={id}>{bold(q.prompt ?? '')}</p>}
      {q.type === 'choice' && (q.options?.[0].t
        ? <div className="mk-choices" role="radiogroup" aria-labelledby={id}>{options.map(o => <label key={o.k}><input type="radio" name={id} checked={value === o.k} onChange={() => set(o.k)} />{letters && <b>{o.k}</b>}<span>{o.t}</span></label>)}</div>
        : <div className={`mk-letters${options[0].k.length > 1 ? ' ls-tf' : ''}`} role="group" aria-labelledby={id}>{options.map((o, i) => <button key={o.k} type="button" aria-pressed={value === o.k} className={value === o.k ? 'on' : ''} aria-label={o.t ? `${letter(i)}, ${o.t}` : o.k} onClick={() => set(o.k)}>{o.t ? letter(i) : o.k}</button>)}</div>)}
    </div></div>
  );
}

const Typed = ({ q, l, value, set }: { q: Question; l: Level; value: string; set: (v: string) => void }) =>
  <input className="mk-input ls-gap" value={value} onChange={e => set(e.target.value)} maxLength={80} autoComplete="off" autoCorrect="off" autoCapitalize="off" spellCheck={false} aria-label={`Answer ${q.n}. ${l.limit}`} />;

/** Summary with gaps: typed (R3), or filled from the word box (R6) by dragging, or by tapping a word and then a gap. */
function Summary({ l, box, answers, set }: { l: Level; box: Option[]; answers: Answers; set: (n: number, v: string) => void }) {
  const [held, setHeld] = useState('');
  const used = (k: string) => l.questions.some(q => answers[q.n] === k);
  const free = (k: string) => l.questions.forEach(q => { if (answers[q.n] === k) set(q.n, ''); });
  const put = (n: number, k: string) => { free(k); set(n, k); setHeld(''); };
  const words = l.questions[0].type === 'dragdrop';
  return <>
    <p className="ls-summary">{l.summary!.split(/(\(\d+\))/).map((part, i) => {
      const q = l.questions.find(x => part === `(${x.n})`);
      if (!q) return <Fragment key={i}>{part}</Fragment>;
      if (!words) return <Fragment key={i}><span className="n">{q.n}</span><Typed q={q} l={l} value={answers[q.n] ?? ''} set={v => set(q.n, v)} /></Fragment>;
      const k = answers[q.n], word = box.find(o => o.k === k)?.t;
      return <button key={i} type="button" className={`ls-drop${word ? ' full' : held ? ' ready' : ''}`} draggable={!!word} aria-label={`Gap ${q.n}: ${word ?? 'empty'}`}
        onDragStart={e => e.dataTransfer.setData('text/plain', k)} onDragOver={e => e.preventDefault()} onDrop={e => { e.preventDefault(); const d = e.dataTransfer.getData('text/plain'); if (box.some(o => o.k === d)) put(q.n, d); }}
        onClick={() => (held ? put(q.n, held) : word ? set(q.n, '') : undefined)}><span className="n">{q.n}</span>{word}</button>;
    })}</p>
    {words && <>
      <div className="ls-words" role="group" aria-label="Word box" onDragOver={e => e.preventDefault()} onDrop={e => { e.preventDefault(); free(e.dataTransfer.getData('text/plain')); }}>
        {box.map((o, i) => <button key={o.k} type="button" draggable={!used(o.k)} disabled={used(o.k)} aria-pressed={held === o.k} className={held === o.k ? 'on' : ''} onDragStart={e => e.dataTransfer.setData('text/plain', o.k)} onClick={() => setHeld(h => (h === o.k ? '' : o.k))}>{letter(i)} {o.t}</button>)}
      </div>
      <p className="mk-hint left">Drag a word into a gap, or tap a word and then a gap. Tap a filled gap to take the word out.</p>
    </>}
  </>;
}

/** Time to read the questions, then a recording with a limited number of plays and no pause. */
function Recording({ l, stop }: { l: Level; stop: boolean }) {
  const audio = useRef<HTMLAudioElement>(null);
  const [wait, setWait] = useState(l.previewSec ?? 0);
  const [plays, setPlays] = useState(l.plays ?? 1);
  const [state, setState] = useState<'idle' | 'loading' | 'playing'>('idle');
  const [error, setError] = useState(false);
  const play = useCallback(async () => {
    const a = audio.current;
    if (!a) return;
    setWait(0); setError(false); setState('loading');
    if (a.error) a.load();
    a.currentTime = 0;
    try { await a.play(); } catch { setState('idle'); setError(true); }
  }, []);
  useEffect(() => {
    if (!wait) return;
    const t = setTimeout(() => (wait === 1 ? void play() : setWait(wait - 1)), 1000);
    return () => clearTimeout(t);
  }, [wait, play]);
  useEffect(() => { if (stop) { audio.current?.pause(); setWait(0); setState('idle'); } }, [stop]);
  return (
    <div className="ls-play">
      {/* A play is used up only when the recording reaches the end, so a lost connection costs nothing. */}
      <audio ref={audio} src={l.audioUrl} preload="auto" onPlaying={() => setState('playing')} onWaiting={() => setState('loading')} onEnded={() => { setState('idle'); setPlays(p => p - 1); }} onError={() => { setState('idle'); setError(true); }} />
      {state !== 'idle' ? <p className="mk-live accent" role="status"><span className="mk-dot" />{state === 'playing' ? 'Playing. Answer as you listen.' : 'Loading the recording…'}</p>
        : plays > 0 ? <button type="button" className="btn small" onClick={() => void play()}>{wait ? 'Play now' : plays < (l.plays ?? 1) ? 'Play again' : 'Play recording'}</button>
        : <span>The recording has finished.</span>}
      {state === 'idle' && wait > 0 && <span>Read the questions. The recording starts in <b className="num">{clock(wait)}</b></span>}
      {state === 'idle' && !wait && plays > 0 && <span>{plays === 1 ? '1 play left' : `${plays} plays left`}</span>}
      {error && <span role="alert" className="ls-mark no">The recording did not play. Press the button to try again.</span>}
    </div>
  );
}

function Review({ l, q, r }: { l: Level; q: Question; r: Marked }) {
  const name = (k: string) => { const t = (q.options ?? l.options)?.find(o => o.k === k)?.t; return t ? `${k} · ${t}` : k; };
  return (
    <div className="mk-q"><span className="mk-qn">{q.n}</span><div className="mk-qbody">
      {q.prompt && <p className="mk-prompt">{bold(q.prompt)}</p>}
      <p className={`ls-mark ${r.correct ? 'ok' : 'no'}`}>{r.correct ? '✓ Correct' : '✗ Wrong'}: {r.given ? `you answered ${name(r.given)}` : 'you left this blank'}</p>
      {!r.correct && <p className="ls-mark">Correct answer: <b>{name(r.answer)}</b></p>}
      {/* Explanations may name an option by its letter, so show the letters again. */}
      {l.level > 1 && q.options?.[0].t && !l.passage && <ul className="mk-options" style={{ marginBottom: 6 }}>{q.options.map(o => <li key={o.k}><b>{o.k}</b> {o.t}</li>)}</ul>}
      <p className="ls-why">{r.explanation}</p>
    </div></div>
  );
}
