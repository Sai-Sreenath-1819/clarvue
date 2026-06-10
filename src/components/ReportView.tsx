"use client";

import { useState, useEffect } from "react";
import { 
  Flame, 
  TrendingUp, 
  Rocket, 
  Play, 
  BookOpen, 
  Share2, 
  Download, 
  Plus, 
  Check, 
  Lock,
  Mail,
  Loader2
} from "lucide-react";
import confetti from "canvas-confetti";
import Logo from "./Logo";

const XIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
  </svg>
);

interface ReportData {
  slug: string;
  createdAt: string;
  idea: string;
  industry: string;
  stage: string;
  targetCustomer: string;
  revenueModel: string;
  competitor: string;
  unfairAdvantage: string;
  whyYou: string;
  
  title: string;
  tagline: string;
  description: string;
  harshTruths: string;       // JSON string
  realOpportunities: string; // JSON string
  
  gtmChannel: string;
  gtmMessaging: string;
  gtmPricing: string;
  gtmBeachhead: string;
  
  firstMove: string;
  clarityScore: number;
  verdict: string;
  
  scoreMarket: number;
  scoreExecution: number;
  scoreTiming: number;
  scoreDifferentiation: number;
  
  whatToReadNext: string;    // JSON string
  email: string | null;
}

interface ReportViewProps {
  report: ReportData;
}

export default function ReportView({ report }: ReportViewProps) {
  const [email, setEmail] = useState<string>("");
  const [isEmailSubmitted, setIsEmailSubmitted] = useState<boolean>(!!report.email);
  const [submittingEmail, setSubmittingEmail] = useState<boolean>(false);
  const [emailError, setEmailError] = useState<string | null>(null);
  const [copied, setCopied] = useState<boolean>(false);
  const [isExporting, setIsExporting] = useState<boolean>(false);

  // Parse JSON arrays safely
  const parseList = (jsonStr: string): string[] => {
    try {
      return JSON.parse(jsonStr);
    } catch {
      return [];
    }
  };

  const harshTruthsList = parseList(report.harshTruths);
  const realOpportunitiesList = parseList(report.realOpportunities);
  const readNextList = parseList(report.whatToReadNext);

  // Score color determinations
  const getScoreColorClass = (score: number) => {
    if (score <= 4) return "text-negative border-negative bg-negative/5";
    if (score <= 7) return "text-amber-500 border-amber-500 bg-amber-500/5";
    return "text-positive border-positive bg-positive/5";
  };

  const getScoreProgressColorClass = (score: number) => {
    if (score <= 4) return "bg-negative";
    if (score <= 7) return "bg-amber-500";
    return "bg-positive";
  };

  // Trigger confetti for high-scoring ideas on mount
  useEffect(() => {
    if (report.clarityScore >= 8) {
      const duration = 2 * 1000;
      const animationEnd = Date.now() + duration;
      const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 50 };

      const randomInRange = (min: number, max: number) => Math.random() * (max - min) + min;

      const interval = setInterval(function() {
        const timeLeft = animationEnd - Date.now();

        if (timeLeft <= 0) {
          return clearInterval(interval);
        }

        const particleCount = 50 * (timeLeft / duration);
        confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 } });
        confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 } });
      }, 250);

      return () => clearInterval(interval);
    }
  }, [report.clarityScore]);

  // Handle Share link copying
  const handleShare = () => {
    const shareUrl = `${window.location.origin}/report/${report.slug}`;
    navigator.clipboard.writeText(shareUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  // Handle PDF Export
  const handleExportPDF = async () => {
    if (!isEmailSubmitted) return;
    
    setIsExporting(true);
    // Dynamically import client-only packages to keep builds clean
    try {
      const html2canvas = (await import("html2canvas")).default;
      const jsPDF = (await import("jspdf")).default;

      const element = document.getElementById("report-document");
      if (!element) return;

      const canvas = await html2canvas(element, {
        scale: 2,
        useCORS: true,
        backgroundColor: "#F2F4F6", // Match light background theme for PDF
        logging: false
      });

      const imgData = canvas.toDataURL("image/png");
      const pdf = new jsPDF("p", "mm", "a4");
      const imgWidth = 210; // A4 Width in mm
      const pageHeight = 295; // A4 Height in mm
      const imgHeight = (canvas.height * imgWidth) / canvas.width;
      let heightLeft = imgHeight;
      let position = 0;

      pdf.addImage(imgData, "PNG", 0, position, imgWidth, imgHeight);
      heightLeft -= pageHeight;

      while (heightLeft >= 0) {
        position = heightLeft - imgHeight;
        pdf.addPage();
        pdf.addImage(imgData, "PNG", 0, position, imgWidth, imgHeight);
        heightLeft -= pageHeight;
      }

      pdf.save(`Clarvue_Report_${report.slug}.pdf`);
    } catch (err) {
      console.error("Failed to generate PDF:", err);
    } finally {
      setIsExporting(false);
    }
  };

  // Handle Email capture submission
  const handleEmailSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) {
      setEmailError("Please enter your email");
      return;
    }

    setSubmittingEmail(true);
    setEmailError(null);

    try {
      const response = await fetch("/api/capture-email", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          slug: report.slug,
          email: email.trim(),
        }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || "Failed to submit email");
      }

      setIsEmailSubmitted(true);
    } catch (err: unknown) {
      const errorMessage = err instanceof Error ? err.message : "Something went wrong. Please try again.";
      setEmailError(errorMessage);
    } finally {
      setSubmittingEmail(false);
    }
  };

  // Social Share Pre-filled Text
  const tweetText = encodeURIComponent(
    `I ran my startup idea through Clarvue. Clarity Score: ${report.clarityScore}/10. "${report.verdict}" — clarvue.com/report/${report.slug}`
  );

  return (
    <div className="min-h-screen py-12 px-4 sm:px-6 max-w-5xl mx-auto w-full">
      {/* Top Navbar */}
      <header className="flex justify-between items-center mb-10 pb-6 border-b border-navy-border/50">
        <button 
          onClick={() => window.location.href = "/"}
          className="hover:opacity-80 transition duration-300"
        >
          <Logo />
        </button>
        <button
          onClick={() => window.location.href = "/"}
          className="flex items-center gap-1.5 px-4 py-2 rounded-full border border-navy-border hover:bg-navy-light text-offwhite text-sm font-semibold transition duration-300"
        >
          <Plus size={14} /> Start New Report
        </button>
      </header>

      {/* Main Document Wrapper */}
      <div id="report-document" className="bg-navy-light/90 backdrop-blur-md rounded-3xl border border-navy-border p-6 sm:p-12 mb-8 shadow-[0_20px_40px_rgba(0,0,0,0.04)]">
        {/* Header Block */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-12 pb-8 border-b border-navy-border/50">
          <div className="space-y-2">
            <span className="text-xs font-bold tracking-widest text-teal uppercase">
              Your Clarvue Report
            </span>
            <h1 className="text-3xl sm:text-5xl font-extrabold text-offwhite tracking-tight">
              {report.title}
            </h1>
            <p className="text-base sm:text-lg text-offwhite-muted italic">
              &ldquo;{report.tagline}&rdquo;
            </p>
          </div>
          
          {/* Circular Score Badge */}
          <div className="flex items-center gap-4 shrink-0 bg-navy-light/40 border border-navy-border/60 p-4 rounded-2xl">
            <div className="text-right">
              <span className="block text-[10px] font-bold uppercase tracking-widest text-offwhite-muted">
                Clarity Score™
              </span>
              <span className="text-xs text-offwhite-muted/70">
                Viability Rating
              </span>
            </div>
            <div className={`w-16 h-16 rounded-full border-[3px] flex items-center justify-center font-extrabold text-2xl ${getScoreColorClass(report.clarityScore)}`}>
              {report.clarityScore}
            </div>
          </div>
        </div>

        {/* 7 Core Report Sections Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* A) IDEA OVERVIEW - Neutral full-width */}
          <div className="md:col-span-2 rounded-2xl border border-navy-border bg-navy-light/20 p-6 sm:p-8 hover:bg-navy-light/35 transition duration-300">
            <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
              <h2 className="text-xl font-bold text-offwhite tracking-tight">
                Idea Overview
              </h2>
              <div className="flex gap-2">
                <span className="text-[10px] font-semibold tracking-wider text-teal bg-teal/10 border border-teal/20 px-2.5 py-1 rounded-full">
                  {report.industry}
                </span>
                <span className="text-[10px] font-semibold tracking-wider text-teal bg-teal/10 border border-teal/20 px-2.5 py-1 rounded-full">
                  {report.stage}
                </span>
              </div>
            </div>
            <div className="text-sm text-offwhite-muted/90 space-y-4 leading-relaxed whitespace-pre-wrap">
              {report.description}
            </div>
          </div>

          {/* B) THE HARSH TRUTH - Red-tinted */}
          <div className="rounded-2xl border-l-4 border-l-negative border border-navy-border bg-negative/5 p-6 sm:p-8 hover:bg-negative/[0.08] transition duration-300">
            <h2 className="text-xl font-bold text-negative flex items-center gap-2 mb-6">
              <Flame size={20} className="shrink-0" />
              What Could Kill This
            </h2>
            <ul className="space-y-4">
              {harshTruthsList.map((truth, idx) => (
                <li key={idx} className="text-sm text-offwhite-muted leading-relaxed flex items-start gap-2.5">
                  <span className="text-negative font-bold mt-0.5">•</span>
                  <span>{truth}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* C) THE REAL OPPORTUNITY - Green-tinted */}
          <div className="rounded-2xl border-l-4 border-l-positive border border-navy-border bg-positive/5 p-6 sm:p-8 hover:bg-positive/[0.08] transition duration-300">
            <h2 className="text-xl font-bold text-positive flex items-center gap-2 mb-6">
              <TrendingUp size={20} className="shrink-0" />
              What Could Make This Work
            </h2>
            <ul className="space-y-4">
              {realOpportunitiesList.map((opp, idx) => (
                <li key={idx} className="text-sm text-offwhite-muted leading-relaxed flex items-start gap-2.5">
                  <span className="text-positive font-bold mt-0.5">•</span>
                  <span>{opp}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* D) GO-TO-MARKET STRATEGY - Blue-tinted */}
          <div className="rounded-2xl border-l-4 border-l-blue-500 border border-navy-border bg-blue-500/5 p-6 sm:p-8 hover:bg-blue-500/[0.08] transition duration-300">
            <h2 className="text-xl font-bold text-blue-400 flex items-center gap-2 mb-6">
              <Rocket size={20} className="shrink-0" />
              How to Find Your First 100 Customers
            </h2>
            <div className="space-y-5">
              <div>
                <span className="block text-[10px] font-bold text-blue-400 uppercase tracking-widest mb-1">
                  Recommended Channel
                </span>
                <p className="text-sm text-offwhite-muted leading-relaxed">
                  {report.gtmChannel}
                </p>
              </div>
              <div>
                <span className="block text-[10px] font-bold text-blue-400 uppercase tracking-widest mb-1">
                  Messaging Angle
                </span>
                <p className="text-sm text-offwhite-muted italic leading-relaxed">
                  {report.gtmMessaging}
                </p>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <span className="block text-[10px] font-bold text-blue-400 uppercase tracking-widest mb-1">
                    Pricing Suggestion
                  </span>
                  <p className="text-xs text-offwhite-muted leading-relaxed">
                    {report.gtmPricing}
                  </p>
                </div>
                <div>
                  <span className="block text-[10px] font-bold text-blue-400 uppercase tracking-widest mb-1">
                    Beachhead Market
                  </span>
                  <p className="text-xs text-offwhite-muted leading-relaxed">
                    {report.gtmBeachhead}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* E) FIRST MOVE - Teal-tinted */}
          <div className="rounded-2xl border-l-4 border-l-teal border border-navy-border bg-teal/5 p-6 sm:p-8 hover:bg-teal/[0.08] transition duration-300">
            <h2 className="text-xl font-bold text-teal flex items-center gap-2 mb-6">
              <Play size={20} className="shrink-0 animate-pulse" />
              What to Do in the Next 7 Days
            </h2>
            <div className="p-4 rounded-xl bg-navy-dark/60 border border-teal/20 mb-4">
              <span className="block text-[10px] font-bold text-teal uppercase tracking-widest mb-2">
                Your Smallest Validation Test
              </span>
              <p className="text-sm text-offwhite font-medium leading-relaxed">
                {report.firstMove}
              </p>
            </div>
            <p className="text-xs text-offwhite-muted leading-relaxed">
              Don&apos;t write another line of code or build a landing page. Execute this single verification process first to see if customers are willing to engage.
            </p>
          </div>

          {/* F) CLARITY SCORE BREAKDOWN - Full width */}
          <div className="md:col-span-2 rounded-2xl border border-navy-border bg-navy-light/10 p-6 sm:p-10 flex flex-col items-center">
            <h2 className="text-xs font-bold tracking-widest text-offwhite-muted uppercase mb-4">
              Viability Metrics Breakdown
            </h2>
            <div className="text-center max-w-xl mb-8">
              <div className="flex justify-center items-baseline gap-2 mb-3">
                <span className="text-5xl font-extrabold text-offwhite">{report.clarityScore}</span>
                <span className="text-offwhite-muted text-lg">/ 10</span>
              </div>
              <p className="text-sm text-teal font-medium">
                &ldquo;{report.verdict}&rdquo;
              </p>
            </div>

            {/* Slider Bars */}
            <div className="w-full max-w-2xl space-y-4">
              {/* Axes 1: Market */}
              <div>
                <div className="flex justify-between text-xs font-semibold text-offwhite-muted mb-1.5">
                  <span>Market Dynamics</span>
                  <span>{report.scoreMarket} / 10</span>
                </div>
                <div className="h-2 bg-navy-dark rounded-full overflow-hidden">
                  <div 
                    className={`h-full ${getScoreProgressColorClass(report.scoreMarket)} transition-all duration-1000`} 
                    style={{ width: `${report.scoreMarket * 10}%` }}
                  />
                </div>
              </div>

              {/* Axes 2: Execution */}
              <div>
                <div className="flex justify-between text-xs font-semibold text-offwhite-muted mb-1.5">
                  <span>Execution Complexity</span>
                  <span>{report.scoreExecution} / 10</span>
                </div>
                <div className="h-2 bg-navy-dark rounded-full overflow-hidden">
                  <div 
                    className={`h-full ${getScoreProgressColorClass(report.scoreExecution)} transition-all duration-1000`} 
                    style={{ width: `${report.scoreExecution * 10}%` }}
                  />
                </div>
              </div>

              {/* Axes 3: Timing */}
              <div>
                <div className="flex justify-between text-xs font-semibold text-offwhite-muted mb-1.5">
                  <span>Timing & Tailwinds</span>
                  <span>{report.scoreTiming} / 10</span>
                </div>
                <div className="h-2 bg-navy-dark rounded-full overflow-hidden">
                  <div 
                    className={`h-full ${getScoreProgressColorClass(report.scoreTiming)} transition-all duration-1000`} 
                    style={{ width: `${report.scoreTiming * 10}%` }}
                  />
                </div>
              </div>

              {/* Axes 4: Differentiation */}
              <div>
                <div className="flex justify-between text-xs font-semibold text-offwhite-muted mb-1.5">
                  <span>Differentiation / Moat</span>
                  <span>{report.scoreDifferentiation} / 10</span>
                </div>
                <div className="h-2 bg-navy-dark rounded-full overflow-hidden">
                  <div 
                    className={`h-full ${getScoreProgressColorClass(report.scoreDifferentiation)} transition-all duration-1000`} 
                    style={{ width: `${report.scoreDifferentiation * 10}%` }}
                  />
                </div>
              </div>
            </div>
          </div>

          {/* G) WHAT TO READ NEXT - Muted full-width */}
          <div className="md:col-span-2 rounded-2xl border border-navy-border bg-navy-light/10 p-6 sm:p-8 hover:bg-navy-light/25 transition duration-300">
            <h2 className="text-lg font-bold text-offwhite flex items-center gap-2 mb-4">
              <BookOpen size={18} className="text-teal" />
              What to Read Next
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {readNextList.map((resource, idx) => (
                <div key={idx} className="p-4 rounded-xl border border-navy-border/40 bg-navy-dark/40 text-xs text-offwhite-muted leading-relaxed hover:text-offwhite hover:border-navy-border transition duration-300">
                  <span className="block text-[10px] font-bold text-teal uppercase tracking-wider mb-1">
                    Resource #{idx + 1}
                  </span>
                  {resource}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Email Capture Gate Overlay / Lock Panel */}
      {!isEmailSubmitted && (
        <div className="rounded-3xl border border-teal/20 bg-teal/5 p-6 sm:p-10 mb-8 backdrop-blur-sm text-center max-w-2xl mx-auto">
          <div className="w-12 h-12 rounded-full bg-teal/10 text-teal flex items-center justify-center mx-auto mb-4">
            <Lock size={20} />
          </div>
          <h3 className="text-xl font-bold text-offwhite mb-2">
            Unlock Full Sharing & Exports
          </h3>
          <p className="text-sm text-offwhite-muted mb-6 max-w-md mx-auto">
            Input your email to unlock PDF exports and shareable report link generation to discuss with advisors.
          </p>

          <form onSubmit={handleEmailSubmit} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
            <div className="relative flex-1">
              <Mail className="absolute left-4 top-3.5 text-offwhite-muted/40" size={16} />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email address"
                className="w-full rounded-full border border-navy-border bg-navy-dark/95 pl-11 pr-4 py-3 text-offwhite placeholder:text-offwhite-muted/40 focus:border-teal/50 focus:outline-none transition text-sm"
              />
            </div>
            <button
              type="submit"
              disabled={submittingEmail}
              className="px-6 py-3 rounded-full bg-teal text-navy font-bold hover:bg-teal-hover transition duration-300 text-sm flex items-center justify-center gap-1.5 disabled:opacity-50 shrink-0"
            >
              {submittingEmail ? (
                <Loader2 size={16} className="animate-spin" />
              ) : (
                "Unlock Report"
              )}
            </button>
          </form>
          {emailError && (
            <p className="text-xs text-negative mt-2 text-center">{emailError}</p>
          )}
        </div>
      )}

      {/* Actions Panel */}
      <div id="report-actions" className="flex flex-wrap gap-4 justify-center items-center">
        {/* Share Action */}
        <button
          onClick={handleShare}
          disabled={!isEmailSubmitted}
          className="flex items-center gap-2 px-6 py-3 rounded-full border border-navy-border bg-navy-light text-offwhite hover:bg-navy-lighter font-semibold transition duration-300 disabled:opacity-30 disabled:hover:bg-navy-light"
        >
          {copied ? (
            <>
              <Check size={16} className="text-positive" />
              Copied!
            </>
          ) : (
            <>
              <Share2 size={16} />
              Share Report
            </>
          )}
        </button>

        {/* PDF Export Action */}
        <button
          onClick={handleExportPDF}
          disabled={!isEmailSubmitted || isExporting}
          className="flex items-center gap-2 px-6 py-3 rounded-full border border-navy-border bg-navy-light text-offwhite hover:bg-navy-lighter font-semibold transition duration-300 disabled:opacity-30 disabled:hover:bg-navy-light"
        >
          {isExporting ? (
            <>
              <Loader2 size={16} className="animate-spin" />
              Generating PDF...
            </>
          ) : (
            <>
              <Download size={16} />
              Export as PDF
            </>
          )}
        </button>

        {/* Twitter Share Action */}
        <a
          href={isEmailSubmitted ? `https://twitter.com/intent/tweet?text=${tweetText}` : undefined}
          target="_blank"
          rel="noopener noreferrer"
          className={`flex items-center gap-2 px-6 py-3 rounded-full bg-[#1DA1F2] text-white font-semibold transition duration-300 ${!isEmailSubmitted ? 'opacity-30 cursor-not-allowed' : 'hover:opacity-90'}`}
          onClick={(e) => !isEmailSubmitted && e.preventDefault()}
        >
          <XIcon className="w-4 h-4 shrink-0" />
          Share on X
        </a>
      </div>
    </div>
  );
}
