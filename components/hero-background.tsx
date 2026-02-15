"use client";

import { m } from "framer-motion";

const GRID_NODES = [
  { top: "15%", left: "20%", delay: 0 },
  { top: "25%", left: "50%", delay: 1.2 },
  { top: "35%", left: "75%", delay: 0.6 },
  { top: "55%", left: "30%", delay: 1.8 },
  { top: "65%", left: "60%", delay: 0.3 },
  { top: "45%", left: "85%", delay: 2.1 },
  { top: "75%", left: "15%", delay: 1.5 },
  { top: "20%", left: "90%", delay: 0.9 },
];

const ENERGY_LINES = [
  { type: "h" as const, top: "25%", left: "10%", delay: 0 },
  { type: "h" as const, top: "55%", left: "30%", delay: 2.5 },
  { type: "h" as const, top: "75%", left: "5%", delay: 5 },
  { type: "v" as const, top: "5%", left: "30%", delay: 1.5 },
  { type: "v" as const, top: "10%", left: "70%", delay: 3.5 },
  { type: "v" as const, top: "20%", left: "50%", delay: 6 },
];

export function HeroBackground() {
  return (
    <div className="absolute inset-0 overflow-hidden" aria-hidden="true">
      <div className="absolute inset-0 bg-gradient-to-b from-background via-background to-background/80" />

      <div className="absolute inset-0 hero-grid hero-grid-mask" />

      <div className="absolute inset-0 overflow-hidden">
        <div className="hero-aurora" />
      </div>

      {GRID_NODES.map((node, i) => (
        <div
          key={`node-${i}`}
          className="hero-grid-node"
          style={{ top: node.top, left: node.left, animationDelay: `${node.delay}s` }}
        />
      ))}

      {ENERGY_LINES.map((line, i) => (
        <div
          key={`line-${i}`}
          className={line.type === "h" ? "hero-energy-line-h" : "hero-energy-line-v"}
          style={{ top: line.top, left: line.left, animationDelay: `${line.delay}s` }}
        />
      ))}

      <m.div
        animate={{ scale: [1, 1.1, 1], opacity: [0.1, 0.15, 0.1] }}
        transition={{ repeat: Infinity, duration: 8, ease: "easeInOut" }}
        className="absolute top-1/4 left-1/4 w-64 h-64 bg-primary/10 rounded-full blur-3xl"
      />
      <m.div
        animate={{ scale: [1, 1.15, 1], opacity: [0.1, 0.12, 0.1] }}
        transition={{ repeat: Infinity, duration: 10, ease: "easeInOut", delay: 2 }}
        className="absolute bottom-1/3 right-1/4 w-96 h-96 bg-accent/10 rounded-full blur-3xl"
      />
    </div>
  );
}
