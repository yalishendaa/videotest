"use client";

import { useState } from "react";
import ScratchTicket from "@/components/ScratchTicket";
import { useBalance } from "@/hooks/useBalance";
import { SYMBOLS } from "@/lib/game";

export default function Home() {
  const { balance, add, reset, loaded } = useBalance();
  const [showRules, setShowRules] = useState(false);

  return (
    <main className="min-h-screen bg-gradient-to-b from-violet-100 to-yellow-50 flex flex-col items-center px-4 py-8 gap-6">
      {/* Header */}
      <div className="text-center">
        <h1 className="text-3xl font-black tracking-tight text-violet-700">
          🎟 Scratch &amp; Win
        </h1>
        <p className="text-sm text-violet-400 mt-1">Virtual lottery · No real money</p>
      </div>

      {/* Balance bar */}
      <div className="flex items-center gap-3 bg-white border-2 border-violet-200 rounded-2xl px-5 py-2 shadow-sm">
        <span className="text-2xl">💰</span>
        <div>
          <p className="text-[10px] font-semibold uppercase tracking-widest text-gray-400">Balance</p>
          <p className="text-2xl font-black text-violet-700 leading-none">
            {loaded ? `$${balance.toLocaleString()}` : "—"}
          </p>
        </div>
        <button
          onClick={reset}
          title="Reset balance"
          className="ml-2 text-xs text-gray-300 hover:text-gray-500 transition-colors"
        >
          ↺
        </button>
      </div>

      {/* Ticket */}
      <ScratchTicket onWin={add} />

      {/* Rules toggle */}
      <div className="w-full max-w-sm">
        <button
          onClick={() => setShowRules((v) => !v)}
          className="w-full text-center text-xs text-violet-400 hover:text-violet-600 transition-colors"
        >
          {showRules ? "▲ Hide rules" : "▼ How to win"}
        </button>
        {showRules && (
          <div className="mt-2 bg-white rounded-xl border border-violet-100 p-4 text-sm text-gray-600 space-y-2 shadow-sm">
            <p className="font-semibold text-gray-800">Prize table</p>
            <ul className="space-y-1">
              {SYMBOLS.filter((s) => s.id !== "dud").map((s) => (
                <li key={s.id} className="flex justify-between">
                  <span>{s.emoji} {s.emoji} {s.emoji} — three in a line</span>
                  <span className="font-bold text-violet-600">${s.value * 3}</span>
                </li>
              ))}
              <li className="flex justify-between">
                <span>🏦×2 anywhere</span>
                <span className="font-bold text-violet-600">$200</span>
              </li>
            </ul>
            <p className="text-xs text-gray-400 pt-1">Match 3 of the same symbol in any row, column, or diagonal. Starting balance is $100.</p>
          </div>
        )}
      </div>

      <p className="text-[10px] text-gray-300 pb-2">Virtual only · No real prizes</p>
    </main>
  );
}
