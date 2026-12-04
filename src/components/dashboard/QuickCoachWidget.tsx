"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Send } from "lucide-react";

export function QuickCoachWidget() {
  const router = useRouter();
  const [query, setQuery] = useState("");

  const suggestedQuestions = [
    "Can I afford a ₹2,000 purchase?",
    "Where did most of my salary go?",
    "How much can I spend this week?",
    "What expenses should I reduce?",
  ];

  const handleAsk = (questionText: string) => {
    if (!questionText.trim()) return;
    router.push(`/coach?q=${encodeURIComponent(questionText.trim())}`);
  };

  return (
    <div className="relative overflow-hidden bg-gradient-to-br from-white via-[#FFF5F5] to-[#FFE9E6] text-slate-900 p-6 sm:p-8 rounded-3xl shadow-sm border border-[#F3D4D2]">
      {/* Background glow accent */}
      <div className="absolute top-0 right-0 w-80 h-80 bg-[#FB923C]/15 rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10">
        <div className="flex items-center gap-2 text-[#B91C1C] text-xs font-bold uppercase tracking-wider mb-2">
          <span>Financial Coach</span>
        </div>

        <h3 className="text-xl sm:text-2xl font-black text-slate-900 mb-1.5 tracking-tight">
          Thinking about an upcoming purchase?
        </h3>
        <p className="text-xs sm:text-sm text-slate-600 mb-5 max-w-xl">
          Check whether an expense fits into your budget before you spend.
        </p>

        {/* Suggested Chips */}
        <div className="flex flex-wrap gap-2 mb-6">
          {suggestedQuestions.map((q, i) => (
            <button
              key={i}
              onClick={() => handleAsk(q)}
              className="text-xs font-semibold bg-white hover:bg-[#FFF0EE] text-slate-700 px-3.5 py-2 rounded-xl border border-[#F3D4D2] transition-all hover:border-[#B91C1C]/40 text-left hover:-translate-y-0.5 shadow-sm"
            >
              {q}
            </button>
          ))}
        </div>

        {/* Input Form */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleAsk(query);
          }}
          className="flex gap-2 max-w-2xl"
        >
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Ask e.g. Can I afford a ₹1,800 weekend dinner?"
            className="flex-1 px-4 py-3 rounded-2xl bg-white border border-[#F3D4D2] text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#B91C1C] transition-all"
          />
          <button
            type="submit"
            disabled={!query.trim()}
            className="px-5 py-3 rounded-2xl bg-[#B91C1C] hover:bg-[#991B1B] font-bold text-xs sm:text-sm text-white flex items-center gap-2 transition-all shadow-sm disabled:opacity-50"
          >
            <span>Ask Coach</span>
            <Send className="h-3.5 w-3.5" />
          </button>
        </form>
      </div>
    </div>
  );
}
