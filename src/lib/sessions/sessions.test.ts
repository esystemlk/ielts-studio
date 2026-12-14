// Self-check for the levelled sessions. Run: npx tsx src/lib/sessions/sessions.test.ts
import assert from 'node:assert/strict';
import type { Firestore } from 'firebase-admin/firestore';
import { SESSIONS, SESSION_LIST, markLevel, publicSession, submitLevel } from './sessions.server';
import { highlight, isChampion, isMaster, isUnlocked, type StepRecord } from './shared';

async function main() {
  // Content: 15 sessions, 3 steps each, questions 1–15, every answer choosable, every highlight a whole sentence.
  assert.equal(SESSIONS.length, 15);
  for (const s of SESSIONS) {
    assert.deepEqual(s.levels.flatMap(l => l.questions.map(q => q.n)), Array.from({ length: 15 }, (_, i) => i + 1), s.id);
    for (const l of s.levels) {
      const key = Object.fromEntries(l.questions.map(q => [q.n, Array.isArray(q.answer) ? q.answer[0] : q.answer]));
      assert.equal(markLevel(l, key).score, 5, `${s.id} ${l.level}: the answer key scores 5 of 5`);
      assert.equal(markLevel(l, {}).score, 0);
      const text = l.passage?.paragraphs.map(p => p.text) ?? l.script?.map(x => x.text) ?? [];
      const results = markLevel(l, key).results;
      text.forEach((t, i) => assert.equal(highlight(t, i, results).map(x => x.text).join(''), t));
      for (const q of l.questions) {
        assert.ok(q.explanation, `${s.id} ${q.n} has an explanation`);
        if (q.type !== 'text') assert.ok((q.options ?? l.options)!.some(o => o.k === q.answer), `${s.id} ${q.n}`);
        for (const e of q.evidence ?? []) assert.ok(e.to > e.from && e.to <= text[e.p].length);
      }
      if (l.options && l.questions[0].type === 'dragdrop') assert.ok(l.options.length > l.questions.length);
    }
    const open = JSON.stringify(publicSession(s));
    for (const secret of ['"answer"', '"explanation"', '"evidence"', '"script"', '"note"']) assert.ok(!open.includes(secret), `${s.id} leaks ${secret}`);
  }

  // Typed answers: any case, extra spaces, optional words, either side of a slash; over the word limit is wrong.
  const ok = (id: string, level: number, n: number, v: string) => markLevel(SESSIONS.find(s => s.id === id)!.levels[level - 1], { [n]: v }).results.find(r => r.n === n)!.correct;
  assert.ok(ok('R3', 1, 1, '  WOOD '));
  assert.ok(!ok('R3', 1, 1, 'of wood'));
  assert.ok(ok('R3', 2, 8, 'erosion') && ok('R3', 2, 8, 'Coastal  Erosion'));
  assert.ok(!ok('R3', 2, 6, 'the salty water'));
  assert.ok(ok('L2', 1, 2, 'seven') && ok('L2', 1, 2, '7') && ok('L2', 1, 4, '10:30') && ok('L2', 1, 5, '£70'));
  assert.ok(ok('L2', 2, 10, '48 hours') && !ok('L2', 2, 8, 'maps'));

  // Saving: steps unlock in order, a pass is never lost, and attempts count up.
  const store = new Map<string, unknown>();
  const at = (path: string): unknown => ({ path, collection: (n: string) => at(`${path}/${n}`), doc: (n: string) => at(`${path}/${n}`) });
  const db = {
    collection: (n: string) => at(n),
    runTransaction: (f: (tx: unknown) => unknown) => f({ get: async (r: { path: string }) => ({ data: () => store.get(r.path) }), set: (r: { path: string }, v: unknown) => store.set(r.path, v) }),
  } as unknown as Firestore;
  const keyOf = (level: number) => Object.fromEntries(SESSIONS[0].levels[level - 1].questions.map(q => [q.n, q.answer]));
  await assert.rejects(submitLevel(db, 'u', 'R1', 2, keyOf(2)), { code: 'LOCKED' });
  await assert.rejects(submitLevel(db, 'u', 'R9', 1, {}), { status: 400 });
  await assert.rejects(submitLevel(db, 'u', 'R1', 1, null), { status: 400 });
  const three = { ...keyOf(1), 1: 'x', 2: 'x' }, four = { ...keyOf(1), 1: 'x' };
  assert.equal((await submitLevel(db, 'u', 'R1', 1, three)).passed, false);
  await assert.rejects(submitLevel(db, 'u', 'R1', 2, keyOf(2)), { code: 'LOCKED' });
  assert.equal((await submitLevel(db, 'u', 'R1', 1, four)).passed, true);
  const again = (await submitLevel(db, 'u', 'R1', 1, {})).record;
  assert.deepEqual([again.passed, again.score, again.attempts], [true, 4, 3]);
  assert.equal((await submitLevel(db, 'u', 'R1', 2, keyOf(2))).record.score, 5);
  assert.ok(store.has('users/u/studio_sessions/R1-2'));

  // Badges.
  const rec = (sessionId: string, level: number): StepRecord => ({ sessionId, level, score: 5, passed: true, attempts: 1, completedAt: '' });
  const l1 = [1, 2, 3].map(n => rec('L1', n)), both = [...l1, ...[1, 2, 3].map(n => rec('L2', n))];
  assert.ok(isMaster(l1, 'L1') && !isMaster(l1.slice(1), 'L1') && isUnlocked(l1, 'L1', 2) && !isUnlocked([], 'L1', 2));
  assert.ok(!isChampion(l1, SESSION_LIST, 'listening') && isChampion(both, SESSION_LIST, 'listening') && !isChampion(both, SESSION_LIST, 'grammar'));
  console.log('levelled sessions self-check passed');
}
void main();
