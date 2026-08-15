"use client";

import { useId } from "react";

type DesignMotifVariant = "blueprint-grid" | "stacked-blocks" | "connection-nodes";

type DesignMotifProps = {
  className?: string;
  variant: DesignMotifVariant;
};

const NODES: [number, number][] = [
  [150, 90],
  [40, 50],
  [120, 28],
  [204, 56],
  [262, 112],
  [182, 156],
  [88, 164],
  [26, 110],
];

const LINKS: [number, number][] = [
  [0, 1],
  [0, 2],
  [0, 3],
  [0, 4],
  [0, 5],
  [0, 6],
  [0, 7],
  [1, 7],
  [3, 4],
  [6, 5],
];

export function DesignMotif({ className, variant }: DesignMotifProps) {
  const patternId = useId();

  if (variant === "blueprint-grid") {
    return (
      <svg className={className} aria-hidden="true" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <pattern id={patternId} width="36" height="36" patternUnits="userSpaceOnUse">
            <path d="M36 0H0V36" fill="none" stroke="currentColor" strokeWidth="0.5" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill={`url(#${patternId})`} />
      </svg>
    );
  }

  if (variant === "stacked-blocks") {
    return (
      <svg
        viewBox="0 0 300 200"
        className={className}
        fill="none"
        aria-hidden="true"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M20,180 L20,150 L70,150 L70,120 L120,120 L120,90 L170,90 L170,60 L220,60"
          stroke="currentColor"
          strokeWidth={1.4}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <line x1="20" y1="180" x2="260" y2="180" stroke="currentColor" strokeWidth={0.75} opacity={0.6} />
        <line x1="20" y1="150" x2="20" y2="180" stroke="currentColor" strokeWidth={0.6} opacity={0.5} />
        <line x1="70" y1="120" x2="70" y2="180" stroke="currentColor" strokeWidth={0.6} opacity={0.5} />
        <line x1="120" y1="90" x2="120" y2="180" stroke="currentColor" strokeWidth={0.6} opacity={0.5} />
        <line x1="170" y1="60" x2="170" y2="180" stroke="currentColor" strokeWidth={0.6} opacity={0.5} />
        <line x1="220" y1="60" x2="220" y2="180" stroke="currentColor" strokeWidth={0.6} opacity={0.5} />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 300 200" className={className} fill="none" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">
      {LINKS.map(([a, b]) => (
        <line
          key={`${a}-${b}`}
          x1={NODES[a][0]}
          y1={NODES[a][1]}
          x2={NODES[b][0]}
          y2={NODES[b][1]}
          stroke="currentColor"
          strokeWidth={0.6}
          opacity={0.6}
        />
      ))}
      {NODES.map(([x, y], i) => (
        <circle key={`${x}-${y}`} cx={x} cy={y} r={i === 0 ? 4.5 : 3} stroke="currentColor" strokeWidth={1} />
      ))}
    </svg>
  );
}
