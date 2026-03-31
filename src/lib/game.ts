export type Symbol = {
  id: string;
  emoji: string;
  label: string;
  value: number; // base reward value when matched
  weight: number; // spawn probability weight
};

export const SYMBOLS: Symbol[] = [
  { id: "coin",    emoji: "🪙", label: "Coin",     value: 5,   weight: 30 },
  { id: "cash",    emoji: "💵", label: "Cash",     value: 10,  weight: 20 },
  { id: "bag",     emoji: "💰", label: "Moneybag", value: 25,  weight: 12 },
  { id: "gem",     emoji: "💎", label: "Gem",      value: 50,  weight: 6  },
  { id: "vault",   emoji: "🏦", label: "Vault",    value: 100, weight: 2  },
  { id: "dud",     emoji: "💸", label: "Dud",      value: 0,   weight: 40 },
];

function weightedRandom(): Symbol {
  const total = SYMBOLS.reduce((s, sym) => s + sym.weight, 0);
  let r = Math.random() * total;
  for (const sym of SYMBOLS) {
    r -= sym.weight;
    if (r <= 0) return sym;
  }
  return SYMBOLS[SYMBOLS.length - 1];
}

export const GRID_SIZE = 9; // 3×3

export function generateTicket(): Symbol[] {
  // Guarantee at least one winning triple ~50% of the time
  const cells: Symbol[] = Array.from({ length: GRID_SIZE }, () => weightedRandom());

  if (Math.random() < 0.5) {
    // Force a winning row/col/diagonal
    const winner = SYMBOLS.filter((s) => s.id !== "dud")[
      Math.floor(Math.random() * (SYMBOLS.length - 1))
    ];
    const positions = pickWinLine();
    positions.forEach((i) => (cells[i] = winner));
  }

  return cells;
}

/** Pick one of 8 lines (3 rows, 3 cols, 2 diags) */
function pickWinLine(): number[] {
  const lines = [
    [0, 1, 2], [3, 4, 5], [6, 7, 8], // rows
    [0, 3, 6], [1, 4, 7], [2, 5, 8], // cols
    [0, 4, 8], [2, 4, 6],            // diags
  ];
  return lines[Math.floor(Math.random() * lines.length)];
}

export type RewardResult = {
  reward: number;
  message: string;
  winningLine?: number[];
};

export function calculateReward(symbols: Symbol[]): RewardResult {
  const lines = [
    [0, 1, 2], [3, 4, 5], [6, 7, 8],
    [0, 3, 6], [1, 4, 7], [2, 5, 8],
    [0, 4, 8], [2, 4, 6],
  ];

  let best: RewardResult = { reward: 0, message: "No luck this time. Try again!" };

  for (const line of lines) {
    const [a, b, c] = line;
    const sa = symbols[a], sb = symbols[b], sc = symbols[c];
    if (sa.id !== "dud" && sa.id === sb.id && sb.id === sc.id) {
      const reward = sa.value * 3;
      if (reward > best.reward) {
        best = {
          reward,
          message: `${sa.emoji} ${sa.emoji} ${sa.emoji}  — You won $${reward}!`,
          winningLine: line,
        };
      }
    }
  }

  // Bonus: vault anywhere
  const vaultCount = symbols.filter((s) => s.id === "vault").length;
  if (vaultCount >= 2 && vaultCount * 100 > best.reward) {
    best = {
      reward: vaultCount * 100,
      message: `🏦×${vaultCount} — Vault bonus! +$${vaultCount * 100}`,
    };
  }

  return best;
}
