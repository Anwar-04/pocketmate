import { BudgetMetrics, SalaryCycleDates } from "@/types/financial";
import { Clock, TrendingUp, AlertTriangle, CheckCircle2 } from "lucide-react";

interface PaceVisualizerProps {
  metrics: BudgetMetrics;
  cycle: SalaryCycleDates;
}

export function PaceVisualizer({ metrics, cycle }: PaceVisualizerProps) {
  const timeProgress = Math.min(
    100,
    Math.round((cycle.daysElapsed / cycle.totalDaysInCycle) * 100)
  );

  const isOverBudget = metrics.flexibleMoney <= 0;
  const isPaceHigh = metrics.paceRatio > 1.15;
  const budgetConsumedPercent = Math.min(100, Math.max(0, 100 - metrics.flexiblePercentRemaining));

  return (
    <div className="bg-white p-6 rounded-3xl border border-[#F3D4D2] shadow-sm flex flex-col justify-between">
      <div>
        <div className="flex items-center justify-between mb-5">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-[#FFE9E6] text-[#B91C1C] border border-[#F3D4D2]">
              <Clock className="h-4 w-4" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-slate-900">
                Cycle Progression vs Spending Pace
              </h3>
              <p className="text-[11px] text-slate-500 font-medium">
                Calendar time vs flexible money burn
              </p>
            </div>
          </div>
          <span className="text-xs font-bold text-slate-700 bg-[#FFF5F5] border border-[#F3D4D2] px-2.5 py-1 rounded-lg font-mono">
            Day {cycle.daysElapsed} / {cycle.totalDaysInCycle}
          </span>
        </div>

        {/* Progress Bars */}
        <div className="space-y-4">
          <div>
            <div className="flex justify-between text-xs font-semibold text-slate-600 mb-1.5">
              <span>Calendar Days Elapsed</span>
              <span className="font-mono text-slate-900">{cycle.daysElapsed} days ({timeProgress}%)</span>
            </div>
            <div className="w-full h-3 bg-[#FFF5F5] rounded-full overflow-hidden p-0.5 border border-[#F3D4D2]">
              <div
                className="h-full bg-gradient-to-r from-[#B91C1C] to-[#FB923C] rounded-full transition-all duration-700 ease-out"
                style={{ width: `${timeProgress}%` }}
              />
            </div>
          </div>

          <div>
            <div className="flex justify-between text-xs font-semibold text-slate-600 mb-1.5">
              <span>Flexible Budget Consumed</span>
              <span className={`font-mono font-bold ${isOverBudget ? "text-rose-700" : isPaceHigh ? "text-amber-700" : "text-emerald-700"}`}>
                {budgetConsumedPercent}%
              </span>
            </div>
            <div className="w-full h-3 bg-[#FFF5F5] rounded-full overflow-hidden p-0.5 border border-[#F3D4D2]">
              <div
                className={`h-full rounded-full transition-all duration-700 ease-out ${
                  isOverBudget
                    ? "bg-rose-600"
                    : isPaceHigh
                    ? "bg-gradient-to-r from-amber-400 to-amber-500"
                    : "bg-gradient-to-r from-emerald-500 to-emerald-600"
                }`}
                style={{ width: `${budgetConsumedPercent}%` }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Narrative Alert */}
      <div className="mt-5 pt-4 border-t border-[#F3D4D2] flex items-start gap-2.5 text-xs">
        {isOverBudget ? (
          <>
            <div className="p-1 rounded-md bg-rose-50 text-rose-600 flex-shrink-0 mt-0.5 border border-rose-200">
              <AlertTriangle className="h-3.5 w-3.5" />
            </div>
            <p className="text-rose-700 font-medium leading-relaxed">
              Flexible pool exhausted. Daily spend is locked to ₹0 to protect your committed bills and ₹{metrics.savingsGoal.toLocaleString("en-IN")} savings goal.
            </p>
          </>
        ) : isPaceHigh ? (
          <>
            <div className="p-1 rounded-md bg-amber-50 text-amber-600 flex-shrink-0 mt-0.5 border border-amber-200">
              <TrendingUp className="h-3.5 w-3.5" />
            </div>
            <p className="text-slate-700 leading-relaxed">
              Burn pace is{" "}
              <strong className="text-amber-700">
                {Math.round((metrics.paceRatio - 1) * 100)}% faster
              </strong>{" "}
              than calendar days. Adhere to your ₹{metrics.safeDailySpend}/day target to prevent an end-of-cycle squeeze.
            </p>
          </>
        ) : (
          <>
            <div className="p-1 rounded-md bg-emerald-50 text-emerald-600 flex-shrink-0 mt-0.5 border border-emerald-200">
              <CheckCircle2 className="h-3.5 w-3.5" />
            </div>
            <p className="text-slate-700 leading-relaxed">
              Spending velocity is aligned with your salary timeline. You have{" "}
              <strong className="text-emerald-700">
                {cycle.daysUntilPayday} days
              </strong>{" "}
              remaining with a healthy ₹{metrics.safeDailySpend}/day allowance.
            </p>
          </>
        )}
      </div>
    </div>
  );
}
