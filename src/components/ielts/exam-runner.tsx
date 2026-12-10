'use client';

import Link from 'next/link';
import { useEffect, useMemo, useRef, useState } from 'react';
import { useUser } from '@/firebase';
import { ArrowLeft, ChevronLeft, ChevronRight, Clock3, Headphones, Pause, Play, Minus, Plus, Sparkles, X } from 'lucide-react';
import { academicReadingBand, listeningBand } from '@/lib/ielts-mock/bands';
import { PaperProvider, PassageHeadingSlot, QuestionGroup, questionIds, type Armed, type Card, type LayoutGroup, type PaperNode, type Result } from './exam-paper';
import './exam.css';

type Paragraph = { ref?: string; text: string };
type Passage = { title: string; intro?: string; paragraphs: Paragraph[] };
type Section = { part: number; title: string; subtitle?: string; audio: string };
type Base = { id: string; title: string; version: number; endpoint: string; layout: LayoutGroup[] };
export type ReadingData = Base & { passages: Passage[] };
export type ListeningData = Base & { sections: Section[] };
type Props = { skill: 'reading'; data: ReadingData } | { skill: 'listening'; data: ListeningData };
type Answers = Record<string, string>;
type Review = { score: number; total: number; results: Result[] };
type Ai = { q: number; loading?: boolean; text?: string; error?: string; upgrade?: boolean };

const clock = (s: number) => `${Math.floor(s / 60).toString().padStart(2, '0')}:${(s % 60).toString().padStart(2, '0')}`;

/** One exam screen for Cambridge Reading (passage beside the questions) and Listening (audio above them). */
export function ExamRunner(props: Props) {
  const { skill, data } = props;
  const reading = props.skill === 'reading' ? props.data : null;
  const listening = props.skill === 'listening' ? props.data : null;
  const parts = reading ? reading.passages.length : listening!.sections.length;
  const { user } = useUser();
  const storageKey = `ielts-${skill}:${user?.uid ?? 'guest'}:${data.id}:v${data.version}`;
  const [answers, setAnswers] = useState<Answers>({});
  const [part, setPart] = useState(0);
  const [current, setCurrent] = useState(1);
  const [seconds, setSeconds] = useState(0);
  const [running, setRunning] = useState(false);
  const [review, setReview] = useState<Review | null>(null);
  const [confirm, setConfirm] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [saveStatus, setSaveStatus] = useState('');
  const [loaded, setLoaded] = useState('');
  const [armed, setArmed] = useState<Armed>(null);
  const [view, setView] = useState<'passage' | 'questions'>('passage');
  const [size, setSize] = useState(1);
  const [ai, setAi] = useState<Ai | null>(null);
  const aiCache = useRef<Record<number, string>>({});
  const started = useRef(0);
  const elapsedBase = useRef(0);
  const questionsPane = useRef<HTMLElement>(null);

  // Question numbers per part, in paper order.
  const partIds = useMemo(() => Array.from({ length: parts }, (_, i) => data.layout.filter(g => g.part === i).flatMap(g => questionIds(g.nodes))), [data, parts]);
  const allIds = partIds.flat();
  const total = allIds.length;
  const partOf = (q: number) => partIds.findIndex(ids => ids.includes(q));
  // Matching-headings slots placed in the passage above their paragraph.
  const headingSlots = useMemo(() => {
    const m: Record<string, { q: number; group: number; cards: Card[] }> = {};
    data.layout.filter(g => g.part === part).forEach(g => g.nodes.forEach((n: PaperNode) => {
      if (n && typeof n === 'object' && !Array.isArray(n) && 'headings' in n) n.headings.rows.forEach(r => { m[r.para] = { q: r.q, group: g.from, cards: n.headings.cards }; });
    }));
    return m;
  }, [data.layout, part]);

  useEffect(() => {
    const restore = window.setTimeout(() => {
      setAnswers({}); setSeconds(0); setPart(0); setReview(null); setRunning(false);
      let restoredSeconds = 0;
      try {
        const saved = JSON.parse(localStorage.getItem(storageKey) || 'null');
        if (saved) {
          if (saved.answers && typeof saved.answers === 'object') setAnswers(Object.fromEntries(Object.entries(saved.answers).filter(([key, value]) => /^([1-9]|[1-3][0-9]|40)$/.test(key) && typeof value === 'string' && value.length <= 200)) as Answers);
          if (Number.isFinite(saved.seconds)) { restoredSeconds = Math.max(0, saved.seconds); setSeconds(restoredSeconds); }
          // Reading saves a 0-based passage; Listening saves a 1-based part.
          const p = Number.isInteger(saved.passage) ? saved.passage : Number.isInteger(saved.part) ? saved.part - 1 : 0;
          if (p >= 0 && p < parts) setPart(p);
        }
      } catch { setSaveStatus('Device storage is unavailable. Keep this page open to retain your answers.'); }
      elapsedBase.current = restoredSeconds; started.current = Date.now(); setRunning(true);
      setLoaded(storageKey);
    }, 0);
    return () => window.clearTimeout(restore);
  }, [storageKey, parts]);

  useEffect(() => {
    if (loaded !== storageKey) return;
    try { localStorage.setItem(storageKey, JSON.stringify(skill === 'reading' ? { answers, seconds, passage: part } : { answers, seconds, part: part + 1 })); } catch { return; }
  }, [answers, seconds, part, loaded, storageKey, skill]);

  useEffect(() => {
    if (!running) return;
    const timer = window.setInterval(() => setSeconds(elapsedBase.current + Math.floor((Date.now() - started.current) / 1000)), 1000);
    return () => window.clearInterval(timer);
  }, [running]);

  const answered = allIds.filter(q => answers[q]?.trim()).length;
  const results = useMemo(() => review ? Object.fromEntries(review.results.map(r => [r.id, r])) : null, [review]);

  function toggleTimer() {
    if (running) setRunning(false);
    else { elapsedBase.current = seconds; started.current = Date.now(); setRunning(true); }
  }

  function goTo(q: number) {
    const p = partOf(q);
    if (p < 0) return;
    setPart(p); setCurrent(q); setView('questions');
    window.setTimeout(() => {
      const el = document.getElementById(`q-${q}`);
      el?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      (el?.querySelector('input,button') as HTMLElement | null)?.focus({ preventScroll: true });
    }, 30);
  }

  function changePart(i: number) {
    setPart(i); setArmed(null);
    questionsPane.current?.scrollTo({ top: 0 });
    document.querySelector('.exam-passage')?.scrollTo({ top: 0 });
    if (window.matchMedia('(max-width: 900px)').matches) window.scrollTo({ top: 0 });
  }

  async function explain(q: number) {
    if (aiCache.current[q]) { setAi({ q, text: aiCache.current[q] }); return; }
    if (!user) { setAi({ q, error: 'Please sign in to get AI feedback.' }); return; }
    setAi({ q, loading: true });
    try {
      const res = await fetch('/api/explain', {
        method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${await user.getIdToken()}` },
        body: JSON.stringify({ skill, testId: data.id, question: q, answer: answers[q] ?? '' }),
      });
      const d = await res.json().catch(() => ({ error: 'AI feedback is not available right now.' }));
      if (!res.ok) { setAi({ q, error: d.error, upgrade: d.code === 'UPGRADE' }); return; }
      aiCache.current[q] = d.explanation;
      setAi(a => a?.q === q ? { q, text: d.explanation } : a);
    } catch { setAi({ q, error: 'Could not reach the AI teacher. Check your connection and try again.' }); }
  }

  async function submit() {
    setBusy(true); setError(''); setRunning(false);
    try {
      const response = await fetch(data.endpoint, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ answers }) });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || 'Could not mark your answers.');
      setReview(result); setConfirm(false); aiCache.current = {}; window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch (e) { setError(e instanceof Error ? e.message : 'Please try again. Your answers are still here.'); }
    finally { setBusy(false); }
  }

  const passage = reading?.passages[part];
  const section = listening?.sections[part];
  const limit = reading ? 3600 : 2400; // 60 min Reading; Listening ~30 min plus 10 to check answers
  const band = reading ? academicReadingBand : listeningBand;
  const ids = partIds[part] ?? [];
  const range = `${ids[0]}–${ids[ids.length - 1]}`;
  const idx = allIds.indexOf(current);

  return <div className={`exam exam-${skill}`} style={{ ['--exam-size' as string]: size }}>
    <header className="exam-bar">
      <Link href={`/practice/${skill}`} className="exam-back" aria-label={`Back to the ${skill} collection`}><ArrowLeft size={18} /></Link>
      <div className="exam-title"><small>{reading ? 'Academic Reading' : 'Listening'}</small><h1>{data.title.replace(/ · (Academic Reading|Listening)/, '')}</h1></div>
      <div className="exam-tools">
        <span className="exam-font" role="group" aria-label="Text size">
          <button type="button" onClick={() => setSize(s => Math.max(0.85, +(s - 0.1).toFixed(2)))} aria-label="Smaller text"><Minus size={14} /></button>
          <span aria-hidden>Aa</span>
          <button type="button" onClick={() => setSize(s => Math.min(1.4, +(s + 0.1).toFixed(2)))} aria-label="Larger text"><Plus size={14} /></button>
        </span>
        <button type="button" className={`exam-timer ${seconds >= limit ? 'is-over' : ''}`} disabled={!!review} onClick={toggleTimer} aria-label={running ? 'Pause timer' : 'Resume timer'}>
          <Clock3 size={16} /> {clock(seconds)} {running ? <Pause size={14} /> : <Play size={14} />}
        </button>
        {!review && <button type="button" className="exam-submit" onClick={() => setConfirm(true)}>Submit</button>}
      </div>
    </header>

    {review && <section className="exam-result" role="status">
      <div><strong>{review.score}</strong><span>/ {review.total}</span></div>
      <div><p>Estimated band <b>{band(review.score)}</b></p><small>Practice estimate from the Cambridge raw-score table, not an official IELTS score. Green and red marks show each answer below.</small></div>
      <button type="button" onClick={() => { setReview(null); elapsedBase.current = seconds; started.current = Date.now(); setRunning(true); }}>Try again</button>
    </section>}

    <div className="exam-part-head">
      <strong>Part {part + 1}</strong>
      <span>{reading ? 'Read the text and answer' : 'Listen and answer'} questions {range}</span>
      <span className="exam-saved">{saveStatus || `${answered} of ${total} answered · saved on this device`}</span>
    </div>

    {reading && <div className="exam-switch" role="tablist" aria-label="Show">
      <button role="tab" aria-selected={view === 'passage'} onClick={() => setView('passage')}>Passage</button>
      <button role="tab" aria-selected={view === 'questions'} onClick={() => setView('questions')}>Questions {range}</button>
    </div>}

    <PaperProvider value={{ answers, setAnswer: (q, v) => setAnswers(a => ({ ...a, [q]: v })), results, locked: !!review || busy, armed, setArmed, onFocusQ: setCurrent, current, explain }}>
      <div className={`exam-split ${reading ? '' : 'is-single'}`} data-view={reading ? view : 'questions'}>
        {passage && <article className="exam-passage" aria-label={`Reading passage ${part + 1}`}>
          <h2>{passage.title}</h2>
          {passage.intro && <p className="exam-intro">{passage.intro}</p>}
          {passage.paragraphs.map((p, i) => {
            const slot = p.ref ? headingSlots[p.ref] : undefined;
            return <div key={i} className="exam-para">
              {slot && <PassageHeadingSlot q={slot.q} group={slot.group} cards={slot.cards} para={p.ref!} />}
              <p>{p.ref && <b className="exam-para-ref">{p.ref}</b>}{p.text}</p>
            </div>;
          })}
        </article>}
        <section className="exam-questions" ref={questionsPane} aria-label="Questions">
          {section && <div className="exam-audio">
            <p><Headphones size={18} /> <b>Part {part + 1}</b>{section.subtitle ? ` · ${section.subtitle}` : ''}</p>
            <audio key={section.audio} controls preload="none" src={section.audio}>Your browser does not support audio playback.</audio>
            <small>In the real test you hear each recording once. In practice you can replay it.</small>
          </div>}
          {data.layout.filter(g => g.part === part).map(g => <QuestionGroup key={g.from} g={g} />)}
          <div className="exam-part-next">
            {part > 0 && <button type="button" onClick={() => changePart(part - 1)}><ChevronLeft size={16} /> Part {part}</button>}
            {part < parts - 1
              ? <button type="button" className="is-primary" onClick={() => changePart(part + 1)}>Go to Part {part + 2} <ChevronRight size={16} /></button>
              : !review && <button type="button" className="is-primary" onClick={() => setConfirm(true)}>Finish and submit</button>}
          </div>
        </section>
      </div>
    </PaperProvider>

    <nav className="exam-nav" aria-label="Questions">
      {partIds.map((pIds, i) => <div key={i} className={`exam-nav-part ${i === part ? 'is-open' : ''}`}>
        <button type="button" className="exam-nav-label" onClick={() => changePart(i)} aria-current={i === part ? 'step' : undefined}>
          Part {i + 1} <small>{pIds.filter(q => answers[q]?.trim()).length}/{pIds.length}</small>
        </button>
        {i === part && <div className="exam-nav-nums">{pIds.map(q => {
          const r = results?.[q];
          return <button type="button" key={q} onClick={() => goTo(q)} aria-label={`Question ${q}${answers[q]?.trim() ? ', answered' : ''}${r ? (r.correct ? ', correct' : ', wrong') : ''}`}
            className={`${answers[q]?.trim() ? 'is-answered' : ''} ${q === current ? 'is-current' : ''} ${r ? (r.correct ? 'is-right' : 'is-wrong') : ''}`}>{q}</button>;
        })}</div>}
      </div>)}
      <div className="exam-nav-step">
        <button type="button" disabled={idx <= 0} onClick={() => goTo(allIds[idx - 1])} aria-label="Previous question"><ChevronLeft size={18} /></button>
        <button type="button" disabled={idx >= allIds.length - 1} onClick={() => goTo(allIds[Math.max(0, idx) + 1])} aria-label="Next question"><ChevronRight size={18} /></button>
      </div>
    </nav>

    {ai && <aside className="exam-ai" role="dialog" aria-label={`AI feedback for question ${ai.q}`}>
      <header><span><Sparkles size={16} /> AI feedback · Question {ai.q}</span><button type="button" onClick={() => setAi(null)} aria-label="Close"><X size={18} /></button></header>
      {results?.[ai.q] && <p className="exam-ai-answers"><span>Your answer: <b>{results[ai.q].answer || 'blank'}</b></span><span>Correct: <b>{results[ai.q].accepted.join(' or ')}</b></span></p>}
      {ai.loading && <p className="exam-ai-loading">Thinking about this question…</p>}
      {ai.text && <p className="exam-ai-text">{ai.text}</p>}
      {ai.error && <p className="exam-error">{ai.error}</p>}
      {ai.upgrade && <Link className="exam-ai-upgrade no-app" href="/payment">See Plus and Unlimited</Link>}
    </aside>}

    {confirm && !review && <div className="exam-modal" role="dialog" aria-modal="true" aria-labelledby="exam-confirm-title">
      <div>
        <h2 id="exam-confirm-title">Submit your answers?</h2>
        <p>{answered} answered · {total - answered} unanswered{total - answered ? '. Unanswered questions are marked wrong.' : '.'}</p>
        {error && <p role="alert" className="exam-error">{error}</p>}
        <div><button type="button" disabled={busy} onClick={() => setConfirm(false)}>Keep working</button><button type="button" className="is-primary" disabled={busy} onClick={submit}>{busy ? 'Marking…' : 'Submit for marking'}</button></div>
      </div>
    </div>}
  </div>;
}
