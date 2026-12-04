import Link from "next/link";
import { ArrowRight, ShieldCheck, Zap, Calendar, CheckCircle2 } from "lucide-react";

export default function LandingPage() {
  return (
    <div className="flex flex-col min-h-screen bg-[#FFF5F5] text-slate-900 selection:bg-[#B91C1C] selection:text-white">
      {/* Navigation Header */}
      <header className="border-b border-[#F3D4D2] bg-[#FFF5F5]/90 backdrop-blur-xl sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="h-9 w-9 rounded-xl bg-gradient-to-tr from-[#B91C1C] via-[#DC2626] to-[#FB923C] flex items-center justify-center text-white font-black text-lg shadow-sm border border-[#B91C1C]/20">
              ₹
            </div>
            <div className="flex flex-col">
              <span className="font-extrabold text-slate-900 tracking-tight text-lg leading-tight flex items-center gap-1.5">
                SpendWise
                <span className="h-1.5 w-1.5 rounded-full bg-[#FB923C]" />
              </span>
              <span className="text-[10px] text-slate-500 font-semibold uppercase tracking-wider">
                Salary Coach
              </span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Link
              href="/login"
              className="text-xs font-bold text-slate-600 hover:text-[#B91C1C] px-3.5 py-2 rounded-xl hover:bg-[#FFE9E6] transition-colors"
            >
              Sign In
            </Link>
            <Link
              href="/login?mode=signup"
              className="inline-flex items-center justify-center gap-1.5 text-xs font-bold text-white bg-gradient-to-r from-[#B91C1C] to-[#EA580C] hover:from-[#991B1B] hover:to-[#C2410C] px-4 py-2 rounded-xl transition-all shadow-sm hover:scale-105 active:scale-95"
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
          <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-96 h-96 bg-[#FB923C]/15 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-[#F3D4D2] text-[#B91C1C] text-xs font-semibold mb-6 shadow-sm">
              <span className="h-1.5 w-1.5 rounded-full bg-[#B91C1C]" />
              <span>For Salaried Professionals in India</span>
            </div>

            <h1 className="text-4xl sm:text-5xl md:text-6xl font-black text-slate-900 tracking-tight leading-[1.12] mb-6">
              Stop wondering where your salary went. <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#B91C1C] via-[#DC2626] to-[#FB923C]">
                Know what you can spend today.
              </span>
            </h1>

            <p className="text-base sm:text-lg text-slate-600 max-w-2xl mx-auto mb-10 leading-relaxed font-normal">
              Budget around your actual payday. SpendWise sets aside your bills and savings first,
              giving you a single daily spending limit that keeps you safe until next month.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
              <Link
                href="/login?mode=signup"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 text-sm font-bold text-white bg-gradient-to-r from-[#B91C1C] to-[#EA580C] hover:from-[#991B1B] hover:to-[#C2410C] px-7 py-3.5 rounded-2xl shadow-lg shadow-[#B91C1C]/20 transition-all hover:scale-105 active:scale-95"
              >
                <span>Get started free</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/login"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 text-sm font-bold text-slate-700 bg-white hover:bg-[#FFF0EE] border border-[#F3D4D2] px-7 py-3.5 rounded-2xl transition-all shadow-sm hover:border-[#B91C1C]/40"
              >
                <span>Sign In to Your Account</span>
              </Link>
            </div>

            {/* Interactive Safe-to-Spend Concept Card */}
            <div className="max-w-2xl mx-auto bg-white rounded-3xl border border-[#F3D4D2] shadow-xl shadow-[#B91C1C]/5 p-6 sm:p-8 text-left transition-all hover:border-[#E7B5B2]">
              <div className="flex items-center justify-between border-b border-[#F3D4D2] pb-4 mb-6">
                <div>
                  <p className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">
                    Today&apos;s Budget
                  </p>
                  <h3 className="text-xl font-bold text-slate-900 tracking-tight mt-0.5">
                    Safe to spend today
                  </h3>
                </div>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200">
                  <span className="h-2 w-2 rounded-full bg-emerald-500" />
                  On Track
                </span>
              </div>

              <div className="flex items-baseline gap-3 mb-4">
                <span className="text-5xl sm:text-6xl font-black text-slate-900 tracking-tight tabular-nums">
                  ₹708
                </span>
                <span className="text-sm font-semibold text-slate-500">
                  / day (12 days until payday)
                </span>
              </div>

              <p className="text-xs sm:text-sm text-slate-600 mb-6 leading-relaxed font-normal">
                After accounting for your upcoming rent, bills, and protected ₹15,000 monthly savings.
              </p>

              {/* Formula Breakdown Drawer */}
              <div className="bg-[#FFF5F5] rounded-2xl p-5 border border-[#F3D4D2] space-y-3">
                <div className="flex items-center justify-between text-xs font-bold text-slate-700">
                  <span className="uppercase tracking-wider text-[10px] text-slate-500">How It&apos;s Calculated</span>
                  <span className="text-emerald-700 font-semibold flex items-center gap-1">
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    Exact Balance
                  </span>
                </div>

                <div className="space-y-1.5 text-xs text-slate-700 font-mono bg-white p-3.5 rounded-xl border border-[#F3D4D2]">
                  <div className="flex justify-between">
                    <span>Monthly Salary:</span>
                    <span className="font-bold text-slate-900">₹75,000</span>
                  </div>
                  <div className="flex justify-between text-rose-700">
                    <span>− Spent this cycle:</span>
                    <span className="font-bold">− ₹38,500</span>
                  </div>
                  <div className="flex justify-between text-amber-700">
                    <span>− Fixed essentials (Rent, EMIs, Bills):</span>
                    <span className="font-bold">− ₹13,000</span>
                  </div>
                  <div className="flex justify-between text-emerald-700">
                    <span>− Monthly savings goal:</span>
                    <span className="font-bold">− ₹15,000</span>
                  </div>
                  <div className="border-t border-dashed border-[#F3D4D2] pt-1.5 flex justify-between font-bold text-slate-900">
                    <span>= Spendable Cash Left:</span>
                    <span className="text-[#B91C1C]">₹8,500</span>
                  </div>
                </div>

                <div className="flex items-center justify-between text-xs bg-[#FFE9E6] text-[#991B1B] p-3 rounded-xl border border-[#F3D4D2] font-bold">
                  <span>₹8,500 ÷ 12 Days Remaining</span>
                  <span className="text-emerald-700 text-sm">₹708 / day</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Feature Highlights Grid */}
        <section className="py-20 bg-[#FFF0EE]/70 border-t border-[#F3D4D2]">
          <div className="max-w-6xl mx-auto px-4">
            <div className="text-center max-w-2xl mx-auto mb-14">
              <h2 className="text-3xl font-black text-slate-900 mb-3 tracking-tight">
                Built Around Your Paycheck
              </h2>
              <p className="text-slate-600 text-sm sm:text-base">
                Most budgeting apps assume you live on calendar months. SpendWise starts and ends with your salary date.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="p-7 rounded-3xl bg-white border border-[#F3D4D2] hover:border-[#B91C1C]/40 transition-colors shadow-sm">
                <div className="h-12 w-12 rounded-2xl bg-[#FFE9E6] text-[#B91C1C] flex items-center justify-center mb-5 border border-[#F3D4D2]">
                  <Calendar className="h-6 w-6" />
                </div>
                <h3 className="font-black text-slate-900 text-lg mb-2">Payday-Aligned Cycles</h3>
                <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
                  Your cycle starts when you get paid—whether that&apos;s the 1st, 28th, or 30th.
                </p>
              </div>

              <div className="p-7 rounded-3xl bg-white border border-[#F3D4D2] hover:border-[#B91C1C]/40 transition-colors shadow-sm">
                <div className="h-12 w-12 rounded-2xl bg-emerald-50 text-emerald-700 flex items-center justify-center mb-5 border border-emerald-200">
                  <ShieldCheck className="h-6 w-6" />
                </div>
                <h3 className="font-black text-slate-900 text-lg mb-2">Savings Protected Upfront</h3>
                <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
                  Your savings goal is locked away on day 1 so you don&apos;t accidentally spend it before the month ends.
                </p>
              </div>

              <div className="p-7 rounded-3xl bg-white border border-[#F3D4D2] hover:border-[#B91C1C]/40 transition-colors shadow-sm">
                <div className="h-12 w-12 rounded-2xl bg-orange-50 text-[#EA580C] flex items-center justify-center mb-5 border border-orange-200">
                  <Zap className="h-6 w-6" />
                </div>
                <h3 className="font-black text-slate-900 text-lg mb-2">Instant Spending Advice</h3>
                <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
                  Wondering if you can afford that ₹2,500 purchase? Ask the coach and see the impact on your daily budget.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-[#F3D4D2] bg-[#FFF5F5] py-8 px-4 text-center text-xs text-slate-500">
        <p>© 2026 SpendWise. Salary-to-Salary Financial Coaching for Working Professionals in India.</p>
      </footer>
    </div>
  );
}
