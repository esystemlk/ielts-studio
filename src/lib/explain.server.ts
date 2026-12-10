import 'server-only';
import { generateWithFailover } from '@/lib/writing/gemini.server';
import type { LayoutGroup, PaperNode } from '@/components/ielts/exam-paper';

type Skill = 'reading' | 'listening';

/** Accepted answers for one question, read from the server-only answer key. */
export async function acceptedAnswers(skill: Skill, book: number, test: number, q: number): Promise<string[] | null> {
  const mod = skill === 'reading'
    ? await import(`@/lib/ielts-reading/answer-key-cambridge-${book}-test-${test}.server`)
    : await import(`@/lib/ielts-listening/answer-key-cam${book}-test-${test}.server`);
  const key = (mod.answerKey ?? mod.default) as Record<string, string[]> | undefined;
  return key?.[String(q)] ?? null;
}

/** The question group as plain text, with the asked question's gap marked. */
export function groupText(group: LayoutGroup, q: number): string {
  const out: string[] = [];
  const walk = (ns: PaperNode[]) => ns.forEach(n => {
    if (typeof n === 'string') { out.push(n); return; }
    if (Array.isArray(n)) {
      const [tag, ...rest] = n;
      if (['p', 'li', 'tr', 'h3', 'h4', 'br'].includes(tag)) out.push('\n');
      if (tag === 'td' || tag === 'th') out.push(' | ');
      walk(rest.filter(x => typeof x === 'string' || Array.isArray(x) || (x && typeof x === 'object' && !('colspan' in x || 'rowspan' in x || 'sub' in x))) as PaperNode[]);
      return;
    }
    const mark = (id: number) => id === q ? ` [QUESTION ${id} — THIS ONE] ` : ` [${id}] `;
    if ('gap' in n) out.push(mark(n.gap));
    else if ('drop' in n) out.push(mark(n.drop));
    else if ('label' in n) out.push(`\n${mark(n.label.q)}`);
    else if ('cards' in n) out.push('\nOptions: ' + n.cards.map(c => `${c.v} ${c.t}`).join('; '));
    else if ('img' in n) out.push('\n(diagram/map shown to the student)');
    else if ('choice' in n) { out.push(`\n${n.choice.q.map(mark).join('')}`); walk(n.choice.text); out.push('\n' + n.choice.opts.map(o => `${o.l} ${o.t || o.v}`).join('\n')); }
    else if ('match' in n) { out.push(`\nLetters: ${n.match.letters.join(', ')}`); n.match.rows.forEach(r => { out.push(`\n${mark(r.q)}`); walk(r.text); }); }
    else if ('headings' in n) { out.push('\nHeadings: ' + n.headings.cards.map(c => `${c.v} ${c.t}`).join('; ')); n.headings.rows.forEach(r => out.push(`\nParagraph ${r.para}: ${mark(r.q)}`)); }
  });
  walk(group.nodes);
  return out.join('').replace(/[ \t]+/g, ' ').replace(/\n\s*\n+/g, '\n').trim();
}

const SYSTEM = `You are an experienced IELTS teacher giving feedback on one practice question from a Cambridge IELTS book.
Write for a student, in simple clear English, in at most 120 words. No headings, no markdown symbols.
Say why the correct answer is right and, if the student's answer is wrong or blank, exactly why it does not work
(wrong meaning, wrong word form, spelling, too many words, not in the text, a distractor, etc.).
Finish with one short practical tip for this question type.`;

export async function explainAnswer(opts: {
  skill: Skill; title: string; question: number; group: string; accepted: string[]; answer: string; passage?: string;
}): Promise<string> {
  const { skill, title, question, group, accepted, answer, passage } = opts;
  const source = skill === 'reading'
    ? `READING PASSAGE:\n${passage}\n\nQuote the short part of the passage that gives the answer.`
    : `This is a LISTENING question. You do NOT have the recording or its transcript, so never claim what a speaker said.
Explain the answer from the question itself: what kind of word or information was needed, how the correct answer fits the notes
grammatically and in meaning, likely paraphrases or distractors to listen for, and spelling or word-limit points.`;
  const prompt = `${title}\n\n${source}\n\nQUESTIONS (the student is asking about question ${question}):\n${group}\n\n`
    + `Correct answer(s) for question ${question}: ${accepted.join(' / ')}\n`
    + `Student's answer: ${answer.trim() ? `"${answer.trim()}"` : '(left blank)'}`;
  const { text } = await generateWithFailover({
    systemInstruction: { parts: [{ text: SYSTEM }] },
    contents: [{ role: 'user', parts: [{ text: prompt }] }],
    generationConfig: { temperature: 0.3, maxOutputTokens: 600 },
    deadlineMs: 40_000,
  });
  return text.replace(/\*\*?|#+\s/g, '').trim();
}
