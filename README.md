# Scratch & Win

A fun virtual scratch-card game built with Next.js + TypeScript + Tailwind CSS. No real money, no backend — just browser-side fun.

## Stack

- [Next.js 15](https://nextjs.org/) (App Router)
- [TypeScript](https://www.typescriptlang.org/)
- [Tailwind CSS v4](https://tailwindcss.com/)

## How to play

1. Scratch the covered panels with your finger or mouse
2. Reveal 6 panels to unlock the result
3. Match 3 identical symbols in a row, column, or diagonal to win virtual money
4. Hit **New Ticket** to play again
5. Balance persists in `localStorage` across refreshes (reset with the ↺ button)

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Build for production

```bash
npm run build
npm start
```

## Deploy on Vercel

1. Push to GitHub (already done).
2. Go to [vercel.com](https://vercel.com) → **Add New Project** → import this repo.
3. Vercel auto-detects Next.js — no extra configuration needed.
4. Click **Deploy**.

No environment variables required.
