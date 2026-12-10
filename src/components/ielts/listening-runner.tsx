'use client';
import { ExamRunner, type ListeningData } from './exam-runner';

export type ListeningTestData = ListeningData;
export function ListeningRunner({ data }: { data: ListeningTestData }) { return <ExamRunner skill="listening" data={data} />; }
