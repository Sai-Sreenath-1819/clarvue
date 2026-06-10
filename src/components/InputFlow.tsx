import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft, ArrowRight, Sparkles, RefreshCw, AlertTriangle, Settings, Key } from "lucide-react";
import Logo from "./Logo";
import { AiSettings } from "./AiSettingsModal";

const industries = [
  "SaaS",
  "Consumer App",
  "Marketplace",
  "Hardware",
  "DeepTech",
  "Creator Tools",
  "Other"
];

const stages = [
  "Just an idea",
  "Building MVP",
  "Already launched"
];

const loadingTexts = [
  "Analyzing your market assumptions…",
  "Cross-referencing the startup graveyard…",
  "Stress-testing your revenue model…",
  "Consulting a brutally honest inner circle…",
  "Preparing your Clarvue report…"
];

interface InputFlowProps {
  onBackToLanding: () => void;
  onOpenSettings: () => void;
  onSaveSettings: (settings: AiSettings) => void;
  currentSettings: AiSettings;
}

export default function InputFlow({ onBackToLanding, onOpenSettings, onSaveSettings, currentSettings }: InputFlowProps) {
  const router = useRouter();
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [error, setError] = useState<string | null>(null);
  const [errorCode, setErrorCode] = useState<string | null>(null);
  const [tempKey, setTempKey] = useState("");
  const [loadingTextIndex, setLoadingTextIndex] = useState(0);

  // Form states
  const [idea, setIdea] = useState("");
  const [industry, setIndustry] = useState("SaaS");
  const [stage, setStage] = useState("Just an idea");
  const [targetCustomer, setTargetCustomer] = useState("");
  const [revenueModel, setRevenueModel] = useState("");
  const [competitor, setCompetitor] = useState("");
  const [unfairAdvantage, setUnfairAdvantage] = useState("");
  const [whyYou, setWhyYou] = useState("");

  // Static options moved outside component function scope

  // Cycle loading messages when on step 3
  useEffect(() => {
    if (step !== 3) return;
    const interval = setInterval(() => {
      setLoadingTextIndex((prev) => (prev + 1) % loadingTexts.length);
    }, 2500);
    return () => clearInterval(interval);
  }, [step]);

  // Handle Step 1 verification
  const handleContinue = () => {
    if (!idea.trim()) {
      setError("Please describe what you are building.");
      return;
    }
    if (idea.trim().length < 20) {
      setError("Please write a bit more detail (minimum 20 characters) so the AI can provide a precise verdict.");
      return;
    }
    setError(null);
    setStep(2);
  };

  // Handle key saving locally and auto-retrying
  const handleSaveTempKey = async () => {
    if (!tempKey.trim()) return;
    const newSettings = {
      ...currentSettings,
      customApiKey: tempKey.trim()
    };
    onSaveSettings(newSettings);
    setErrorCode(null);
    setError(null);
    
    // Auto-retry generation directly with the newly set key
    setStep(3);

    try {
      const response = await fetch("/api/generate-report", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          idea,
          industry,
          stage,
          targetCustomer,
          revenueModel,
          competitor: competitor.trim(),
          unfairAdvantage: unfairAdvantage.trim(),
          whyYou: whyYou.trim(),
          aiSettings: newSettings,
        }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw {
          code: errorData.error,
          message: errorData.message || "Failed to generate report"
        };
      }

      const data = await response.json();
      if (data.slug) {
        router.push(`/report/${data.slug}`);
      } else {
        throw { code: "GENERATION_FAILED", message: "No slug returned from generator" };
      }
    } catch (err: unknown) {
      console.error(err);
      const errorObject = err as { message?: string; code?: string };
      const errorMessage = errorObject.message || "An error occurred during report generation. Please try again.";
      setError(errorMessage);
      setErrorCode(errorObject.code || "UNKNOWN");
      setStep(2);
    }
  };

  // Handle report generation
  const handleGenerateReport = async () => {
    if (!targetCustomer.trim() || !revenueModel.trim()) {
      setError("Please answer who your target customer is and how you will make money.");
      return;
    }

    setError(null);
    setErrorCode(null);
    setStep(3);

    try {
      const response = await fetch("/api/generate-report", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          idea,
          industry,
          stage,
          targetCustomer,
          revenueModel,
          competitor: competitor.trim(),
          unfairAdvantage: unfairAdvantage.trim(),
          whyYou: whyYou.trim(),
          aiSettings: currentSettings, // Pass dynamic settings to route
        }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw {
          code: errorData.error,
          message: errorData.message || "Failed to generate report"
        };
      }

      const data = await response.json();
      if (data.slug) {
        // Smoothly route to report
        router.push(`/report/${data.slug}`);
      } else {
        throw { code: "GENERATION_FAILED", message: "No slug returned from generator" };
      }
    } catch (err: unknown) {
      console.error(err);
      const errorObject = err as { message?: string; code?: string };
      const errorMessage = errorObject.message || "An error occurred during report generation. Please try again.";
      setError(errorMessage);
      setErrorCode(errorObject.code || "UNKNOWN");
      setStep(2); // Go back to edit
    }
  };

  return (
    <div className="min-h-screen flex flex-col justify-center items-center px-4 py-12 relative max-w-2xl mx-auto w-full">
      {/* Top logo & settings header */}
      {step !== 3 && (
        <>
          <div className="absolute top-6 left-6">
            <button onClick={onBackToLanding} className="hover:opacity-80 transition duration-300">
              <Logo size="sm" />
            </button>
          </div>
          <div className="absolute top-6 right-6">
            <button 
              onClick={onOpenSettings} 
              className="flex items-center justify-center p-2.5 rounded-full border border-navy-border bg-navy-light/40 hover:bg-navy-light text-offwhite-muted hover:text-offwhite transition duration-300"
              title="Configure AI model & API key"
            >
              <Settings size={18} />
            </button>
          </div>
        </>
      )}

      {/* Progress Bar Header */}
      {step !== 3 && (
        <div className="w-full mb-8">
          <div className="flex justify-between items-center text-xs font-semibold tracking-wider text-offwhite-muted mb-2 uppercase">
            <span>Step {step} of 2</span>
            <span>{step === 1 ? "Core Idea" : "Market Context"}</span>
          </div>
          <div className="w-full h-1.5 bg-navy-light rounded-full overflow-hidden border border-navy-border/30">
            <div 
              className="h-full bg-teal transition-all duration-500 ease-out" 
              style={{ width: step === 1 ? "50%" : "100%" }}
            />
          </div>
        </div>
      )}

      {/* Content Cards */}
      <div className="w-full rounded-3xl border border-navy-border bg-navy-light/65 p-6 sm:p-10 backdrop-blur-md shadow-[0_10px_40px_rgba(0,0,0,0.3)]">
        {error && step !== 3 && (
          <div className="mb-6 space-y-3">
            <div className="p-4 rounded-xl border border-negative/20 bg-negative/5 text-negative text-sm flex items-start gap-2 animate-fade-in">
              <AlertTriangle className="shrink-0 mt-0.5" size={16} />
              <span className="flex-1">{error}</span>
            </div>
            
            {/* Inline key configuration card */}
            {(errorCode === "API_KEY_MISSING" || errorCode === "API_KEY_INVALID") && (
              <div className="p-5 rounded-2xl border border-teal/20 bg-teal/5 text-sm space-y-3 animate-fade-in text-left">
                <div className="flex items-start gap-2 text-offwhite font-semibold">
                  <Key className="shrink-0 mt-0.5 text-teal animate-pulse" size={16} />
                  <span>Provide your {currentSettings.provider === "google" ? "Gemini" : "Claude"} API Key</span>
                </div>
                <p className="text-xs text-offwhite-muted leading-relaxed">
                  To run reports directly on your own quota, please enter your personal API key below. This key is saved locally in your browser.
                </p>
                <div className="flex flex-col sm:flex-row gap-2 pt-1">
                  <input
                    type="password"
                    placeholder={`Enter your ${currentSettings.provider === "google" ? "Gemini" : "Claude"} API Key`}
                    value={tempKey}
                    onChange={(e) => setTempKey(e.target.value)}
                    className="flex-1 rounded-xl border border-navy-border bg-navy-dark px-3 py-2 text-xs font-mono text-offwhite focus:border-teal/50 focus:outline-none focus:ring-0 transition"
                  />
                  <button
                    type="button"
                    onClick={handleSaveTempKey}
                    className="px-5 py-2 rounded-xl bg-teal text-navy text-xs font-bold hover:bg-teal-hover transition duration-300 shadow-md whitespace-nowrap"
                  >
                    Save & Retry
                  </button>
                </div>
              </div>
            )}
          </div>
        )}

        {/* STEP 1: Your Idea */}
        {step === 1 && (
          <div className="space-y-6 animate-fade-in">
            <div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-offwhite tracking-tight mb-2">
                What are you building?
              </h2>
              <p className="text-sm text-offwhite-muted">
                Describe your startup idea in detail. The more specific your inputs, the sharper your analysis.
              </p>
            </div>

            <div className="space-y-2">
              <label htmlFor="idea-description" className="block text-sm font-semibold text-offwhite">
                Describe your startup idea
              </label>
              <textarea
                id="idea-description"
                rows={4}
                value={idea}
                onChange={(e) => setIdea(e.target.value)}
                placeholder="Describe your startup idea in 2-3 sentences. Be specific — vague inputs get vague verdicts."
                className="w-full rounded-xl border border-navy-border bg-navy-dark/70 p-4 text-offwhite placeholder:text-offwhite-muted/40 focus:border-teal/50 focus:outline-none transition text-sm leading-relaxed resize-none"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <label htmlFor="industry-select" className="block text-sm font-semibold text-offwhite">
                  Industry
                </label>
                <select
                  id="industry-select"
                  value={industry}
                  onChange={(e) => setIndustry(e.target.value)}
                  className="w-full rounded-xl border border-navy-border bg-navy-dark/70 p-3.5 text-offwhite focus:border-teal/50 focus:outline-none transition text-sm cursor-pointer"
                >
                  {industries.map((ind) => (
                    <option key={ind} value={ind} className="bg-navy-light text-offwhite">
                      {ind}
                    </option>
                  ))}
                </select>
              </div>

              <div className="space-y-2">
                <label htmlFor="stage-select" className="block text-sm font-semibold text-offwhite">
                  Current Stage
                </label>
                <select
                  id="stage-select"
                  value={stage}
                  onChange={(e) => setStage(e.target.value)}
                  className="w-full rounded-xl border border-navy-border bg-navy-dark/70 p-3.5 text-offwhite focus:border-teal/50 focus:outline-none transition text-sm cursor-pointer"
                >
                  {stages.map((stg) => (
                    <option key={stg} value={stg} className="bg-navy-light text-offwhite">
                      {stg}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="pt-4 flex justify-between gap-4">
              <button
                type="button"
                onClick={onBackToLanding}
                className="flex items-center gap-1.5 px-6 py-3 rounded-full border border-navy-border bg-transparent text-offwhite-muted text-sm font-semibold hover:text-offwhite transition duration-300"
              >
                <ArrowLeft size={16} /> Back
              </button>
              <button
                type="button"
                onClick={handleContinue}
                className="flex-1 sm:flex-initial flex items-center justify-center gap-1.5 px-8 py-3 rounded-full bg-teal text-navy text-sm font-bold hover:bg-teal-hover transition duration-300"
              >
                Continue
                <ArrowRight size={16} />
              </button>
            </div>
          </div>
        )}

        {/* STEP 2: Quick Context (5 Questions) */}
        {step === 2 && (
          <div className="space-y-6 animate-fade-in">
            <div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-offwhite tracking-tight mb-2">
                Add context
              </h2>
              <p className="text-sm text-offwhite-muted">
                These details help stress-test your business viability and competitor defensibility.
              </p>
            </div>

            <div className="space-y-4">
              {/* Q1 */}
              <div className="space-y-2">
                <label htmlFor="customer" className="block text-sm font-semibold text-offwhite">
                  Who exactly is your target customer?
                </label>
                <input
                  id="customer"
                  type="text"
                  value={targetCustomer}
                  onChange={(e) => setTargetCustomer(e.target.value)}
                  placeholder="e.g. Solo dentists, marketing agency owners, parents of toddlers"
                  className="w-full rounded-xl border border-navy-border bg-navy-dark/70 px-4 py-3 text-offwhite placeholder:text-offwhite-muted/40 focus:border-teal/50 focus:outline-none transition text-sm"
                />
              </div>

              {/* Q2 */}
              <div className="space-y-2">
                <label htmlFor="revenue" className="block text-sm font-semibold text-offwhite">
                  How do you plan to make money?
                </label>
                <input
                  id="revenue"
                  type="text"
                  value={revenueModel}
                  onChange={(e) => setRevenueModel(e.target.value)}
                  placeholder="e.g. Monthly subscription of $49/mo, transaction commission fee"
                  className="w-full rounded-xl border border-navy-border bg-navy-dark/70 px-4 py-3 text-offwhite placeholder:text-offwhite-muted/40 focus:border-teal/50 focus:outline-none transition text-sm"
                />
              </div>

              {/* Q3 */}
              <div className="space-y-2">
                <label htmlFor="competitor" className="block text-sm font-semibold text-offwhite">
                  Name one competitor you&apos;ve already found
                </label>
                <input
                  id="competitor"
                  type="text"
                  value={competitor}
                  onChange={(e) => setCompetitor(e.target.value)}
                  placeholder="e.g. Salesforce, manually on Excel sheets, Canva"
                  className="w-full rounded-xl border border-navy-border bg-navy-dark/70 px-4 py-3 text-offwhite placeholder:text-offwhite-muted/40 focus:border-teal/50 focus:outline-none transition text-sm"
                />
              </div>

              {/* Q4 */}
              <div className="space-y-2">
                <label htmlFor="advantage" className="block text-sm font-semibold text-offwhite">
                  What&apos;s your unfair advantage?
                </label>
                <input
                  id="advantage"
                  type="text"
                  value={unfairAdvantage}
                  onChange={(e) => setUnfairAdvantage(e.target.value)}
                  placeholder="e.g. Direct access to 50 agency owners, custom API algorithm"
                  className="w-full rounded-xl border border-navy-border bg-navy-dark/70 px-4 py-3 text-offwhite placeholder:text-offwhite-muted/40 focus:border-teal/50 focus:outline-none transition text-sm"
                />
              </div>

              {/* Q5 */}
              <div className="space-y-2">
                <label htmlFor="founder-fit" className="block text-sm font-semibold text-offwhite">
                  Why are YOU the right person to build this?
                </label>
                <input
                  id="founder-fit"
                  type="text"
                  value={whyYou}
                  onChange={(e) => setWhyYou(e.target.value)}
                  placeholder="e.g. 5 years working in logistics operations, full-stack engineer"
                  className="w-full rounded-xl border border-navy-border bg-navy-dark/70 px-4 py-3 text-offwhite placeholder:text-offwhite-muted/40 focus:border-teal/50 focus:outline-none transition text-sm"
                />
              </div>
            </div>

            <div className="pt-4 flex justify-between gap-4">
              <button
                type="button"
                onClick={() => setStep(1)}
                className="flex items-center gap-1.5 px-6 py-3 rounded-full border border-navy-border bg-transparent text-offwhite-muted text-sm font-semibold hover:text-offwhite transition duration-300"
              >
                <ArrowLeft size={16} /> Back
              </button>
              <button
                type="button"
                onClick={handleGenerateReport}
                className="flex-1 flex items-center justify-center gap-2 px-8 py-3 rounded-full bg-teal text-navy text-sm font-bold hover:bg-teal-hover transition duration-300 shadow-[0_0_20px_rgba(0,212,170,0.15)]"
              >
                <Sparkles size={16} />
                Generate My Clarvue Report
              </button>
            </div>
          </div>
        )}

        {/* STEP 3: Loading Screen */}
        {step === 3 && (
          <div className="py-12 flex flex-col justify-center items-center text-center space-y-8 animate-fade-in">
            {/* Centered Rotating Logo */}
            <Logo size="lg" />

            {/* Circular Progress Loader */}
            <div className="relative flex items-center justify-center w-24 h-24">
              <div className="absolute inset-0 rounded-full border-[6px] border-teal/10" />
              <div className="absolute inset-0 rounded-full border-[6px] border-transparent border-t-teal animate-spin" style={{ animationDuration: "1s" }} />
              <RefreshCw className="text-teal/40 animate-pulse" size={24} />
            </div>

            {/* Cycling loading message */}
            <div className="h-10 flex items-center justify-center">
              <p className="text-base sm:text-lg text-teal font-medium tracking-wide animate-pulse">
                {loadingTexts[loadingTextIndex]}
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
