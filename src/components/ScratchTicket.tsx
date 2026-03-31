"use client";

import { useState, useCallback, useEffect } from "react";
import ScratchCell from "./ScratchCell";
import { generateTicket, calculateReward, type Symbol, type RewardResult } from "@/lib/game";

type Props = {
  onWin: (amount: number) => void;
};

export default function ScratchTicket({ onWin }: Props) {
  const [symbols, setSymbols] = useState<Symbol[]>([]);
  const [revealedCount, setRevealedCount] = useState(0);
  const [result, setResult] = useState<RewardResult | null>(null);
  const [forceReveal, setForceReveal] = useState(false);
  const [ticketKey, setTicketKey] = useState(0);
  const [winPaid, setWinPaid] = useState(false);

  const REVEAL_THRESHOLD = 6; // reveal result after 6/9 cells scratched

  function newTicket() {
    setSymbols(generateTicket());
    setRevealedCount(0);
    setResult(null);
    setForceReveal(false);
    setTicketKey((k) => k + 1);
    setWinPaid(false);
  }

  // Init on mount
  useEffect(() => { newTicket(); }, []); // run once on mount

  const handleCellReveal = useCallback(() => {
    setRevealedCount((prev) => prev + 1);
  }, []);

  // Trigger result once enough cells are scratched
  useEffect(() => {
    if (revealedCount >= REVEAL_THRESHOLD && !result && symbols.length > 0) {
      const r = calculateReward(symbols);
      setResult(r);
      setForceReveal(true);
    }
  }, [revealedCount, result, symbols]);

  // Pay out once, after result is known
  useEffect(() => {
    if (result && !winPaid) {
      setWinPaid(true);
      if (result.reward > 0) onWin(result.reward);
    }
  }, [result, winPaid, onWin]);

  const winningSet = new Set(result?.winningLine ?? []);

  return (
    <div className="flex flex-col items-center gap-4 w-full max-w-sm mx-auto">
      {/* Ticket body */}
      <div className="w-full bg-gradient-to-br from-yellow-50 to-orange-50 border-4 border-dashed border-yellow-400 rounded-2xl p-4 shadow-xl">
        {/* Header */}
        <div className="text-center mb-3">
          <span className="text-xs font-bold uppercase tracking-widest text-yellow-600">
            ✦ Scratch &amp; Win ✦
          </span>
          <p className="text-[10px] text-yellow-500 mt-0.5">Scratch 6 panels to reveal your prize</p>
        </div>

        {/* Grid */}
        {symbols.length > 0 && (
          <div className="grid grid-cols-3 gap-2">
            {symbols.map((sym, i) => (
              <ScratchCell
                key={`${ticketKey}-${i}`}
                symbol={sym.emoji}
                onReveal={handleCellReveal}
                isWinner={winningSet.has(i)}
                forceReveal={forceReveal}
              />
            ))}
          </div>
        )}

        {/* Footer */}
        <p className="text-center text-[10px] text-yellow-500 mt-3 font-mono">
          NOT VALID FOR CASH · VIRTUAL ONLY · PLAY RESPONSIBLY
        </p>
      </div>

      {/* Result banner */}
      {result && (
        <div
          className={`w-full rounded-xl px-4 py-3 text-center font-bold text-lg shadow-md transition-all
            ${result.reward > 0
              ? "bg-green-400 text-green-900 animate-bounce"
              : "bg-gray-200 text-gray-500"
            }`}
        >
          {result.message}
        </div>
      )}

      {/* Scratch progress hint */}
      {!result && revealedCount < REVEAL_THRESHOLD && (
        <p className="text-sm text-gray-400">
          Scratch {REVEAL_THRESHOLD - revealedCount} more panel{REVEAL_THRESHOLD - revealedCount !== 1 ? "s" : ""} to reveal result
        </p>
      )}

      {/* New ticket button */}
      {result && (
        <button
          onClick={newTicket}
          className="w-full py-3 rounded-xl bg-violet-500 hover:bg-violet-600 active:scale-95
            text-white font-bold text-base tracking-wide shadow-lg transition-all"
        >
          🎟 New Ticket
        </button>
      )}
    </div>
  );
}
