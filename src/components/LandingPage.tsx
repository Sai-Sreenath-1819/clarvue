import { 
  ArrowRight, 
  Flame, 
  TrendingUp, 
  Rocket, 
  Play, 
  Compass, 
  Layers,
  Settings
} from "lucide-react";
import Logo from "./Logo";
import { AiSettings } from "./AiSettingsModal";

interface LandingPageProps {
  onStart: () => void;
  onOpenSettings: () => void;
  currentSettings: AiSettings;
}

export default function LandingPage({ onStart, onOpenSettings, currentSettings }: LandingPageProps) {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Navbar */}
      <nav className="sticky top-4 z-50 max-w-6xl mx-auto w-full px-4 sm:px-6">
        <div className="flex justify-between items-center px-6 py-4 rounded-full border border-navy-border bg-navy-light/70 backdrop-blur-md">
          <Logo />
          <div className="flex items-center gap-3">
            <button
              onClick={onOpenSettings}
              className="flex items-center justify-center p-2.5 rounded-full border border-navy-border hover:bg-navy-light text-offwhite-muted hover:text-offwhite transition duration-300"
              title={`Configure AI Settings (Current: ${
                currentSettings.provider === "google" ? "Gemini" : "Claude"
              } (${currentSettings.model}))`}
            >
              <Settings size={18} />
            </button>
            <button 
              onClick={onStart}
              className="hidden sm:flex items-center gap-1.5 px-4 py-2 rounded-full bg-teal text-navy font-semibold hover:bg-teal-hover transition duration-300 text-sm"
            >
              Validate Idea
              <ArrowRight size={14} />
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="flex-1 flex flex-col justify-center items-center text-center px-4 max-w-4xl mx-auto pt-24 pb-16">
        <div className="animate-fade-in">
          <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold tracking-wider text-teal bg-teal/10 border border-teal/20 mb-6 uppercase">
            Clarity before commitment
          </span>
          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-offwhite mb-6 leading-tight">
            See your startup <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-offwhite via-teal to-teal-hover">
              idea clearly.
            </span>
          </h1>
          <p className="text-lg sm:text-xl text-offwhite-muted max-w-2xl mx-auto mb-10 leading-relaxed">
            Clarvue gives you an AI-powered clarity report — what&apos;s broken, what&apos;s promising, and what to do next.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <button 
              onClick={onStart}
              className="w-full sm:w-auto flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-teal text-navy text-lg font-bold hover:bg-teal-hover transition duration-300 shadow-[0_0_25px_rgba(0,212,170,0.25)]"
            >
              Get Your Clarity Report
              <ArrowRight size={18} />
            </button>
          </div>
        </div>
      </section>

      {/* Sample Teaser Cards Section */}
      <section className="max-w-6xl mx-auto w-full px-4 sm:px-6 py-12">
        <h2 className="text-xs font-bold uppercase tracking-widest text-offwhite-muted text-center mb-8">
          Previewing Clarvue Verdicts
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Sample 1: Low Score (Red) */}
          <div className="relative overflow-hidden rounded-2xl border border-navy-border bg-navy-light/40 p-6 flex flex-col h-72">
            <div className="flex justify-between items-start mb-4">
              <div>
                <h3 className="font-bold text-offwhite text-lg">EduFlow AI</h3>
                <p className="text-xs text-offwhite-muted">SaaS / Idea Stage</p>
              </div>
              <span className="flex items-center justify-center w-10 h-10 rounded-full border-2 border-negative text-negative font-bold text-sm bg-negative/5">
                3.8
              </span>
            </div>
            <p className="text-sm font-semibold text-negative mb-2 flex items-center gap-1">
              <Flame size={14} /> Critical Market Headwinds
            </p>
            {/* Blurred Teaser Text */}
            <div className="flex-1 relative">
              <div className="absolute inset-0 bg-gradient-to-b from-transparent to-navy/90 z-10" />
              <p className="text-xs text-offwhite-muted/40 select-none blur-[2px] leading-relaxed">
                The K-12 grading software space is dominated by monolithic legacy LMS systems with multi-year contract locks. B2B sales cycles to schools frequently exceed 12 months. Principals report extreme fatigue towards new software adoption...
              </p>
            </div>
            <div className="text-xs text-teal mt-auto pt-2 border-t border-navy-border font-medium">
              View full report details →
            </div>
          </div>

          {/* Sample 2: High Score (Green) */}
          <div className="relative overflow-hidden rounded-2xl border border-navy-border bg-navy-light/40 p-6 flex flex-col h-72 shadow-[0_4px_30px_rgba(62,207,142,0.03)]">
            <div className="flex justify-between items-start mb-4">
              <div>
                <h3 className="font-bold text-offwhite text-lg">HealthSync</h3>
                <p className="text-xs text-offwhite-muted">Marketplace / Launch Stage</p>
              </div>
              <span className="flex items-center justify-center w-10 h-10 rounded-full border-2 border-positive text-positive font-bold text-sm bg-positive/5">
                8.7
              </span>
            </div>
            <p className="text-sm font-semibold text-positive mb-2 flex items-center gap-1">
              <TrendingUp size={14} /> Strong Opportunity Alignment
            </p>
            {/* Blurred Teaser Text */}
            <div className="flex-1 relative">
              <div className="absolute inset-0 bg-gradient-to-b from-transparent to-navy/90 z-10" />
              <p className="text-xs text-offwhite-muted/40 select-none blur-[2.5px] leading-relaxed">
                Dental clinics suffer a 22% administrative waste on patient intake verification. A lightweight platform integrating real-time insurance validation solves a clear daily bottleneck. High willingness-to-pay identified in early clinics...
              </p>
            </div>
            <div className="text-xs text-teal mt-auto pt-2 border-t border-navy-border font-medium">
              View full report details →
            </div>
          </div>

          {/* Sample 3: Mid Score (Amber) */}
          <div className="relative overflow-hidden rounded-2xl border border-navy-border bg-navy-light/40 p-6 flex flex-col h-72">
            <div className="flex justify-between items-start mb-4">
              <div>
                <h3 className="font-bold text-offwhite text-lg">ReelCraft</h3>
                <p className="text-xs text-offwhite-muted">Creator Tools / MVP Stage</p>
              </div>
              <span className="flex items-center justify-center w-10 h-10 rounded-full border-2 border-amber-500 text-amber-500 font-bold text-sm bg-amber-500/5">
                6.2
              </span>
            </div>
            <p className="text-sm font-semibold text-amber-500 mb-2 flex items-center gap-1">
              <Rocket size={14} /> High Growth, Execution Sensitive
            </p>
            {/* Blurred Teaser Text */}
            <div className="flex-1 relative">
              <div className="absolute inset-0 bg-gradient-to-b from-transparent to-navy/90 z-10" />
              <p className="text-xs text-offwhite-muted/40 select-none blur-[2px] leading-relaxed">
                Local marketing agencies are eagerly adopting generative video tools to slash creative production costs. However, heavy reliance on third-party video APIs (Replicate, Runway) leaves zero moat and vulnerable margins...
              </p>
            </div>
            <div className="text-xs text-teal mt-auto pt-2 border-t border-navy-border font-medium">
              View full report details →
            </div>
          </div>
        </div>
      </section>

      {/* Feature Section: What Clarvue Tells You */}
      <section className="max-w-6xl mx-auto w-full px-4 sm:px-6 py-20 border-t border-navy-border/50">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-offwhite mb-4">
            What Clarvue tells you
          </h2>
          <p className="text-offwhite-muted">
            Clarvue doesn&apos;t just guess. It breaks your idea down into 6 core sections to stress-test its commercial viability.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {/* Card 1: Overview */}
          <div className="group rounded-2xl border border-navy-border bg-navy-light/20 p-8 hover:bg-navy-light/40 hover:border-navy-border/80 transition-all duration-300">
            <div className="w-12 h-12 rounded-xl bg-blue-500/10 text-blue-600 flex items-center justify-center mb-6 group-hover:scale-110 transition duration-300">
              <Layers size={22} />
            </div>
            <h3 className="text-xl font-semibold text-offwhite mb-2">Idea Overview</h3>
            <p className="text-sm text-offwhite-muted leading-relaxed">
              A refined name, subtitle, and multi-paragraph objective overview of your concept, defining exactly who it&apos;s for and the core value proposition.
            </p>
          </div>

          {/* Card 2: Harsh Truth */}
          <div className="group rounded-2xl border border-navy-border bg-navy-light/20 p-8 hover:bg-navy-light/40 hover:border-navy-border/80 transition-all duration-300">
            <div className="w-12 h-12 rounded-xl bg-negative-light text-negative flex items-center justify-center mb-6 group-hover:scale-110 transition duration-300">
              <Flame size={22} />
            </div>
            <h3 className="text-xl font-semibold text-offwhite mb-2">The Harsh Truth</h3>
            <p className="text-sm text-offwhite-muted leading-relaxed">
              What could kill this startup. 4-5 brutally honest, specific failure modes covering market size, distribution locks, and execution issues.
            </p>
          </div>

          {/* Card 3: Real Opportunity */}
          <div className="group rounded-2xl border border-navy-border bg-navy-light/20 p-8 hover:bg-navy-light/40 hover:border-navy-border/80 transition-all duration-300">
            <div className="w-12 h-12 rounded-xl bg-positive-light text-green-600 flex items-center justify-center mb-6 group-hover:scale-110 transition duration-300">
              <TrendingUp size={22} />
            </div>
            <h3 className="text-xl font-semibold text-offwhite mb-2">The Real Opportunity</h3>
            <p className="text-sm text-offwhite-muted leading-relaxed">
              What could make this work. Structural advantages, market tailwinds, and underserved customer pain points that you can capitalize on.
            </p>
          </div>

          {/* Card 4: GTM Strategy */}
          <div className="group rounded-2xl border border-navy-border bg-navy-light/20 p-8 hover:bg-navy-light/40 hover:border-navy-border/80 transition-all duration-300">
            <div className="w-12 h-12 rounded-xl bg-indigo-500/10 text-indigo-600 flex items-center justify-center mb-6 group-hover:scale-110 transition duration-300">
              <Rocket size={22} />
            </div>
            <h3 className="text-xl font-semibold text-offwhite mb-2">Go-To-Market</h3>
            <p className="text-sm text-offwhite-muted leading-relaxed">
              A blueprint to secure your first 100 users, detailing the optimal distribution channel, primary messaging angle, beachhead market, and pricing.
            </p>
          </div>

          {/* Card 5: First Move */}
          <div className="group rounded-2xl border border-navy-border bg-navy-light/20 p-8 hover:bg-navy-light/40 hover:border-navy-border/80 transition-all duration-300">
            <div className="w-12 h-12 rounded-xl bg-teal/15 text-teal hover:text-teal-hover flex items-center justify-center mb-6 group-hover:scale-110 transition duration-300">
              <Play size={22} />
            </div>
            <h3 className="text-xl font-semibold text-offwhite mb-2">First Move</h3>
            <p className="text-sm text-offwhite-muted leading-relaxed">
              Your 7-day checklist. The single smallest, cheapest experiment you can run to validate demand or kill the idea before investing capital.
            </p>
          </div>

          {/* Card 6: Clarity Score */}
          <div className="group rounded-2xl border border-navy-border bg-navy-light/20 p-8 hover:bg-navy-light/40 hover:border-navy-border/80 transition-all duration-300">
            <div className="w-12 h-12 rounded-xl bg-amber-500/10 text-amber-600 flex items-center justify-center mb-6 group-hover:scale-110 transition duration-300">
              <Compass size={22} />
            </div>
            <h3 className="text-xl font-semibold text-offwhite mb-2">Clarity Score™</h3>
            <p className="text-sm text-offwhite-muted leading-relaxed">
              A comprehensive grading out of 10. A breakdown across four pillars: Market, Execution Complexity, Timing, and Product Differentiation.
            </p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="mt-auto border-t border-navy-border/40 bg-navy-dark/65 py-8 text-center text-xs text-offwhite-muted px-4">
        <p className="font-medium">Clarvue — Clarity before commitment.</p>
        <p className="mt-2 text-offwhite-muted/60">&copy; {new Date().getFullYear()} Clarvue. All rights reserved.</p>
      </footer>
    </div>
  );
}
