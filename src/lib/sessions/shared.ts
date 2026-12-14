// Levelled practice sessions: types and badge rules. No answers here, so the browser and the mobile app can use it
// (the app copies this file with `npm run sync-content`).
export type SessionSkill = 'reading' | 'listening' | 'grammar';
export const SESSION_SKILLS: SessionSkill[] = ['reading', 'listening', 'grammar'];
export const SESSION_SKILL_NAMES: Record<SessionSkill, string> = { reading: 'Reading', listening: 'Listening', grammar: 'Grammar' };

export interface Option { k: string; t: string }
export interface Question { n: number; type: 'choice' | 'text' | 'dragdrop'; prompt?: string; options?: Option[] }
export interface Level {
  level: 1 | 2 | 3; name: string; badge: 'bronze' | 'silver' | 'gold'; passMark: number; timeLimitSec: number | null;
  title?: string; instructions?: string; limit?: string; maxWords?: number; data?: string; summary?: string; options?: Option[];
  passage?: { title: string; paragraphs: { label?: string; text: string }[] };
  audioUrl?: string; plays?: number; previewSec?: number;
  questions: Question[];
}
export interface Session {
  id: string; skill: SessionSkill; title: string; instructions?: string; intro?: string; rule?: string; reminder?: string;
  wordBank?: [string, string][]; levels: Level[];
}
export interface Evidence { p: number; from: number; to: number }
export interface Marked { n: number; given: string; correct: boolean; answer: string; explanation: string; evidence: Evidence[] }
/** One student's record for one step: the best score, and whether it was ever passed. */
export interface StepRecord { sessionId: string; level: number; score: number; passed: boolean; attempts: number; completedAt: string }
export interface MarkedLevel { score: number; total: number; passed: boolean; results: Marked[]; note?: string; script?: { speaker: string; text: string }[]; record: StepRecord }

export const recordOf = (done: StepRecord[], id: string, level: number) => done.find(r => r.sessionId === id && r.level === level);
export const hasPassed = (done: StepRecord[], id: string, level: number) => !!recordOf(done, id, level)?.passed;
export const isUnlocked = (done: StepRecord[], id: string, level: number) => level === 1 || hasPassed(done, id, level - 1);
export const isMaster = (done: StepRecord[], id: string) => [1, 2, 3].every(l => hasPassed(done, id, l));
export const isChampion = (done: StepRecord[], sessions: Pick<Session, 'id' | 'skill'>[], skill: SessionSkill) => sessions.filter(s => s.skill === skill).every(s => isMaster(done, s.id));
/** The step to open: the first one not passed yet, or Step 1 again for a Session Master. */
export const nextLevel = (done: StepRecord[], id: string) => ([1, 2, 3] as const).find(l => !hasPassed(done, id, l)) ?? 1;
/** Adds a new record in place of the old one for the same step. */
export const withRecord = (done: StepRecord[], r: StepRecord) => [...done.filter(d => d.sessionId !== r.sessionId || d.level !== r.level), r];

export const passMessage = (level: number) => level === 1 ? 'Well done! You have completed the Beginner level. You are now on to Step 2: Medium.'
  : level === 2 ? 'Well done! You have completed the Medium level. You are now on to Step 3: Hard.'
  : 'Well done! You have completed the Hard level. You are now a Session Master.';

export function shuffled<T>(list: T[]): T[] {
  const a = [...list];
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
}

/** Cuts one paragraph into pieces, each with the question numbers whose answer it holds. */
export function highlight(text: string, p: number, results: Marked[]): { text: string; qs: number[] }[] {
  const at = results.flatMap(r => r.evidence.filter(e => e.p === p).map(e => ({ ...e, n: r.n }))).sort((a, b) => a.from - b.from);
  const out: { text: string; qs: number[] }[] = [];
  let i = 0;
  for (const e of at) {
    if (e.from < i) { const last = out[out.length - 1]; if (!last.qs.includes(e.n)) last.qs.push(e.n); continue; } // same sentence, another question
    if (e.from > i) out.push({ text: text.slice(i, e.from), qs: [] });
    out.push({ text: text.slice(e.from, e.to), qs: [e.n] });
    i = e.to;
  }
  if (i < text.length) out.push({ text: text.slice(i), qs: [] });
  return out;
}
