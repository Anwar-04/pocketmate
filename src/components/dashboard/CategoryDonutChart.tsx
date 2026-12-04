"use client";

import { CategorySpendSummary } from "@/types/financial";
import { formatINR } from "@/lib/utils";
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from "recharts";

const CATEGORY_COLORS: Record<string, string> = {
  Rent: "#B91C1C",           // Crimson Coral
  Housing: "#B91C1C",        // Alias
  Food: "#EA580C",           // Warm Coral Orange
  Groceries: "#059669",      // Emerald
  Transport: "#0284C7",      // Ocean Blue
  Transportation: "#0284C7", // Alias
  Bills: "#D97706",          // Amber
  Utilities: "#D97706",      // Alias
  Shopping: "#64748B",       // Slate
  Entertainment: "#E11D48",  // Rose
  Subscriptions: "#DB2777",  // Pink
  Healthcare: "#0D9488",     // Teal
  Health: "#0D9488",         // Alias
  Education: "#2563EB",      // Blue
  Travel: "#FB923C",         // Soft Coral Orange
  PersonalCare: "#EC4899",   // Warm Pink
  Investment: "#10B981",     // Mint
  Other: "#94A3B8",          // Clean Slate
};

interface TooltipPayloadItem {
  name: string;
  value: number;
  payload: {
    name: string;
    value: number;
    percentage: number;
    color: string;
  };
}

interface CustomTooltipProps {
  active?: boolean;
  payload?: TooltipPayloadItem[];
}

function CustomDonutTooltip({ active, payload }: CustomTooltipProps) {
  if (active && payload && payload.length) {
    const item = payload[0];
    const categoryName = item.payload.name || item.name;
    const amount = item.value;
    const percentage = item.payload.percentage;
    const color = item.payload.color || "#B91C1C";

    return (
      <div className="bg-white border border-[#F3D4D2] px-4 py-2.5 rounded-xl shadow-lg">
        <div className="flex items-center gap-2 mb-1">
          <span
            className="w-2.5 h-2.5 rounded-full flex-shrink-0"
            style={{ backgroundColor: color }}
          />
          <span className="text-xs font-semibold text-slate-700">
            {categoryName}
          </span>
        </div>
        <div className="flex items-baseline gap-2">
          <span className="text-sm font-black text-slate-900 font-mono">
            {formatINR(amount)}
          </span>
          {percentage !== undefined && (
            <span className="text-xs font-bold text-slate-500 font-mono">
              ({percentage}%)
            </span>
          )}
        </div>
      </div>
    );
  }
  return null;
}

export function CategoryDonutChart({ data }: { data: CategorySpendSummary[] }) {
  if (!data || data.length === 0) {
    return (
      <div className="bg-white p-6 rounded-3xl border border-[#F3D4D2] shadow-sm flex items-center justify-center h-72 text-xs text-slate-500">
        No expenses recorded in this cycle yet.
      </div>
    );
  }

  const chartData = data.map((item) => ({
    name: item.category,
    value: item.amount,
    percentage: item.percentage,
    color: CATEGORY_COLORS[item.category] || "#94a3b8",
  }));

  return (
    <div className="bg-white p-6 rounded-3xl border border-[#F3D4D2] shadow-sm flex flex-col justify-between">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="text-sm font-bold text-slate-900">
            Category Spending Breakdown
          </h3>
          <p className="text-[11px] text-slate-500 font-medium">
            Top expenditure drivers in active cycle
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-12 gap-6 items-center">
        {/* Donut Chart */}
        <div className="sm:col-span-5 h-52 flex items-center justify-center">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={chartData}
                innerRadius={55}
                outerRadius={75}
                paddingAngle={4}
                dataKey="value"
                stroke="#FFFFFF"
                strokeWidth={2}
              >
                {chartData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip content={<CustomDonutTooltip />} />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* Category List */}
        <div className="sm:col-span-7 space-y-2.5">
          {data.slice(0, 5).map((item) => {
            const color = CATEGORY_COLORS[item.category] || "#94a3b8";
            return (
              <div
                key={item.category}
                className="flex items-center justify-between text-xs p-1.5 rounded-xl hover:bg-[#FFF5F5] transition-colors"
              >
                <div className="flex items-center gap-2">
                  <span
                    className="h-2.5 w-2.5 rounded-full flex-shrink-0"
                    style={{ backgroundColor: color }}
                  />
                  <span className="font-semibold text-slate-700">{item.category}</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="font-bold text-slate-900 font-mono">{formatINR(item.amount)}</span>
                  <span className="text-slate-500 font-bold font-mono text-xs w-10 text-right">
                    {item.percentage}%
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
