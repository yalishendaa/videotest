"use client";

import { useState, useEffect } from "react";

const STORAGE_KEY = "scratch_balance";
const STARTING_BALANCE = 100;

export function useBalance() {
  const [balance, setBalance] = useState<number>(STARTING_BALANCE);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored !== null) {
        setBalance(Number(stored));
      }
    } catch {
      // localStorage unavailable
    }
    setLoaded(true);
  }, []);

  function add(amount: number) {
    setBalance((prev) => {
      const next = prev + amount;
      try {
        localStorage.setItem(STORAGE_KEY, String(next));
      } catch {
        // ignore
      }
      return next;
    });
  }

  function reset() {
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // ignore
    }
    setBalance(STARTING_BALANCE);
  }

  return { balance, add, reset, loaded };
}
