// Every Writing practice test, newest book first.
// `n` is the id used in URLs and saved answers, so it must never change or repeat: Book 21 keeps 1–4, other books use book × 10 + test (20 Test 4 = 204).
import { CAMBRIDGE_21_WRITING, type IeltsWritingTest } from './cambridge-21';
import { CAMBRIDGE_20_WRITING } from './cambridge-20';
import { CAMBRIDGE_19_WRITING } from './cambridge-19';
import { CAMBRIDGE_18_WRITING } from './cambridge-18';
import { CAMBRIDGE_17_WRITING } from './cambridge-17';
import { CAMBRIDGE_16_WRITING } from './cambridge-16';
import { CAMBRIDGE_15_WRITING } from './cambridge-15';

export const WRITING_TESTS: IeltsWritingTest[] = [...CAMBRIDGE_21_WRITING, ...CAMBRIDGE_20_WRITING, ...CAMBRIDGE_19_WRITING, ...CAMBRIDGE_18_WRITING, ...CAMBRIDGE_17_WRITING, ...CAMBRIDGE_16_WRITING, ...CAMBRIDGE_15_WRITING];
export const getWritingTest = (n: number) => WRITING_TESTS.find(t => t.n === n);
export const writingTestName = (n: number) => { const t = getWritingTest(n); return t ? `Cambridge ${t.book} · ${t.title}` : 'Writing test'; };
