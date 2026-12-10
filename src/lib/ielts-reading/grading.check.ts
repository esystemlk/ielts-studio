// Self-check for grading.ts: run with `node --experimental-strip-types src/lib/ielts-reading/grading.check.ts`.
import assert from 'node:assert/strict';
// Loaded by path so tsc (no .ts-extension imports) and Node's type stripping both accept this file.
const { gradeReadingAnswer: g } = await import(new URL('./grading.ts', import.meta.url).href) as typeof import('./grading');

const kg = ['1,000 kg', '1000 kg'];
for (const a of ['1000kg', '1000 kg', '1,000 kg', '1,000kg', ' 1000 KG ', '1000 kg.']) assert.ok(g(a, kg, 2), a);
for (const a of ['1000kg/ 1000kg', '100 kg', '10000 kg', '']) assert.ok(!g(a, kg, 2), a);
assert.ok(g('Lettuces', ['lettuces'], 2));
assert.ok(!g('lettuce', ['lettuces'], 2));                 // plurals still matter
assert.ok(g('farmers’ market', ["farmers' market"], 2));
assert.ok(!g('the local farmers market', ['farmers market'], 2)); // word limit
assert.ok(g('1990', ['1990'], 1) && g('2,500,000', ['2500000'], 1));
assert.ok(g('car sharing', ['car-sharing'], 2) && g('car-sharing', ['car sharing'], 2));
assert.ok(g('£23.70', ['23.70'], 1) && g('20 per cent', ['20%', '20 percent'], 3) && g('20 %', ['20%'], 2));
assert.ok(g('B', ['B'], 2) && g('true', ['TRUE'], 2) && g('vii', ['vii'], 2) && !g('C', ['B'], 2)); // choices, T/F/NG, headings
console.log('grading ok');
