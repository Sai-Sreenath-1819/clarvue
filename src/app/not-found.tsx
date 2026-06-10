import Link from "next/link";
import { AlertCircle, ArrowLeft } from "lucide-react";
import Logo from "@/components/Logo";

export default function NotFound() {
  return (
    <main className="min-h-screen flex flex-col justify-center items-center px-4 text-center bg-navy text-offwhite relative">
      {/* Background orbs */}
      <div className="absolute inset-0 -z-50 overflow-hidden pointer-events-none">
        <div className="absolute top-[20%] left-[20%] w-[400px] h-[400px] rounded-full bg-[#0EA5E9] opacity-20 blur-[80px]" />
        <div className="absolute bottom-[20%] right-[20%] w-[400px] h-[400px] rounded-full bg-[#7DD3FC] opacity-20 blur-[80px]" />
      </div>

      <div className="space-y-6 max-w-md">
        <div className="flex justify-center mb-8">
          <Logo size="lg" />
        </div>

        <div className="w-16 h-16 rounded-full bg-negative/10 text-negative flex items-center justify-center mx-auto">
          <AlertCircle size={28} />
        </div>

        <h1 className="text-3xl font-extrabold tracking-tight">Report Not Found</h1>
        <p className="text-sm text-offwhite-muted leading-relaxed">
          The clarity report you are looking for does not exist or has been deleted. Validate a new idea to generate a report.
        </p>

        <div className="pt-6">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 px-6 py-3 rounded-full bg-teal text-navy font-bold hover:bg-teal-hover transition duration-300 text-sm"
          >
            <ArrowLeft size={16} /> Back to Validator
          </Link>
        </div>
      </div>
    </main>
  );
}
