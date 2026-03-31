"use client";

import { useEffect, useRef, useState, useCallback } from "react";

type Props = {
  symbol: string; // emoji to reveal
  brushRadius?: number;
  revealThreshold?: number; // 0–1, fraction of pixels cleared to count as revealed
  onReveal?: () => void;
  isWinner?: boolean;
  forceReveal?: boolean;
};

const COVER_COLOR = "#a78bfa"; // violet-400 — cheap-ticket purple
const BRUSH = 28;

export default function ScratchCell({
  symbol,
  brushRadius = BRUSH,
  revealThreshold = 0.45,
  onReveal,
  isWinner = false,
  forceReveal = false,
}: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [revealed, setRevealed] = useState(false);
  const revealedRef = useRef(false);
  const pointerDownRef = useRef(false);

  // Draw the opaque cover layer
  const drawCover = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    ctx.globalCompositeOperation = "source-over";
    ctx.fillStyle = COVER_COLOR;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Subtle hatching pattern for "lottery ticket" feel
    ctx.strokeStyle = "rgba(255,255,255,0.15)";
    ctx.lineWidth = 1;
    for (let x = -canvas.height; x < canvas.width; x += 10) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x + canvas.height, canvas.height);
      ctx.stroke();
    }
  }, []);

  useEffect(() => {
    drawCover();
  }, [drawCover]);

  // Force-reveal all cells when ticket is done
  useEffect(() => {
    if (!forceReveal) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.globalCompositeOperation = "destination-out";
    ctx.fillStyle = "rgba(0,0,0,1)";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    if (!revealedRef.current) {
      revealedRef.current = true;
      setRevealed(true);
      onReveal?.();
    }
  }, [forceReveal, onReveal]);

  function scratch(x: number, y: number) {
    if (revealedRef.current) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    ctx.globalCompositeOperation = "destination-out";
    ctx.beginPath();
    ctx.arc(x, y, brushRadius, 0, Math.PI * 2);
    ctx.fill();

    // Check reveal fraction
    const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
    let cleared = 0;
    for (let i = 3; i < imageData.data.length; i += 4) {
      if (imageData.data[i] < 128) cleared++;
    }
    const fraction = cleared / (canvas.width * canvas.height);
    if (fraction >= revealThreshold && !revealedRef.current) {
      revealedRef.current = true;
      setRevealed(true);
      onReveal?.();
    }
  }

  function getPos(canvas: HTMLCanvasElement, e: React.MouseEvent | React.TouchEvent) {
    const rect = canvas.getBoundingClientRect();
    const scaleX = canvas.width / rect.width;
    const scaleY = canvas.height / rect.height;
    if ("touches" in e) {
      const t = e.touches[0];
      return { x: (t.clientX - rect.left) * scaleX, y: (t.clientY - rect.top) * scaleY };
    }
    return { x: ((e as React.MouseEvent).clientX - rect.left) * scaleX, y: ((e as React.MouseEvent).clientY - rect.top) * scaleY };
  }

  function handlePointerDown(e: React.MouseEvent | React.TouchEvent) {
    pointerDownRef.current = true;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const { x, y } = getPos(canvas, e);
    scratch(x, y);
  }

  function handlePointerMove(e: React.MouseEvent | React.TouchEvent) {
    if (!pointerDownRef.current) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const { x, y } = getPos(canvas, e);
    scratch(x, y);
  }

  function handlePointerUp() {
    pointerDownRef.current = false;
  }

  return (
    <div
      className={`relative aspect-square rounded-xl overflow-hidden select-none
        ${isWinner && revealed ? "ring-4 ring-yellow-400 ring-offset-2" : ""}
      `}
    >
      {/* Symbol layer underneath */}
      <div className="absolute inset-0 flex items-center justify-center bg-white text-4xl sm:text-5xl">
        {symbol}
      </div>

      {/* Canvas scratch layer on top */}
      <canvas
        ref={canvasRef}
        width={200}
        height={200}
        className="absolute inset-0 w-full h-full touch-none cursor-crosshair"
        onMouseDown={handlePointerDown}
        onMouseMove={handlePointerMove}
        onMouseUp={handlePointerUp}
        onMouseLeave={handlePointerUp}
        onTouchStart={(e) => { e.preventDefault(); handlePointerDown(e); }}
        onTouchMove={(e) => { e.preventDefault(); handlePointerMove(e); }}
        onTouchEnd={handlePointerUp}
      />
    </div>
  );
}
