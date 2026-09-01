"use client";

import { useEffect, useRef } from "react";

type NodeNetworkProps = {
  /** Number of nodes drawn. */
  density?: number;
  /** Whether the network reacts to pointer position. */
  interactive?: boolean;
  /** Base opacity of nodes/lines (0–1). */
  opacity?: number;
  className?: string;
};

type Node = {
  x: number;
  y: number;
  vx: number;
  vy: number;
};

/**
 * Ambient node network: signal-blue points drifting on a transparent canvas,
 * connecting with thin lines when close, gently pulled toward the pointer
 * when `interactive` is true. Shared by the Hero (subtle) and the Design
 * System section (prominent) so the motif reads as one signature element,
 * not a repeated template effect.
 */
export function NodeNetwork({
  density = 60,
  interactive = false,
  opacity = 1,
  className = "",
}: NodeNetworkProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const pointerRef = useRef<{ x: number; y: number } | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let width = 0;
    let height = 0;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let nodes: Node[] = [];
    let raf = 0;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const init = () => {
      nodes = Array.from({ length: density }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.15,
        vy: (Math.random() - 0.5) * 0.15,
      }));
    };

    const linkDistance = Math.max(width, height) > 900 ? 140 : 110;

    const step = () => {
      ctx.clearRect(0, 0, width, height);

      for (const n of nodes) {
        n.x += n.vx;
        n.y += n.vy;

        if (n.x < 0 || n.x > width) n.vx *= -1;
        if (n.y < 0 || n.y > height) n.vy *= -1;

        if (interactive && pointerRef.current) {
          const dx = pointerRef.current.x - n.x;
          const dy = pointerRef.current.y - n.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 160 && dist > 0.01) {
            n.x += (dx / dist) * 0.25;
            n.y += (dy / dist) * 0.25;
          }
        }
      }

      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const a = nodes[i];
          const b = nodes[j];
          const dist = Math.hypot(a.x - b.x, a.y - b.y);
          if (dist < linkDistance) {
            const lineOpacity = (1 - dist / linkDistance) * 0.5 * opacity;
            ctx.strokeStyle = `rgba(47, 95, 255, ${lineOpacity})`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
      }

      for (const n of nodes) {
        ctx.fillStyle = `rgba(47, 95, 255, ${0.85 * opacity})`;
        ctx.beginPath();
        ctx.arc(n.x, n.y, 1.6, 0, Math.PI * 2);
        ctx.fill();
      }

      if (!prefersReducedMotion) {
        raf = requestAnimationFrame(step);
      }
    };

    const handlePointerMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointerRef.current = { x: e.clientX - rect.left, y: e.clientY - rect.top };
    };
    const handlePointerLeave = () => {
      pointerRef.current = null;
    };

    resize();
    init();
    step();

    window.addEventListener("resize", () => {
      resize();
      init();
    });
    if (interactive) {
      canvas.addEventListener("pointermove", handlePointerMove);
      canvas.addEventListener("pointerleave", handlePointerLeave);
    }

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      canvas.removeEventListener("pointermove", handlePointerMove);
      canvas.removeEventListener("pointerleave", handlePointerLeave);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [density, interactive, opacity]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`block h-full w-full ${className}`}
    />
  );
}
