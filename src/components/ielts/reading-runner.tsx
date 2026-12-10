'use client';
import { ExamRunner, type ReadingData } from './exam-runner';

export type TestData = ReadingData;
export function ReadingRunner({ data }: { data: TestData }) { return <ExamRunner skill="reading" data={data} />; }
