import { prisma } from "@/lib/prisma";
import ReportView from "@/components/ReportView";
import { notFound } from "next/navigation";

interface PageProps {
  params: {
    slug: string;
  };
}

export default async function ReportPage({ params }: PageProps) {
  const { slug } = params;

  const report = await prisma.report.findUnique({
    where: { slug },
  });

  if (!report) {
    notFound();
  }

  // Cast report to match ReportData interface requirements in ReportView
  const formattedReport = {
    ...report,
    createdAt: report.createdAt.toISOString(),
  };

  return (
    <main className="min-h-screen relative bg-navy text-offwhite">
      <ReportView report={formattedReport} />
    </main>
  );
}
