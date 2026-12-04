"use client";

import { useState } from "react";
import { formatINR } from "@/lib/utils";
import { BudgetMetrics, SalaryCycleDates } from "@/types/financial";
import {
  ChevronDown,
  ChevronUp,
  Info,
  ShieldCheck,
  AlertTriangle,
  Flame,
  Sliders,
  RotateCcw,
  TrendingDown
} from "lucide-react";
import Link from "next/link";

interface HeroSafeSpendCardProps {
  metrics: BudgetMetrics;
  cycle: SalaryCycleDates;
}

export function HeroSafeSpendCard({ metrics, cycle }: HeroSafeSpendCardProps) {
  const [expanded, setExpanded] = useState(false);
  const [showSimulator, setShowSimulator] = useState(false);
  const [simulatedPurchase, setSimulatedPurchase] = useState<number>(0);

  const days = Math.max(1, cycle.daysUntilPayday);
  const baseSafeSpend = metrics.safeDailySpend;

  // What-if calculation
  const simulatedRemaining = metrics.flexibleMoney - simulatedPurchase;
  const simulatedSafeDaily = simulatedRemaining > 0 ? Math.floor(simulatedRemaining / days) : 0;
  const isSimulatedDeficit = simulatedRemaining <= 0;
  const simulatedPercentOfFlexible = metrics.flexibleMoney > 0 ? Math.round((simulatedPurchase / metrics.flexibleMoney) * 100) : 100;

  const isOverBudget = metrics.flexibleMoney <= 0;
  const isWatch = metrics.budgetStatus === "watch";

  const statusBadge = isOverBudget ? (
    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-rose-50 text-rose-700 border border-rose-200">
      <AlertTriangle className="h-3.5 w-3.5 text-rose-600" />
      Budget Deficit
    </span>
  ) : isWatch ? (
    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-amber-50 text-amber-700 border border-amber-200">
      <Flame className="h-3.5 w-3.5 text-amber-600" />
      High Burn Pace
    </span>
  ) : (
    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200">
      <span className="h-2 w-2 rounded-full bg-emerald-500" />
      On Track
    </span>
  );

  return (
    <div className="relative overflow-hidden bg-white rounded-3xl border border-[#F3D4D2] shadow-xl shadow-[#B91C1C]/5 p-6 sm:p-8 transition-all hover:border-[#E7B5B2]">
      {/* Top Soft Coral Accent Strip */}
      <div
        className={`absolute top-0 left-0 right-0 h-1.5 ${
          isOverBudget
            ? "bg-rose-600"
            : isWatch
            ? "bg-amber-500"
            : "bg-gradient-to-r from-[#B91C1C] via-[#DC2626] to-[#FB923C]"
        }`}
      />

      {/* Top Banner Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#F3D4D2] pb-5 mb-6">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-[10px] font-bold uppercase tracking-wider text-[#B91C1C] bg-[#FFE9E6] px-2.5 py-0.5 rounded-md border border-[#F3D4D2]">
              Current Cycle
            </span>
            <span className="text-slate-300">•</span>
            <span className="text-xs text-slate-500 font-medium">
              Daily Limit
            </span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight mt-1.5">
            Safe to spend today
          </h2>
        </div>
        <div>{statusBadge}</div>
      </div>

      {/* Main Metric Hero Section */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 mb-6">
        <div>
          <div className="flex items-baseline gap-3">
            <span
              className={`text-5xl sm:text-6xl font-black tracking-tight tabular-nums ${
                isOverBudget
                  ? "text-rose-700"
                  : isWatch
                  ? "text-amber-700"
                  : "text-slate-900"
              }`}
            >
              {formatINR(simulatedPurchase > 0 ? simulatedSafeDaily : baseSafeSpend)}
            </span>
            <span className="text-sm sm:text-base font-bold text-slate-500">
              / day
            </span>
            {simulatedPurchase > 0 && (
              <span className="text-xs font-bold px-2 py-0.5 rounded-md bg-orange-50 text-[#C2410C] border border-orange-200 flex items-center gap-1">
                <TrendingDown className="h-3 w-3" />
                Simulated: -{formatINR(baseSafeSpend - simulatedSafeDaily)}/d
              </span>
            )}
          </div>
          <p className="text-xs sm:text-sm font-medium text-slate-600 mt-1">
            Calculated over the next <strong className="text-slate-900">{cycle.daysUntilPayday} days</strong> until payday on {cycle.nextPaydayFormatted}.
          </p>
        </div>

        {/* Action Controls */}
        <div className="flex flex-wrap items-center gap-3">
          <button
            onClick={() => setShowSimulator(!showSimulator)}
            className={`inline-flex items-center gap-1.5 text-xs font-bold px-3.5 py-2 rounded-xl transition-all border ${
              showSimulator
                ? "bg-[#B91C1C] text-white border-[#B91C1C] shadow-sm"
                : "bg-[#FFF5F5] hover:bg-[#FFE9E6] text-slate-700 border-[#F3D4D2]"
            }`}
          >
            <Sliders className={`h-3.5 w-3.5 ${showSimulator ? "text-white" : "text-[#B91C1C]"}`} />
            <span>{showSimulator ? "Close Simulator" : "What-If Simulator"}</span>
          </button>

          <button
            onClick={() => setExpanded(!expanded)}
            className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-700 hover:text-slate-900 bg-[#FFF5F5] hover:bg-[#FFE9E6] px-3.5 py-2 rounded-xl transition-colors border border-[#F3D4D2]"
          >
            <Info className="h-3.5 w-3.5 text-slate-500" />
            <span>{expanded ? "Hide Formula" : "View Formula"}</span>
            {expanded ? <ChevronUp className="h-3.5 w-3.5" /> : <ChevronDown className="h-3.5 w-3.5" />}
          </button>

          <Link
            href="/coach?q=Can%20I%20afford%20a%20%E2%82%B92,000%20purchase?"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-white bg-gradient-to-r from-[#B91C1C] to-[#EA580C] hover:from-[#991B1B] hover:to-[#C2410C] px-3.5 py-2 rounded-xl transition-all shadow-sm"
          >
            <span>Ask Coach</span>
          </Link>
        </div>
      </div>

      {/* Interactive What-If Simulator Panel */}
      {showSimulator && (
        <div className="mb-6 p-5 rounded-2xl bg-[#FFF5F5] border border-[#F3D4D2] space-y-4 animate-in fade-in-50 duration-200">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Sliders className="h-4 w-4 text-[#B91C1C]" />
              <span className="text-xs font-bold text-[#991B1B]">
                Interactive Purchase Impact Simulator
              </span>
            </div>
            {simulatedPurchase > 0 && (
              <button
                onClick={() => setSimulatedPurchase(0)}
                className="text-[11px] font-bold text-slate-500 hover:text-[#B91C1C] flex items-center gap-1"
              >
                <RotateCcw className="h-3 w-3" />
                Reset
              </button>
            )}
          </div>

          <div className="space-y-2">
            <div className="flex justify-between items-baseline text-xs">
              <span className="text-slate-600">Test a purchase amount:</span>
              <span className="text-lg font-black text-slate-900 font-mono">{formatINR(simulatedPurchase)}</span>
            </div>
            <input
              type="range"
              min={0}
              max={Math.max(5000, metrics.flexibleMoney * 1.2)}
              step={100}
              value={simulatedPurchase}
              onChange={(e) => setSimulatedPurchase(Number(e.target.value))}
              className="w-full accent-[#B91C1C] cursor-pointer h-2 bg-[#FADBD8] rounded-lg"
            />
            <div className="flex justify-between text-[10px] text-slate-500 font-mono">
              <span>₹0</span>
              <span>₹2,500</span>
              <span>₹5,000+</span>
            </div>
          </div>

          {simulatedPurchase > 0 && (
            <div className="pt-2 border-t border-[#F3D4D2] flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
              <div>
                <span className="text-slate-600">Remaining Flexible: </span>
                <span className={`font-bold font-mono ${isSimulatedDeficit ? "text-rose-700" : "text-slate-900"}`}>
                  {formatINR(simulatedRemaining)}
                </span>
                <span className="text-slate-500 ml-2">({simulatedPercentOfFlexible}% of buffer consumed)</span>
              </div>

              <div>
                {isSimulatedDeficit ? (
                  <span className="px-2.5 py-1 rounded-lg bg-rose-50 text-rose-700 font-bold border border-rose-200 text-[11px]">
                    Deficit: Will cut into savings!
                  </span>
                ) : simulatedPercentOfFlexible > 20 ? (
                  <span className="px-2.5 py-1 rounded-lg bg-amber-50 text-amber-700 font-bold border border-amber-200 text-[11px]">
                    Caution: Daily spend drops to {formatINR(simulatedSafeDaily)}/d
                  </span>
                ) : (
                  <span className="px-2.5 py-1 rounded-lg bg-emerald-50 text-emerald-700 font-bold border border-emerald-200 text-[11px]">
                    Comfortably Affordable ({formatINR(simulatedSafeDaily)}/d remains)
                  </span>
                )}
              </div>
            </div>
          )}
        </div>
      )}

      {/* Quick Summary Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-5 border-t border-[#F3D4D2] text-xs">
        <div className="bg-[#FFF5F5] p-3.5 rounded-2xl border border-[#F3D4D2]">
          <span className="text-slate-500 font-medium block text-[11px]">Flexible Pool</span>
          <span className="text-slate-900 font-black text-sm tabular-nums mt-0.5 block">{formatINR(metrics.flexibleMoney)}</span>
        </div>
        <div className="bg-[#FFF5F5] p-3.5 rounded-2xl border border-[#F3D4D2]">
          <span className="text-slate-500 font-medium block text-[11px]">Daily Burn Pace</span>
          <span className="text-[#EA580C] font-black text-sm tabular-nums mt-0.5 block">{formatINR(metrics.burnRatePerDay)}/d</span>
        </div>
        <div className="bg-[#FFF5F5] p-3.5 rounded-2xl border border-[#F3D4D2]">
          <span className="text-slate-500 font-medium block text-[11px]">Upcoming Bills</span>
          <span className="text-slate-800 font-black text-sm tabular-nums mt-0.5 block">{formatINR(metrics.upcomingEssentials)}</span>
        </div>
        <div className="bg-emerald-50 p-3.5 rounded-2xl border border-emerald-200">
          <span className="text-emerald-700 font-semibold block text-[11px]">Protected Savings</span>
          <span className="text-emerald-800 font-black text-sm tabular-nums mt-0.5 block">{formatINR(metrics.savingsGoal)}</span>
        </div>
      </div>

      {/* Expandable Transparent Calculation Drawer */}
      {expanded && (
        <div className="mt-6 bg-[#FFF5F5] rounded-2xl p-5 border border-[#F3D4D2] space-y-4 animate-in fade-in-50 duration-200">
          <div className="flex items-center justify-between text-xs font-bold text-slate-700">
            <span className="uppercase tracking-wider text-[11px] text-slate-500">
              Calculation Breakdown
            </span>
            <span className="text-emerald-700 flex items-center gap-1 font-semibold">
              <ShieldCheck className="h-3.5 w-3.5" />
              Exact Balance
            </span>
          </div>

          <div className="bg-white rounded-xl p-4 border border-[#F3D4D2] space-y-2.5 text-xs font-mono text-slate-700">
            <div className="flex justify-between py-0.5">
              <span>1. Monthly Net Salary:</span>
              <span className="font-bold text-slate-900">{formatINR(metrics.monthlySalary)}</span>
            </div>
            <div className="flex justify-between py-0.5 text-rose-700">
              <span>2. Deduct Spent So Far:</span>
              <span className="font-bold">− {formatINR(metrics.totalSpentThisCycle)}</span>
            </div>
            <div className="flex justify-between py-0.5 text-amber-700">
              <span>3. Deduct Committed Essentials:</span>
              <span className="font-bold">− {formatINR(metrics.upcomingEssentials)}</span>
            </div>
            <div className="flex justify-between py-0.5 text-emerald-700">
              <span>4. Deduct Monthly Savings Goal:</span>
              <span className="font-bold">− {formatINR(metrics.savingsGoal)}</span>
            </div>
            <div className="pt-2 border-t border-dashed border-[#F3D4D2] flex justify-between font-bold text-slate-900">
              <span>= Spendable Cash Left:</span>
              <span className="text-[#B91C1C]">{formatINR(metrics.flexibleMoney)}</span>
            </div>
            <div className="pt-1 flex justify-between font-bold text-slate-900 text-sm">
              <span>÷ Days Until Payday ({cycle.daysUntilPayday} days):</span>
              <span className="text-emerald-700">{formatINR(metrics.safeDailySpend)} / day</span>
            </div>
          </div>

          <p className="text-[11px] text-slate-500 italic">
            * Setting aside your rent, bills, and monthly savings on payday protects you from month-end cash squeezes.
          </p>
        </div>
      )}
    </div>
  );
}
