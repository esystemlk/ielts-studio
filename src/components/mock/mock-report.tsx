'use client';

import { useState } from 'react';
import { Headphones, Printer } from 'lucide-react';
import { Wordmark } from '@/components/ui';
import { ThemeToggle } from '@/components/theme-toggle';
import { PaperProvider, QuestionGroup } from '@/components/ielts/exam-paper';
import { EssayFeedback } from '@/components/mock/mock-runner';
import type { MockReport, ReportSkill } from '@/lib/mock-share.server';
import '@/components/ielts/exam.css';
import './mock.css';

const noop = () => {};

/** One skill's questions laid out like the paper, read-only, with the student's answers marked. */
function Paper({ s, skill }: { s: ReportSkill; skill: 'listening' | 'reading' }) {
  const parts = [...new Set(s.layout.map(g => g.part))].sort((a, b) => a - b);
  const [part, setPart] = useState(parts[0] ?? 0);
  const wrong = Object.values(s.results).filter(r => !r.correct).length;
  return (
    <section className="mk-card rp-skill">
      <div className="mk-head">
        <h3>{skill === 'listening' ? 'Listening' : 'Reading'} · Band {s.band}</h3>
        <span className="muted">{s.label} · {s.raw}/{s.total} correct · {wrong} wrong or blank</span>
      </div>
      <div className="mk-tabs" role="tablist">{parts.map(p => (
        <button key={p} role="tab" aria-selected={part === p} className={part === p ? 'on' : ''} onClick={() => setPart(p)}>
          {skill === 'listening' ? 'Part' : 'Passage'} {p + 1}
        </button>
      ))}</div>
      <div className={`exam exam-${skill} rp-paper`}>
        <PaperProvider value={{ answers: s.answers, setAnswer: noop, results: s.results, locked: true, armed: null, setArmed: noop, onFocusQ: noop, current: 0 }}>
          {skill === 'listening' && s.sections?.[part] && <p className="rp-sub"><Headphones size={16} /> Part {part + 1}{s.sections[part].subtitle ? ` · ${s.sections[part].subtitle}` : ''}</p>}
          {s.layout.filter(g => g.part === part).map(g => <QuestionGroup key={g.from} g={g} />)}
        </PaperProvider>
      </div>
    </section>
  );
}

export function MockReportView({ r }: { r: MockReport }) {
  const [task, setTask] = useState<'t1' | 't2'>('t2');
  const date = r.scoredAt ? new Date(r.scoredAt).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' }) : '';
  return (
    <div className="mk rp">
      <header className="mk-top"><Wordmark /><div className="mk-title"><small>Mock test report</small><b>{r.student}</b></div>
        <ThemeToggle /><button type="button" className="btn secondary small rp-print" onClick={() => window.print()}><Printer size={15} /> Print</button></header>
      <div className="mk-body"><div className="mk-narrow wide mk-result">
        <section className="mk-card mk-overall">
          <p className="label">{r.title}{date ? ` · ${date}` : ''}</p>
          <p className="mk-big num">{r.overall}</p>
          <p className="mk-band-label">{r.overallLabel}</p>
          <p className="muted">{r.student} · Overall band = (Listening + Reading + Writing) ÷ 3. Speaking is not included.</p>
        </section>
        <div className="mk-bands">
          {r.listening && <div className="mk-card"><span className="mk-ring num">{r.listening.band}</span><b>Listening</b><small>{r.listening.raw}/{r.listening.total} correct</small></div>}
          {r.reading && <div className="mk-card"><span className="mk-ring num">{r.reading.band}</span><b>Reading</b><small>{r.reading.raw}/{r.reading.total} correct</small></div>}
          <div className="mk-card"><span className="mk-ring num">{r.writing.band}</span><b>Writing</b><small>Task 1: {r.writing.task1Band} · Task 2: {r.writing.task2Band}</small></div>
        </div>

        {r.aiReview && <section className="mk-card rp-ai"><p className="label">AI review</p><p>{r.aiReview}</p></section>}

        {r.listening && <Paper s={r.listening} skill="listening" />}
        {r.reading && <Paper s={r.reading} skill="reading" />}
        {(!r.listening || !r.reading) && <p className="mk-hint">Some answers were not saved for this older attempt, so that section shows the band only.</p>}

        <section>
          <div className="mk-head"><h3>Writing · Band {r.writing.band}</h3></div>
          <div className="mk-tabs" role="tablist">
            <button role="tab" aria-selected={task === 't1'} className={task === 't1' ? 'on' : ''} onClick={() => setTask('t1')}>Task 1 · Band {r.writing.task1Band}</button>
            <button role="tab" aria-selected={task === 't2'} className={task === 't2' ? 'on' : ''} onClick={() => setTask('t2')}>Task 2 · Band {r.writing.task2Band}</button>
          </div>
          {task === 't1'
            ? <EssayFeedback open r={r.writing.task1} question={r.writing.task1Question} response={r.writing.task1Response} />
            : <EssayFeedback open r={r.writing.task2} question={r.writing.task2Question} response={r.writing.task2Response} />}
        </section>
        <p className="mk-hint">Estimated bands from an IELTS Studio practice mock, marked automatically with AI feedback on Writing. This is not an official IELTS result.</p>
      </div></div>
    </div>
  );
}
