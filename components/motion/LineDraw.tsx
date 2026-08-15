"use client";

import { motion } from "framer-motion";

type LineDrawProps = {
  className?: string;
  width?: number;
  height?: number;
  path: string;
  strokeWidth?: number;
  duration?: number;
  stroke?: string;
};

export function LineDraw({
  className,
  width = 400,
  height = 100,
  path,
  strokeWidth = 1,
  duration = 1.8,
  stroke = "#B79A5B",
}: LineDrawProps) {
  return (
    <svg
      className={className}
      viewBox={`0 0 ${width} ${height}`}
      fill="none"
      aria-hidden="true"
      xmlns="http://www.w3.org/2000/svg"
    >
      <motion.path
        d={path}
        stroke={stroke}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        initial={{ pathLength: 0, opacity: 0 }}
        whileInView={{ pathLength: 1, opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration, ease: [0.22, 1, 0.36, 1] }}
      />
    </svg>
  );
}
