import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { RequireAuth } from '@/components/require-auth';
import { WritingPractice } from '@/components/writing-practice';
import { WRITING_TESTS, getWritingTest, writingTestName } from '@/lib/ielts-writing/tests';

export const dynamicParams = false;
export const generateStaticParams = async () => WRITING_TESTS.flatMap(t => [{ n: String(t.n), task: '1' }, { n: String(t.n), task: '2' }]);
export const metadata: Metadata = { title: 'Writing practice' };

export default async function Page({ params }: { params: Promise<{ n: string; task: string }> }) {
  const { n, task } = await params;
  const test = getWritingTest(Number(n));
  if (!test || (task !== '1' && task !== '2')) notFound();
  const t = task === '1'
    ? { prompt: test.task1.prompt, image: test.task1.image, imageAlt: test.task1.imageAlt, visualType: test.task1.visualType }
    : { prompt: test.task2.prompt };
  return <RequireAuth><WritingPractice testN={test.n} title={writingTestName(test.n)} task={task === '1' ? 1 : 2} t={t} /></RequireAuth>;
}
