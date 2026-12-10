'use client';
// Draws Cambridge question groups the way the exam paper lays them out: gaps inside the
// notes/tables/sentences, lettered options, matching grids, word boxes and heading lists.
// Shared by the Reading and Listening runners. The layout data lives in each test's JSON.
import Image from 'next/image';
import { createContext, useContext, type ReactNode } from 'react';
import { Check, Sparkles, X } from 'lucide-react';

export type Card = { v: string; t: string };
type ChoiceData = { q: number[]; multi: boolean; text: PaperNode[]; opts: { l: string; v: string; t: string }[] };
type MatchData = { letters: string[]; rows: { q: number; text: PaperNode[] }[] };
type HeadingsData = { rows: { q: number; para: string }[]; cards: Card[] };
export type PaperNode =
  | string
  | [string, ...unknown[]]
  | { gap: number } | { drop: number } | { cards: Card[] } | { img: string; alt: string }
  | { label: { q: number } } | { choice: ChoiceData } | { match: MatchData } | { headings: HeadingsData };
export type LayoutGroup = { part: number; from: number; to: number; nodes: PaperNode[] };
export type Result = { id: number; answer: string; accepted: string[]; correct: boolean };
export type Armed = { group: number; v: string } | null;

type Paper = {
  answers: Record<string, string>;
  setAnswer: (q: number, v: string) => void;
  results: Record<number, Result> | null;
  locked: boolean;
  armed: Armed;
  setArmed: (a: Armed) => void;
  onFocusQ: (q: number) => void;
  current: number;
  explain?: (q: number) => void;
};
const PaperCtx = createContext<Paper | null>(null);
const GroupCtx = createContext<{ from: number; cards: Card[]; ids: number[] }>({ from: 0, cards: [], ids: [] });
const usePaper = () => useContext(PaperCtx)!;

export function PaperProvider({ value, children }: { value: Paper; children: ReactNode }) {
  return <PaperCtx.Provider value={value}>{children}</PaperCtx.Provider>;
}

const TAGS = new Set(['p', 'strong', 'b', 'em', 'i', 'ul', 'ol', 'li', 'table', 'thead', 'tbody', 'tr', 'th', 'td', 'br', 'u', 'sup', 'sub', 'h3', 'h4']);
const isAttrs = (x: unknown): x is Record<string, number> => !!x && typeof x === 'object' && !Array.isArray(x) && !Object.keys(x).some(k => !['colspan', 'rowspan', 'sub'].includes(k));

function state(p: Paper, q: number) {
  const r = p.results?.[q];
  return r ? (r.correct ? 'is-right' : 'is-wrong') : '';
}

/** "Why?" — asks the AI teacher about one marked answer. */
export function Why({ q }: { q: number }) {
  const p = usePaper();
  if (!p.results?.[q] || !p.explain) return null;
  return <button type="button" className="paper-why" onClick={() => p.explain!(q)} aria-label={`Explain question ${q} with AI`}><Sparkles size={12} /> Why?</button>;
}

/** Small "correct answer" note shown after marking. */
function Key({ q }: { q: number }) {
  const r = usePaper().results?.[q];
  if (!r) return null;
  return <>{r.correct
    ? <span className="paper-key is-right" aria-label="Correct"><Check size={14} /></span>
    : <span className="paper-key is-wrong"><X size={14} /> {r.accepted.join(' or ')}</span>}<Why q={q} /></>;
}

function Gap({ q }: { q: number }) {
  const p = usePaper();
  const value = p.answers[q] || '';
  return <span className={`paper-gap ${state(p, q)} ${p.current === q ? 'is-current' : ''}`} id={`q-${q}`}>
    <input
      aria-label={`Question ${q}`} placeholder={String(q)} autoComplete="off" autoCorrect="off" autoCapitalize="off" spellCheck={false}
      maxLength={60} value={value} disabled={p.locked} size={Math.max(8, value.length + 2)}
      onFocus={() => p.onFocusQ(q)} onChange={e => p.setAnswer(q, e.target.value)} />
    <Key q={q} />
  </span>;
}

/** A slot filled from a word box / list of headings: tap a card then the slot, or drag the card onto it. */
function Slot({ q, group, cards, label, anchor = true }: { q: number; group: number; cards: Card[]; label?: string; anchor?: boolean }) {
  const p = usePaper();
  const value = p.answers[q] || '';
  const card = cards.find(c => c.v === value);
  function place() {
    if (p.locked) return;
    p.onFocusQ(q);
    if (p.armed && p.armed.group === group) { p.setAnswer(q, p.armed.v); p.setArmed(null); }
    else if (value) p.setAnswer(q, '');
  }
  return <span className={`paper-slot ${value ? 'is-filled' : ''} ${p.armed?.group === group ? 'is-ready' : ''} ${state(p, q)} ${p.current === q ? 'is-current' : ''}`} id={anchor ? `q-${q}` : undefined}>
    <button type="button" disabled={p.locked} onClick={place}
      onDragOver={e => { if (!p.locked) e.preventDefault(); }}
      onDrop={e => { e.preventDefault(); const v = e.dataTransfer.getData('text/x-paper-card'); const [g, val] = v.split('|'); if (Number(g) === group && val) { p.setAnswer(q, val); p.setArmed(null); } }}
      aria-label={`${label ?? `Question ${q}`}: ${card ? `${card.v} ${card.t}. Tap to clear` : p.armed?.group === group ? 'tap to place the selected option' : 'empty, choose an option first'}`}>
      <b>{q}</b>{card ? <span><em>{card.v}</em> {card.t}</span> : <span className="paper-slot-empty">{p.armed?.group === group ? 'Tap to place' : label?.startsWith('Heading') ? 'Choose a heading' : ' '}</span>}
    </button>
    <Key q={q} />
  </span>;
}

function Cards({ cards, group }: { cards: Card[]; group: number }) {
  const p = usePaper();
  const { ids } = useContext(GroupCtx);
  const used = new Set(ids.map(q => p.answers[q]).filter(Boolean));
  return <div className="paper-cards" role="group" aria-label="Options">
    <p className="paper-cards-tip">Tap an option, then tap a numbered box — or drag it there.</p>
    <div>{cards.map(c => <button type="button" key={c.v} draggable={!p.locked} disabled={p.locked}
      className={`${p.armed?.group === group && p.armed.v === c.v ? 'is-armed' : ''} ${used.has(c.v) ? 'is-used' : ''}`}
      aria-pressed={p.armed?.group === group && p.armed.v === c.v}
      onDragStart={e => e.dataTransfer.setData('text/x-paper-card', `${group}|${c.v}`)}
      onClick={() => p.setArmed(p.armed?.group === group && p.armed.v === c.v ? null : { group, v: c.v })}>
      <em>{c.v}</em> {c.t}</button>)}</div>
  </div>;
}

function Choice({ c }: { c: ChoiceData }) {
  const p = usePaper();
  const chosen = c.q.map(q => p.answers[q]).filter(Boolean);
  function pick(v: string) {
    if (p.locked) return;
    if (!c.multi) { p.setAnswer(c.q[0], p.answers[c.q[0]] === v ? '' : v); p.onFocusQ(c.q[0]); return; }
    // "Choose TWO": each picked letter fills the next empty question number; picking again clears it.
    const at = c.q.find(q => p.answers[q] === v);
    if (at) { p.setAnswer(at, ''); return; }
    const free = c.q.find(q => !p.answers[q]);
    if (free) { p.setAnswer(free, v); p.onFocusQ(free); }
  }
  const results = c.q.map(q => p.results?.[q]).filter(Boolean) as Result[];
  const accepted = new Set(results.flatMap(r => r.accepted.map(a => a.toLowerCase())));
  return <div className={`paper-choice ${c.q.includes(p.current) ? 'is-current' : ''}`} id={`q-${c.q[0]}`}>
    {c.q.slice(1).map(q => <span key={q} id={`q-${q}`} />)}
    <p className="paper-choice-stem"><span className="paper-num">{c.q.join(' – ')}</span> <Nodes nodes={c.text} /></p>
    {c.multi && <p className="paper-choice-count">{chosen.length} of {c.q.length} chosen</p>}
    <div className="paper-options" role={c.multi ? 'group' : 'radiogroup'} aria-label={`Question ${c.q.join(' and ')}`}>
      {c.opts.map(o => {
        const on = chosen.includes(o.v);
        const mark = results.length ? (accepted.has(o.v.toLowerCase()) ? 'is-right' : on ? 'is-wrong' : '') : '';
        return <button type="button" key={o.v} role={c.multi ? 'checkbox' : 'radio'} aria-checked={on} disabled={p.locked}
          className={`${on ? 'is-on' : ''} ${mark}`} onClick={() => pick(o.v)}>
          <b>{o.l}</b><span>{o.t || o.v}</span></button>;
      })}
    </div>
    {results.length > 0 && <p className={`paper-choice-result ${results.every(r => r.correct) ? 'is-right' : ''}`}>{results.every(r => r.correct) ? <><Check size={14} /> Correct</> : <><X size={14} /> Answer: {c.multi ? [...new Set(results.flatMap(r => r.accepted))].join(', ') : results[0].accepted.join(' or ')}</>}{c.q.map(q => <Why key={q} q={q} />)}</p>}
  </div>;
}

function Match({ m }: { m: MatchData }) {
  const p = usePaper();
  return <div className="paper-table-wrap"><table className="paper-match">
    <thead><tr><th scope="col"><span className="sr-only">Question</span></th>{m.letters.map(l => <th scope="col" key={l}>{l}</th>)}</tr></thead>
    <tbody>{m.rows.map(r => {
      const res = p.results?.[r.q];
      return <tr key={r.q} id={`q-${r.q}`} className={`${p.current === r.q ? 'is-current' : ''} ${state(p, r.q)}`}>
        <th scope="row"><span className="paper-num">{r.q}</span> <Nodes nodes={r.text} />{res && !res.correct && <span className="paper-key is-wrong"><X size={14} /> {res.accepted.join(' or ')}</span>}<Why q={r.q} /></th>
        {m.letters.map(l => {
          const on = p.answers[r.q] === l;
          const mark = res ? (res.accepted.some(a => a.toLowerCase() === l.toLowerCase()) ? 'is-right' : on ? 'is-wrong' : '') : '';
          return <td key={l}><button type="button" role="radio" aria-checked={on} aria-label={`Question ${r.q}: ${l}`} disabled={p.locked}
            className={`${on ? 'is-on' : ''} ${mark}`} onClick={() => { p.setAnswer(r.q, on ? '' : l); p.onFocusQ(r.q); }}>{l}</button></td>;
        })}
      </tr>;
    })}</tbody>
  </table></div>;
}

function Headings({ h, group }: { h: HeadingsData; group: number }) {
  return <>
    <Cards cards={h.cards} group={group} />
    <div className="paper-heading-rows">{h.rows.map(r => <p key={r.q}><span>Paragraph {r.para}</span><Slot q={r.q} group={group} cards={h.cards} label={`Heading for paragraph ${r.para}`} /></p>)}</div>
  </>;
}

/** The heading slot shown in the passage, above its paragraph. */
export function PassageHeadingSlot({ q, group, cards, para }: { q: number; group: number; cards: Card[]; para: string }) {
  return <div className="paper-passage-slot"><Slot q={q} group={group} cards={cards} label={`Heading for paragraph ${para}`} anchor={false} /></div>;
}

function Node({ n }: { n: PaperNode }) {
  const g = useContext(GroupCtx);
  if (typeof n === 'string') return <>{n}</>;
  if (Array.isArray(n)) {
    const [tag, maybe, ...rest] = n;
    const attrs = isAttrs(maybe) ? maybe : null;
    let kids = (attrs ? rest : [maybe, ...rest]).filter(x => x !== undefined) as PaperNode[];
    if (['table', 'thead', 'tbody', 'tr', 'ul', 'ol'].includes(tag)) kids = kids.filter(k => typeof k !== 'string' || k.trim()); // no stray text inside table/list markup
    if (!TAGS.has(tag)) return <Nodes nodes={kids} />;
    if (tag === 'br') return <br />;
    const Tag = tag as 'p';
    const props: Record<string, unknown> = {};
    if (attrs?.colspan) props.colSpan = attrs.colspan;
    if (attrs?.rowspan) props.rowSpan = attrs.rowspan;
    if (attrs?.sub) props.className = 'paper-subhead';
    const el = <Tag {...props}><Nodes nodes={kids} /></Tag>;
    return tag === 'table' ? <div className="paper-table-wrap">{el}</div> : el;
  }
  if ('gap' in n) return <Gap q={n.gap} />;
  if ('drop' in n) return <Slot q={n.drop} group={g.from} cards={g.cards} />;
  if ('cards' in n) return <Cards cards={n.cards} group={g.from} />;
  if ('img' in n) return <a className="paper-img" href={n.img} target="_blank" rel="noreferrer"><Image src={n.img} alt={n.alt} width={956} height={700} /></a>;
  if ('label' in n) return <p className="paper-label"><Gap q={n.label.q} /></p>;
  if ('choice' in n) return <Choice c={n.choice} />;
  if ('match' in n) return <Match m={n.match} />;
  if ('headings' in n) return <Headings h={n.headings} group={g.from} />;
  return null;
}

export function Nodes({ nodes }: { nodes: PaperNode[] }) {
  return <>{nodes.map((n, i) => <Node key={i} n={n} />)}</>;
}

/** Finds the word box of a group so drop slots that appear before it know their options. */
function groupCards(nodes: PaperNode[]): Card[] {
  for (const n of nodes) {
    if (Array.isArray(n)) { const c = groupCards(n.slice(1) as PaperNode[]); if (c.length) return c; }
    else if (n && typeof n === 'object' && 'cards' in n) return n.cards;
  }
  return [];
}

export function QuestionGroup({ g }: { g: LayoutGroup }) {
  return <section className="paper-group" aria-labelledby={`g-${g.from}`}>
    <h3 id={`g-${g.from}`}>Questions {g.from}{g.to !== g.from ? `–${g.to}` : ''}</h3>
    <GroupCtx.Provider value={{ from: g.from, cards: groupCards(g.nodes), ids: questionIds(g.nodes) }}><div className="paper-body"><Nodes nodes={g.nodes} /></div></GroupCtx.Provider>
  </section>;
}

/** Question numbers each group answers, in order (used for navigation and counts). */
export function questionIds(nodes: PaperNode[]): number[] {
  const out: number[] = [];
  const walk = (ns: PaperNode[]) => ns.forEach(n => {
    if (typeof n === 'string') return;
    if (Array.isArray(n)) return walk(n.slice(1).filter(x => typeof x !== 'object' || x === null || Array.isArray(x) || !isAttrs(x)) as PaperNode[]);
    if ('gap' in n) out.push(n.gap); else if ('drop' in n) out.push(n.drop); else if ('label' in n) out.push(n.label.q);
    else if ('choice' in n) out.push(...n.choice.q); else if ('match' in n) out.push(...n.match.rows.map(r => r.q));
    else if ('headings' in n) out.push(...n.headings.rows.map(r => r.q));
  });
  walk(nodes);
  return out;
}
