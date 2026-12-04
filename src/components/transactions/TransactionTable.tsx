"use client";

import { useState } from "react";
import { TransactionItem, ALL_CATEGORIES } from "@/types/transaction";
import { formatINR } from "@/lib/utils";
import { Search, Trash2, Edit2, Tag } from "lucide-react";

interface TransactionTableProps {
  transactions: TransactionItem[];
  loading: boolean;
  onEdit: (tx: TransactionItem) => void;
  onDelete: (id: string) => void;
  onSearchChange: (search: string) => void;
  onCategoryChange: (category: string) => void;
  selectedCategory: string;
}

const CATEGORY_STYLES: Record<string, string> = {
  Food: "bg-orange-50 text-[#C2410C] border-orange-200",
  Rent: "bg-[#FFE9E6] text-[#B91C1C] border-[#F3D4D2]",
  Housing: "bg-[#FFE9E6] text-[#B91C1C] border-[#F3D4D2]",
  Bills: "bg-amber-50 text-amber-700 border-amber-200",
  Utilities: "bg-amber-50 text-amber-700 border-amber-200",
  Transport: "bg-sky-50 text-sky-700 border-sky-200",
  Transportation: "bg-sky-50 text-sky-700 border-sky-200",
  Groceries: "bg-emerald-50 text-emerald-700 border-emerald-200",
  Shopping: "bg-slate-100 text-slate-700 border-slate-200",
  Entertainment: "bg-rose-50 text-rose-700 border-rose-200",
  Subscriptions: "bg-pink-50 text-pink-700 border-pink-200",
  Healthcare: "bg-teal-50 text-teal-700 border-teal-200",
  Health: "bg-teal-50 text-teal-700 border-teal-200",
  Education: "bg-blue-50 text-blue-700 border-blue-200",
  Travel: "bg-orange-50 text-orange-700 border-orange-200",
  Other: "bg-slate-100 text-slate-600 border-slate-200",
};

export function TransactionTable({
  transactions,
  loading,
  onEdit,
  onDelete,
  onSearchChange,
  onCategoryChange,
  selectedCategory,
}: TransactionTableProps) {
  const [deletingId, setDeletingId] = useState<string | null>(null);

  const confirmDelete = async (id: string) => {
    if (confirm("Are you sure you want to delete this expense? Your safe daily spend will recalculate immediately.")) {
      setDeletingId(id);
      await onDelete(id);
      setDeletingId(null);
    }
  };

  return (
    <div className="bg-white rounded-3xl border border-[#F3D4D2] shadow-sm overflow-hidden">
      {/* Search and Filters Bar */}
      <div className="p-4 sm:p-5 border-b border-[#F3D4D2] flex flex-col sm:flex-row gap-3 items-stretch sm:items-center justify-between">
        <div className="relative flex-1 max-w-md">
          <Search className="h-4 w-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            placeholder="Search by merchant or description..."
            onChange={(e) => onSearchChange(e.target.value)}
            className="w-full pl-9 pr-3.5 py-2.5 text-xs rounded-xl border border-[#F3D4D2] bg-[#FFF5F5] text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#B91C1C] focus:border-transparent transition-all"
          />
        </div>

        <div className="flex items-center gap-2 overflow-x-auto pb-1 sm:pb-0">
          <select
            value={selectedCategory}
            onChange={(e) => onCategoryChange(e.target.value)}
            className="text-xs font-bold px-3.5 py-2.5 rounded-xl border border-[#F3D4D2] bg-[#FFF5F5] text-slate-700 focus:outline-none focus:ring-2 focus:ring-[#B91C1C] transition-all"
          >
            <option value="all">All Categories</option>
            {ALL_CATEGORIES.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Table Content */}
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse text-xs">
          <thead>
            <tr className="bg-[#FFF5F5] border-b border-[#F3D4D2] text-[10px] font-black text-slate-600 uppercase tracking-wider">
              <th className="py-3.5 px-4">Date</th>
              <th className="py-3.5 px-4">Description</th>
              <th className="py-3.5 px-4">Category</th>
              <th className="py-3.5 px-4">Payment</th>
              <th className="py-3.5 px-4 text-right">Amount</th>
              <th className="py-3.5 px-4 text-center">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#F3D4D2]/70">
            {loading ? (
              <tr>
                <td colSpan={6} className="py-14 text-center text-slate-500 font-medium">
                  Loading ledger transactions...
                </td>
              </tr>
            ) : transactions.length === 0 ? (
              <tr>
                <td colSpan={6} className="py-14 text-center text-slate-500 font-medium">
                  No transactions found matching your criteria.
                </td>
              </tr>
            ) : (
              transactions.map((tx) => {
                const dateFormatted = new Intl.DateTimeFormat("en-IN", {
                  day: "numeric",
                  month: "short",
                }).format(new Date(tx.date));

                const catStyle = CATEGORY_STYLES[tx.category] || CATEGORY_STYLES.Other;

                return (
                  <tr key={tx.id} className="hover:bg-[#FFF5F5]/70 transition-colors">
                    <td className="py-3.5 px-4 font-mono font-medium text-slate-500 whitespace-nowrap">
                      {dateFormatted}
                    </td>

                    <td className="py-3.5 px-4 font-medium text-slate-900 max-w-xs truncate">
                      <div className="flex flex-col">
                        <span className="font-bold text-slate-900 truncate">
                          {tx.merchant || tx.description}
                        </span>
                        {tx.merchant && (
                          <span className="text-[11px] text-slate-500 truncate">
                            {tx.description}
                          </span>
                        )}
                      </div>
                    </td>

                    <td className="py-3.5 px-4 whitespace-nowrap">
                      <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold border ${catStyle}`}>
                        <Tag className="h-2.5 w-2.5 opacity-60" />
                        {tx.category}
                      </span>
                    </td>

                    <td className="py-3.5 px-4 whitespace-nowrap">
                      <span className="px-2 py-0.5 rounded-md bg-[#FFF5F5] text-[10px] font-bold text-slate-600 border border-[#F3D4D2]">
                        {tx.paymentMethod}
                      </span>
                    </td>

                    <td className="py-3.5 px-4 text-right whitespace-nowrap">
                      <span
                        className={`font-black font-mono text-sm tabular-nums ${
                          tx.type === "credit"
                            ? "text-emerald-700"
                            : "text-rose-700"
                        }`}
                      >
                        {tx.type === "credit" ? "+" : "−"} {formatINR(tx.amount)}
                      </span>
                      {tx.isEssential && (
                        <span className="block text-[10px] text-amber-700 font-bold uppercase tracking-wider">
                          Committed Bill
                        </span>
                      )}
                    </td>

                    <td className="py-3.5 px-4 text-center whitespace-nowrap">
                      <div className="flex items-center justify-center gap-1">
                        <button
                          onClick={() => onEdit(tx)}
                          title="Edit transaction"
                          className="p-1.5 rounded-lg text-slate-500 hover:text-[#B91C1C] hover:bg-[#FFE9E6] transition-colors"
                        >
                          <Edit2 className="h-3.5 w-3.5" />
                        </button>
                        <button
                          onClick={() => confirmDelete(tx.id)}
                          disabled={deletingId === tx.id}
                          title="Delete transaction"
                          className="p-1.5 rounded-lg text-slate-500 hover:text-rose-700 hover:bg-rose-50 transition-colors disabled:opacity-50"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
