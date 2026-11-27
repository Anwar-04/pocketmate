import Link from "next/link";
import { ArrowRight, ShieldCheck, Zap, Calendar, CheckCircle2 } from "lucide-react";

export default function LandingPage() {
  return (
    <div className="flex flex-col min-h-screen bg-[var(--background)] text-slate-100 selection:bg-teal-500 selection:text-white">
      {/* Navigation Header */}
      <header className="border-b border-[#243041] bg-[var(--background)]/90 backdrop-blur-xl sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="h-9 w-9 rounded-xl bg-gradient-to-tr from-teal-600 via-teal-500 to-emerald-500 flex items-center justify-center text-white font-black text-lg shadow-[0_0_15px_rgba(13,148,136,0.3)] border border-teal-500/30">
              â‚¹
            </div>
            <div className="flex flex-col">
              <span className="font-extrabold text-white tracking-tight text-lg leading-tight flex items-center gap-1.5">
                SpendWise
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 shadow-[0_0_8px_#34d399]" />
              </span>
              <span className="text-[10px] text-slate-400 font-semibold uppercase tracking-wider">
                Salary Coach
              </span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Link
              href="/login"
              className="text-xs font-bold text-slate-400 hover:text-white px-3.5 py-2 rounded-xl hover:bg-[#1B2330] transition-colors"
            >
              Sign In
            </Link>
            <Link
              href="/login?mode=signup"
              className="inline-flex items-center justify-center gap-1.5 text-xs font-bold text-white bg-gradient-to-r from-teal-600 to-emerald-600 hover:from-teal-500 hover:to-emerald-500 px-4 py-2 rounded-xl transition-all shadow-[0_0_20px_rgba(13,148,136,0.3)] border border-teal-500/30 hover:scale-105 active:scale-95"
            >
              <span>Get Started</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <main className="flex-1">
        <section className="relative overflow-hidden py-20 md:py-28 px-4 max-w-5xl mx-auto text-center">
          {/* Ambient glow */}
          <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-96 h-96 bg-teal-500/5 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#131922] border border-[#243041] text-teal-300 text-xs font-semibold mb-6">
              <span className="h-1.5 w-1.5 rounded-full bg-teal-400" />
              <span>For Salaried Professionals in India</span>
            </div>

            <h1 className="text-4xl sm:text-5xl md:text-6xl font-black text-white tracking-tight leading-[1.12] mb-6">
              Stop wondering where your salary went. <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-400 via-cyan-400 to-emerald-400">
                Know what you can spend today.
              </span>
            </h1>

            <p className="text-base sm:text-lg text-slate-400 max-w-2xl mx-auto mb-10 leading-relaxed font-normal">
              Budget around your actual payday. SpendWise sets aside your bills and savings first,
              giving you a single daily spending limit that keeps you safe until next month.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
              <Link
                href="/login?mode=signup"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 text-sm font-bold text-white bg-gradient-to-r from-teal-600 to-emerald-600 hover:from-teal-500 hover:to-emerald-500 px-7 py-3.5 rounded-2xl shadow-lg shadow-teal-900/30 border border-teal-500/30 transition-all hover:scale-105 active:scale-95"
              >
                <span>Get started free</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/login"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 text-sm font-bold text-slate-300 bg-[#131922] hover:bg-[#1B2330] border border-[#243041] px-7 py-3.5 rounded-2xl transition-all shadow-sm hover:border-slate-500"
              >
                <span>Sign In to Your Account</span>
              </Link>
            </div>

            {/* Interactive Safe-to-Spend Concept Card */}
            <div className="max-w-2xl mx-auto bg-[#131922] backdrop-blur-xl rounded-3xl border border-[#243041] shadow-2xl p-6 sm:p-8 text-left transition-all hover:border-slate-600">
              <div className="flex items-center justify-between border-b border-[#243041] pb-4 mb-6">
                <div>
                  <p className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">
                    Today&apos;s Budget
                  </p>
                  <h3 className="text-xl font-bold text-white tracking-tight mt-0.5">
                    Safe to spend today
                  </h3>
                </div>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-950/80 text-emerald-300 border border-emerald-800">
                  <span className="h-2 w-2 rounded-full bg-emerald-400" />
                  On Track
                </span>
              </div>

              <div className="flex items-baseline gap-3 mb-4">
                <span className="text-5xl sm:text-6xl font-black text-white tracking-tight tabular-nums">
                  â‚¹708
                </span>
                <span className="text-sm font-semibold text-slate-400">
                  / day (12 days until payday)
                </span>
              </div>

              <p className="text-xs sm:text-sm text-slate-400 mb-6 leading-relaxed font-normal">
                After accounting for your upcoming rent, bills, and protected â‚¹15,000 monthly savings.
              </p>

              {/* Formula Breakdown Drawer */}
              <div className="bg-[var(--background)] rounded-2xl p-5 border border-[#243041] space-y-3">
                <div className="flex items-center justify-between text-xs font-bold text-slate-300">
                  <span className="uppercase tracking-wider text-[10px] text-slate-500">How It&apos;s Calculated</span>
                  <span className="text-emerald-400 font-semibold flex items-center gap-1">
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    Exact Balance
                  </span>
                </div>

                <div className="space-y-1.5 text-xs text-slate-300 font-mono bg-[#131922] p-3.5 rounded-xl border border-[#243041]">
                  <div className="flex justify-between">
                    <span>Monthly Salary:</span>
                    <span className="font-bold text-white">â‚¹75,000</span>
                  </div>
                  <div className="flex justify-between text-rose-400">
                    <span>âˆ’ Spent this cycle:</span>
                    <span className="font-bold">âˆ’ â‚¹38,500</span>
                  </div>
                  <div className="flex justify-between text-amber-400">
                    <span>âˆ’ Fixed essentials (Rent, EMIs, Bills):</span>
                    <span className="font-bold">âˆ’ â‚¹13,000</span>
                  </div>
                  <div className="flex justify-between text-emerald-400">
                    <span>âˆ’ Monthly savings goal:</span>
                    <span className="font-bold">âˆ’ â‚¹15,000</span>
                  </div>
                  <div className="border-t border-dashed border-[#243041] pt-1.5 flex justify-between font-bold text-white">
                    <span>= Spendable Cash Left:</span>
                    <span className="text-teal-400">â‚¹8,500</span>
                  </div>
                </div>

                <div className="flex items-center justify-between text-xs bg-teal-950/60 text-teal-200 p-3 rounded-xl border border-teal-800/40 font-bold">
                  <span>â‚¹8,500 Ã· 12 Days Remaining</span>
                  <span className="text-emerald-400 text-sm">â‚¹708 / day</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Feature Highlights Grid */}
        <section className="py-20 bg-[var(--background)] border-t border-[#243041]">
          <div className="max-w-6xl mx-auto px-4">
            <div className="text-center max-w-2xl mx-auto mb-14">
              <h2 className="text-3xl font-black text-white mb-3 tracking-tight">
                Built Around Your Paycheck
              </h2>
              <p className="text-slate-400 text-sm sm:text-base">
                Most budgeting apps assume you live on calendar months. SpendWise starts and ends with your salary date.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="p-7 rounded-3xl bg-[#131922] border border-[#243041] hover:border-slate-600 transition-colors">
                <div className="h-12 w-12 rounded-2xl bg-teal-950 text-teal-400 flex items-center justify-center mb-5 border border-teal-800/60 shadow-sm">
                  <Calendar className="h-6 w-6" />
                </div>
                <h3 className="font-black text-white text-lg mb-2">Payday-Aligned Cycles</h3>
                <p className="text-slate-400 text-xs sm:text-sm leading-relaxed">
                  Your cycle starts when you get paidâ€”whether that&apos;s the 1st, 28th, or 30th.
                </p>
              </div>

              <div className="p-7 rounded-3xl bg-[#131922] border border-[#243041] hover:border-slate-600 transition-colors">
                <div className="h-12 w-12 rounded-2xl bg-emerald-950 text-emerald-400 flex items-center justify-center mb-5 border border-emerald-800/60 shadow-sm">
                  <ShieldCheck className="h-6 w-6" />
                </div>
                <h3 className="font-black text-white text-lg mb-2">Savings Protected Upfront</h3>
                <p className="text-slate-400 text-xs sm:text-sm leading-relaxed">
                  Your savings goal is locked away on day 1 so you don&apos;t accidentally spend it before the month ends.
                </p>
              </div>

              <div className="p-7 rounded-3xl bg-[#131922] border border-[#243041] hover:border-slate-600 transition-colors">
                <div className="h-12 w-12 rounded-2xl bg-amber-950 text-amber-400 flex items-center justify-center mb-5 border border-amber-800/60 shadow-sm">
                  <Zap className="h-6 w-6" />
                </div>
                <h3 className="font-black text-white text-lg mb-2">Instant Spending Advice</h3>
                <p className="text-slate-400 text-xs sm:text-sm leading-relaxed">
                  Wondering if you can afford that â‚¹2,500 purchase? Ask the coach and see the impact on your daily budget.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-[#243041] bg-[var(--background)] py-8 px-4 text-center text-xs text-slate-500">
        <p>Â© 2026 SpendWise. Salary-to-Salary Financial Coaching for Working Professionals in India.</p>
      </footer>
    </div>
  );
}

