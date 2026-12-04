import { formatINR } from "@/lib/utils";
import { BudgetMetrics } from "@/types/financial";
import {
  Wallet,
  Receipt,
  CalendarCheck,
  PiggyBank,
  Banknote,
  Flame,
} from "lucide-react";

interface StatCardsProps {
  metrics: BudgetMetrics;
}

export function StatCards({ metrics }: StatCardsProps) {
  const cards = [
    {
      title: "Monthly Salary",
      amount: formatINR(metrics.monthlySalary),
      subtext: "Net Take-Home Pay",
      icon: Wallet,
      color: "text-[#B91C1C]",
      bg: "bg-[#FFE9E6] border-[#F3D4D2]",
      borderGlow: "group-hover:border-[#B91C1C]/40",
    },
    {
      title: "Spent This Cycle",
      amount: formatINR(metrics.totalSpentThisCycle),
      subtext: `${metrics.spentPercent}% of salary utilized`,
      icon: Receipt,
      color: "text-rose-700",
      bg: "bg-rose-50 border-rose-200",
      borderGlow: "group-hover:border-rose-300",
    },
    {
      title: "Upcoming Essentials",
      amount: formatINR(metrics.upcomingEssentials),
      subtext: "Rent, EMIs, Bills",
      icon: CalendarCheck,
      color: "text-amber-700",
      bg: "bg-amber-50 border-amber-200",
      borderGlow: "group-hover:border-amber-300",
    },
    {
      title: "Savings Goal",
      amount: formatINR(metrics.savingsGoal),
      subtext: "Protected upfront",
      icon: PiggyBank,
      color: "text-emerald-700",
      bg: "bg-emerald-50 border-emerald-200",
      borderGlow: "group-hover:border-emerald-300",
    },
    {
      title: "Flexible Buffer",
      amount: formatINR(metrics.flexibleMoney),
      subtext: "Spendable cash left",
      icon: Banknote,
      color: metrics.flexibleMoney >= 0 ? "text-[#B91C1C]" : "text-rose-700",
      bg: metrics.flexibleMoney >= 0 ? "bg-[#FFE9E6] border-[#F3D4D2]" : "bg-rose-50 border-rose-200",
      borderGlow: "group-hover:border-[#B91C1C]/40",
    },
    {
      title: "Daily Burn Rate",
      amount: `${formatINR(metrics.burnRatePerDay)}/d`,
      subtext: "Current daily average",
      icon: Flame,
      color: "text-[#EA580C]",
      bg: "bg-orange-50 border-orange-200",
      borderGlow: "group-hover:border-orange-300",
    },
  ];

  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4">
      {cards.map((c, i) => {
        const Icon = c.icon;
        return (
          <div
            key={i}
            className={`group bg-white p-4 sm:p-4.5 rounded-2xl border border-[#F3D4D2] shadow-sm flex flex-col justify-between hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 ${c.borderGlow}`}
          >
            <div className="flex items-center justify-between mb-3">
              <span className="text-[10px] sm:text-[11px] font-bold text-slate-500 uppercase tracking-wider truncate">
                {c.title}
              </span>
              <div className={`p-1.5 rounded-xl border ${c.bg} ${c.color} shadow-sm group-hover:scale-110 transition-transform`}>
                <Icon className="h-3.5 w-3.5" />
              </div>
            </div>

            <div>
              <span className="text-base sm:text-lg font-black text-slate-900 tracking-tight block tabular-nums">
                {c.amount}
              </span>
              <span className="text-[10px] text-slate-500 font-medium truncate block mt-0.5">
                {c.subtext}
              </span>
            </div>
          </div>
        );
      })}
    </div>
  );
}
