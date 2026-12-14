// Holds the answers, explanations and listening scripts: server only. Pages get publicSession().
import type { Firestore } from 'firebase-admin/firestore';
import { gradeReadingAnswer } from '@/lib/ielts-reading/grading';
import type { Evidence, Level, MarkedLevel, Question, Session, StepRecord } from './shared';
import data from './data.json';

type FullQuestion = Question & { answer: string | string[]; explanation: string; evidence?: Evidence[] };
type FullLevel = Omit<Level, 'questions'> & { questions: FullQuestion[]; note?: string; script?: { speaker: string; text: string }[] };
type FullSession = Omit<Session, 'levels'> & { levels: FullLevel[] };
export const SESSIONS = data as unknown as FullSession[];

/** A session as the student may see it before answering: no answers, explanations, notes or scripts. */
export function publicSession(s: FullSession): Session {
  return {
    ...s,
    levels: s.levels.map(({ note: _note, script: _script, questions, ...l }) => ({
      ...l, questions: questions.map(({ n, type, prompt, options }) => ({ n, type, prompt, options })),
    })),
  };
}
export const SESSION_LIST = SESSIONS.map(({ id, skill, title }) => ({ id, skill, title }));

export function markLevel(l: FullLevel, answers: Record<string, unknown>) {
  const results = l.questions.map(q => {
    const raw = answers[q.n], given = typeof raw === 'string' ? raw.trim().slice(0, 200) : '';
    const correct = Array.isArray(q.answer) ? gradeReadingAnswer(given, q.answer, l.maxWords ?? 1) : given === q.answer;
    return { n: q.n, given, correct, answer: Array.isArray(q.answer) ? q.answer.join(' / ') : q.answer, explanation: q.explanation, evidence: q.evidence ?? [] };
  });
  const score = results.filter(r => r.correct).length;
  return { score, total: results.length, passed: score >= l.passMark, results, note: l.note, script: l.script };
}

export class SessionError extends Error { constructor(message: string, public status: number, public code: string) { super(message); } }

/** Marks one step and saves it. A step opens only after the one before it is passed. */
export async function submitLevel(db: Firestore, uid: string, sessionId: unknown, level: unknown, answers: unknown): Promise<MarkedLevel> {
  const l = SESSIONS.find(s => s.id === sessionId)?.levels.find(x => x.level === level);
  if (!l || !answers || typeof answers !== 'object') throw new SessionError('Unknown practice step.', 400, 'BAD_REQUEST');
  const marked = markLevel(l, answers as Record<string, unknown>);
  const col = db.collection('users').doc(uid).collection('studio_sessions');
  const ref = col.doc(`${sessionId}-${level}`);
  const record = await db.runTransaction(async tx => {
    if (l.level > 1 && !(await tx.get(col.doc(`${sessionId}-${l.level - 1}`))).data()?.passed) throw new SessionError(`Pass Step ${l.level - 1} first to open this step.`, 403, 'LOCKED');
    const old = (await tx.get(ref)).data() as StepRecord | undefined;
    const next: StepRecord = {
      sessionId: sessionId as string, level: l.level, score: Math.max(marked.score, old?.score ?? 0), passed: marked.passed || !!old?.passed,
      attempts: (old?.attempts ?? 0) + 1, completedAt: old?.passed ? old.completedAt : new Date().toISOString(),
    };
    tx.set(ref, next);
    return next;
  });
  return { ...marked, record };
}
