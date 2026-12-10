import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { loadReport } from '@/lib/mock-share.server';
import { MockReportView } from '@/components/mock/mock-report';

export const dynamic = 'force-dynamic';
// Private link for a lecturer: keep it out of search engines.
export const metadata: Metadata = { title: 'Mock test report', robots: { index: false, follow: false } };

export default async function ReportPage({ params }: { params: Promise<{ token: string }> }) {
  const report = await loadReport((await params).token);
  if (!report) notFound();
  return <MockReportView r={report} />;
}
