"use client";

import { useEffect, useState } from "react";
import { Navbar } from "@/components/layout/Navbar";
import { HeroSafeSpendCard } from "@/components/dashboard/HeroSafeSpendCard";
import { StatCards } from "@/components/dashboard/StatCards";
import { PaceVisualizer } from "@/components/dashboard/PaceVisualizer";
import { CategoryDonutChart } from "@/components/dashboard/CategoryDonutChart";
import { ActiveLeaksStrip } from "@/components/dashboard/ActiveLeaksStrip";
import { QuickCoachWidget } from "@/components/dashboard/QuickCoachWidget";
import { SmsImportModal } from "@/components/transactions/SmsImportModal";
import { CycleReportModal } from "@/components/reports/CycleReportModal";
import { DashboardData } from "@/types/financial";
import { Calendar, Clock, Loader2, AlertCircle, RefreshCw, Zap, FileText, LogIn } from "lucide-react";

export default function DashboardPage() {
  const [data, setData] = useState<DashboardData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isSmsOpen, setIsSmsOpen] = useState(false);
  const [isReportOpen, setIsReportOpen] = useState(false);

  const fetchDashboardData = async (silent = false) => {
    if (!silent) setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/dashboard");
      if (res.status === 401) {
        setError("Your session has expired. Please sign in again.");
        setLoading(false);
        return;
      }
      const json = await res.json();
      if (!json.success) {
        throw new Error(json.error || "Failed to load dashboard metrics");
      }
      if (json.needsOnboarding) {
        window.location.href = "/onboarding";
        return;
      }
      setData(json.data);
      try {
        sessionStorage.setItem("spendwise_dashboard_cache", JSON.stringify(json.data));
      } catch {
        // session storage quota safety
      }
    } catch (err: unknown) {
      if (!silent) {
        setError(err instanceof Error ? err.message : "Network error");
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    try {
      const cached = sessionStorage.getItem("spendwise_dashboard_cache");
      if (cached) {
        setData(JSON.parse(cached));
        setLoading(false);
        fetchDashboardData(true); // background revalidate
        return;
      }
    } catch {
      // ignore parse errors
    }
    fetchDashboardData(false);
  }, []);

  return (
    <div className="min-h-screen bg-[#FFF5F5] flex flex-col text-slate-900">
      <Navbar userName={data?.profile.name} />

      <main className="flex-1 max-w-6xl w-full mx-auto px-4 py-8 space-y-6 pb-24 md:pb-12">
        {/* Loading State */}
        {loading && (
          <div className="h-96 flex flex-col items-center justify-center gap-3">
            <Loader2 className="h-8 w-8 animate-spin text-[#B91C1C]" />
            <p className="text-sm font-medium text-slate-600">
              Loading your dashboard...
            </p>
          </div>
        )}

        {/* Error State */}
        {error && !loading && (
          <div className="p-8 bg-rose-50 border border-rose-200 rounded-3xl text-center space-y-4 max-w-md mx-auto my-12 shadow-sm">
            <AlertCircle className="h-10 w-10 text-rose-600 mx-auto" />
            <h3 className="text-base font-bold text-rose-900">
              {error.includes("session") ? "Session Expired" : "Unable to load dashboard"}
            </h3>
            <p className="text-xs text-rose-700 max-w-sm mx-auto leading-relaxed">{error}</p>
            {error.includes("session") ? (
              <a
                href="/login"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#B91C1C] hover:bg-[#991B1B] text-white text-xs font-bold transition-all shadow-sm"
              >
                <LogIn className="h-4 w-4" />
                <span>Sign In to SpendWise</span>
              </a>
            ) : (
              <button
                onClick={() => fetchDashboardData(false)}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#B91C1C] text-white text-xs font-semibold hover:bg-[#991B1B] transition-colors"
              >
                <RefreshCw className="h-3.5 w-3.5" />
                <span>Retry</span>
              </button>
            )}
          </div>
        )}

        {/* Main Content */}
        {data && !loading && (
          <>
            {/* Top Cycle Banner */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[#F3D4D2]">
              <div>
                <h1 className="text-2xl font-black text-slate-900 tracking-tight flex items-center gap-2">
                  Hello, {data.profile.name.split(" ")[0]} 👋
                </h1>
                <div className="flex items-center gap-3 text-xs text-slate-600 font-medium mt-1">
                  <span className="flex items-center gap-1">
                    <Calendar className="h-3.5 w-3.5 text-[#B91C1C]" />
                    Cycle: {data.cycle.cycleStartFormatted} – {data.cycle.nextPaydayFormatted}
                  </span>
                  <span className="text-slate-400">•</span>
                  <span>Payday: {data.cycle.nextPaydayFormatted}</span>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2.5 self-start sm:self-center">
                <button
                  onClick={() => setIsReportOpen(true)}
                  className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white hover:bg-[#FFF0EE] border border-[#F3D4D2] text-slate-700 text-xs font-bold shadow-sm transition-all cursor-pointer"
                >
                  <FileText className="h-3.5 w-3.5 text-[#B91C1C]" />
                  <span>Cycle Statement</span>
                </button>

                <button
                  onClick={() => setIsSmsOpen(true)}
                  className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-orange-50 hover:bg-orange-100 border border-orange-200 text-[#C2410C] text-xs font-bold shadow-sm transition-all cursor-pointer"
                >
                  <Zap className="h-3.5 w-3.5 text-[#EA580C]" />
                  <span>⚡ Quick Log / SMS</span>
                </button>

                <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[#FFE9E6] border border-[#F3D4D2] text-[#991B1B] text-xs font-bold shadow-sm">
                  <Clock className="h-3.5 w-3.5 text-[#B91C1C]" />
                  <span>{data.cycle.daysUntilPayday} days remaining</span>
                </div>
              </div>
            </div>

            {/* 1. Hero Card: Safe to Spend Today (With Interactive What-If Simulator) */}
            <HeroSafeSpendCard metrics={data.metrics} cycle={data.cycle} />

            {/* 2. 6 Financial Summary Cards */}
            <StatCards metrics={data.metrics} />

            {/* 3. Pace Visualizer + Category Donut Chart */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <PaceVisualizer metrics={data.metrics} cycle={data.cycle} />
              <CategoryDonutChart data={data.categoryBreakdown} />
            </div>

            {/* 4. Active Spending Leaks Strip */}
            <ActiveLeaksStrip leaks={data.activeLeaks} />

            {/* 5. AI Coach Quick Widget */}
            <QuickCoachWidget />

            {/* Quick Log / SMS Import Modal */}
            <SmsImportModal
              isOpen={isSmsOpen}
              onClose={() => setIsSmsOpen(false)}
              onSuccess={() => {
                setIsSmsOpen(false);
                fetchDashboardData();
              }}
            />

            {/* End-of-Cycle Audit Report Modal */}
            <CycleReportModal
              isOpen={isReportOpen}
              onClose={() => setIsReportOpen(false)}
              data={data}
            />
          </>
        )}
      </main>
    </div>
  );
}
