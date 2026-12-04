import { SpendingLeak } from "@/types/financial";
import { Flame, ArrowRight } from "lucide-react";
import Link from "next/link";

export function ActiveLeaksStrip({ leaks }: { leaks: SpendingLeak[] }) {
  if (!leaks || leaks.length === 0) return null;

  return (
    <div className="bg-white p-6 sm:p-7 rounded-3xl border border-[#F3D4D2] shadow-sm">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-2xl bg-orange-50 border border-orange-200 text-[#EA580C]">
            <Flame className="h-5 w-5" />
          </div>
          <div>
            <h3 className="text-base font-black text-slate-900 tracking-tight">
              Detected Spending Leaks
            </h3>
            <p className="text-xs text-slate-600 font-medium">
              Habits eating into your daily spending limit
            </p>
          </div>
        </div>

        <Link
          href="/insights"
          className="text-xs font-bold text-[#B91C1C] hover:text-[#991B1B] inline-flex items-center gap-1.5 self-start sm:self-center"
        >
          <span>View All Leaks</span>
          <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {leaks.map((leak) => (
          <div
            key={leak.id}
            className={`p-5 rounded-2xl border flex flex-col justify-between transition-all hover:shadow-md ${
              leak.severity === "high"
                ? "bg-rose-50/60 border-rose-200 hover:border-rose-300"
                : "bg-[#FFF5F5] border-[#F3D4D2] hover:border-[#E7B5B2]"
            }`}
          >
            <div>
              <div className="flex items-center justify-between gap-2 mb-3">
                <span
                  className={`text-[10px] font-black uppercase tracking-wider px-2.5 py-0.5 rounded-full border ${
                    leak.severity === "high"
                      ? "bg-rose-100 text-rose-700 border-rose-200"
                      : "bg-amber-50 text-amber-700 border-amber-200"
                  }`}
                >
                  {leak.severity} severity
                </span>
                <span className="text-xs font-black text-slate-900 font-mono">
                  {leak.impactDescription}
                </span>
              </div>

              <h4 className="text-sm font-bold text-slate-900 mb-1.5 leading-snug">
                {leak.title}
              </h4>
              <p className="text-xs text-slate-600 leading-relaxed mb-4">
                {leak.description}
              </p>
            </div>

            <div className="pt-3 border-t border-[#F3D4D2] space-y-2">
              <div className="text-xs text-slate-700 font-medium flex items-start gap-1.5">
                <span className="text-emerald-700 font-bold flex-shrink-0">Action:</span>
                <span>{leak.recommendation}</span>
              </div>

              <Link
                href={`/coach?q=${encodeURIComponent(`How can I fix the ${leak.title} leak?`)}`}
                className="inline-flex items-center gap-1 text-[11px] font-bold text-[#B91C1C] hover:text-[#991B1B] mt-1"
              >
                <span>Ask Coach how to fix this &rarr;</span>
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
