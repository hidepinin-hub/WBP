"use client";

import { motion } from "framer-motion";

type BridgeVariant = "cable-stayed" | "arch" | "suspension" | "beam";

type VariantConfig = {
  deckWidth: number;
  deckY: number;
  spanLeft: number;
  spanRight: number;
  tickCount: number;
  label: string;
  structure: string[];
  lattice: string[];
  hatches: string[];
};

const GROUND_Y = 207;
const DIM_Y = 225;
const LABEL_Y = 241;

// mirrors the deck across the ground line, compressed into a thin band to read as a water reflection
const REFLECTION_TRANSFORM = "matrix(1,0,0,-0.25,0,258.75)";

/** Generates a Warren-truss zigzag lattice between a top chord and a bottom chord. */
function trussLattice(
  x0: number,
  x1: number,
  topY: number | ((x: number) => number),
  bottomY: number | ((x: number) => number),
  segments: number,
) {
  const top = typeof topY === "function" ? topY : () => topY;
  const bottom = typeof bottomY === "function" ? bottomY : () => bottomY;
  const step = (x1 - x0) / segments;
  const points = Array.from({ length: segments + 1 }, (_, i) => {
    const x = x0 + step * i;
    return { x, top: top(x), bottom: bottom(x) };
  });

  const lines: string[] = [];
  points.forEach((p) => {
    lines.push(`M${p.x.toFixed(1)},${p.top.toFixed(1)} L${p.x.toFixed(1)},${p.bottom.toFixed(1)}`);
  });
  for (let i = 0; i < segments; i++) {
    const a = points[i];
    const b = points[i + 1];
    if (i % 2 === 0) {
      lines.push(`M${a.x.toFixed(1)},${a.top.toFixed(1)} L${b.x.toFixed(1)},${b.bottom.toFixed(1)}`);
    } else {
      lines.push(`M${a.x.toFixed(1)},${a.bottom.toFixed(1)} L${b.x.toFixed(1)},${b.top.toFixed(1)}`);
    }
  }
  return lines;
}

/** A row of short parallel diagonal ticks suggesting a shaded/hatched girder underside. */
function shadowBand(x0: number, x1: number, y: number, count: number) {
  const step = (x1 - x0) / (count - 1);
  return Array.from({ length: count }, (_, i) => {
    const x = x0 + step * i;
    return `M${x.toFixed(1)},${y} L${(x - 7).toFixed(1)},${y + 9}`;
  });
}

/** Small stacked ticks suggesting stone/masonry courses on a pier. */
function masonryTicks(x0: number, x1: number, y0: number, y1: number, rows: number) {
  const step = (y1 - y0) / (rows - 1);
  return Array.from({ length: rows }, (_, i) => {
    const y = y0 + step * i;
    return `M${x0},${y.toFixed(1)} L${x1},${y.toFixed(1)}`;
  });
}

function waveLine(y: number, amplitude: number, period: number, width = 600) {
  let d = `M0,${y}`;
  for (let x = 0; x < width; x += period) {
    const midX = x + period / 2;
    const endX = Math.min(x + period, width);
    const dir = (x / period) % 2 === 0 ? -amplitude : amplitude;
    d += ` Q${midX.toFixed(1)},${(y + dir).toFixed(1)} ${endX.toFixed(1)},${y}`;
  }
  return d;
}

const WATER = [waveLine(213, 1.6, 48), waveLine(219.5, 2, 64)];

const variants: Record<BridgeVariant, VariantConfig> = {
  "cable-stayed": {
    deckWidth: 2.4,
    deckY: 154,
    spanLeft: 30,
    spanRight: 570,
    tickCount: 15,
    label: "CABLE-STAYED BRIDGE — MAIN SPAN L=120.0M",
    structure: [
      "M30,158 C 100,152 140,150 170,150 C 260,150 340,150 430,150 C 460,150 500,152 570,158",
      "M158,151 C160,108 165,68 168,32",
      "M182,151 C179,108 174,68 170,32",
      "M160,112 L180,110",
      "M163,76 L177,75",
      "M163,152 L159,206",
      "M179,152 L183,206",
      "M418,151 C420,108 425,68 428,32",
      "M442,151 C439,108 434,68 430,32",
      "M420,112 L440,110",
      "M423,76 L437,75",
      "M423,152 L420,206",
      "M439,152 L442,206",
      "M169,34 L38,161",
      "M169,34 L70,157",
      "M169,34 L102,154",
      "M169,34 L134,152",
      "M169,34 L200,150",
      "M169,34 L240,150",
      "M169,34 L290,150",
      "M431,34 L562,161",
      "M431,34 L530,157",
      "M431,34 L498,154",
      "M431,34 L466,152",
      "M431,34 L400,150",
      "M431,34 L360,150",
      "M431,34 L310,150",
    ],
    lattice: [],
    hatches: [
      "M161,62 L179,59",
      "M160,92 L178,89",
      "M159,122 L177,119",
      "M161,163 L181,170",
      "M421,62 L439,59",
      "M420,92 L438,89",
      "M419,122 L437,119",
      "M421,163 L441,170",
      ...masonryTicks(163, 179, 165, 202, 5),
      ...masonryTicks(423, 439, 165, 202, 5),
      ...shadowBand(210, 300, 152, 9),
    ],
  },
  arch: {
    deckWidth: 2.4,
    deckY: 103,
    spanLeft: 20,
    spanRight: 580,
    tickCount: 17,
    label: "MASONRY ARCH BRIDGE — TWO-SPAN ELEVATION",
    structure: [
      "M20,106 C150,99 450,99 580,106",
      "M64,106 L62,121",
      "M300,105 L300,120",
      "M536,106 L538,121",
      "M60,121 L56,206",
      "M68,121 L72,206",
      "M294,120 L290,206",
      "M306,120 L310,206",
      "M532,121 L528,206",
      "M540,121 L544,206",
      "M62,121 C108,178 252,178 300,120",
      "M300,120 C348,178 492,178 538,121",
    ],
    lattice: [
      ...trussLattice(
        68,
        294,
        (x) => 106 - (106 - 99) * ((x - 20) / 560),
        (x) => 121 + 57 * (1 - ((x - 181) / 113) ** 2),
        8,
      ),
      ...trussLattice(
        306,
        532,
        (x) => 106 - (106 - 99) * ((x - 20) / 560),
        (x) => 121 + 57 * (1 - ((x - 419) / 113) ** 2),
        8,
      ),
    ],
    hatches: [
      ...masonryTicks(58, 72, 130, 200, 5),
      ...masonryTicks(290, 310, 129, 200, 5),
      ...masonryTicks(528, 544, 130, 200, 5),
      ...shadowBand(340, 460, 100, 12),
    ],
  },
  suspension: {
    deckWidth: 2.4,
    deckY: 146,
    spanLeft: 30,
    spanRight: 570,
    tickCount: 15,
    label: "SUSPENSION BRIDGE — CENTER SPAN L=280.0M",
    structure: [
      "M30,150 C 100,146 140,143 170,143 C 260,143 340,143 430,143 C 460,143 500,146 570,150",
      "M158,144 C160,104 165,64 168,30",
      "M182,144 C179,104 174,64 170,30",
      "M160,106 L180,104",
      "M163,72 L177,71",
      "M163,144 L159,206",
      "M179,144 L183,206",
      "M418,144 C420,104 425,64 428,30",
      "M442,144 C439,104 434,64 430,30",
      "M420,106 L440,104",
      "M423,72 L437,71",
      "M423,144 L420,206",
      "M439,144 L442,206",
      "M30,150 C 80,90 130,31 169,31 C 235,31 268,112 300,124 C 332,112 365,31 431,31 C 470,31 520,90 570,150",
      "M80,105 L80,148",
      "M115,58 L115,146",
      "M150,32 L150,144",
      "M210,32 L210,144",
      "M250,88 L250,143",
      "M300,124 L300,143",
      "M350,88 L350,143",
      "M390,32 L390,144",
      "M450,32 L450,144",
      "M485,58 L485,146",
      "M520,105 L520,148",
    ],
    lattice: [],
    hatches: [
      "M161,58 L179,55",
      "M160,88 L178,85",
      "M159,118 L177,115",
      "M161,158 L181,165",
      "M421,58 L439,55",
      "M420,88 L438,85",
      "M419,118 L437,115",
      "M421,158 L441,165",
      ...masonryTicks(163, 179, 158, 200, 5),
      ...masonryTicks(423, 439, 158, 200, 5),
      ...shadowBand(210, 300, 144, 9),
    ],
  },
  beam: {
    deckWidth: 2.4,
    deckY: 129,
    spanLeft: 20,
    spanRight: 580,
    tickCount: 17,
    label: "BEAM BRIDGE — TRUSS GIRDER ELEVATION",
    structure: [
      "M20,130 C150,124 450,124 580,130",
      "M20,148 C150,142 450,142 580,148",
      "M156,131 L152,206",
      "M164,131 L168,206",
      "M296,130 L292,208",
      "M304,130 L308,208",
      "M436,131 L432,206",
      "M444,131 L448,206",
    ],
    lattice: trussLattice(20, 580, (x) => 130 - (130 - 124) * (1 - Math.abs((x - 300) / 280)), 145, 16),
    hatches: [
      "M155,148 L167,153",
      "M153,173 L165,178",
      "M295,150 L307,155",
      "M293,178 L305,183",
      "M435,148 L447,153",
      "M433,173 L445,178",
      ...masonryTicks(154, 166, 152, 200, 5),
      ...masonryTicks(294, 306, 154, 202, 5),
      ...masonryTicks(434, 446, 152, 200, 5),
      ...shadowBand(60, 150, 132, 10),
    ],
  },
};

function railingTicks(spanLeft: number, spanRight: number, deckY: number, count: number) {
  const step = (spanRight - spanLeft) / (count - 1);
  return Array.from({ length: count }, (_, i) => {
    const x = (spanLeft + step * i).toFixed(1);
    return `M${x},${deckY} L${x},${deckY - 7}`;
  });
}

type HandDrawnBridgeProps = {
  className?: string;
  variant?: BridgeVariant;
  showAnnotation?: boolean;
};

export function HandDrawnBridge({
  className,
  variant = "cable-stayed",
  showAnnotation = true,
}: HandDrawnBridgeProps) {
  const config = variants[variant];
  const ticks = railingTicks(config.spanLeft, config.spanRight, config.deckY, config.tickCount);
  const midX = (config.spanLeft + config.spanRight) / 2;

  return (
    <svg
      viewBox="0 0 600 250"
      fill="none"
      aria-hidden="true"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      {/* water reflection — a precise mirrored trace of the deck, not a filtered/wobbled copy */}
      <g opacity={0.22} transform={REFLECTION_TRANSFORM}>
        <path d={config.structure[0]} stroke="currentColor" strokeWidth={config.deckWidth} strokeLinecap="butt" />
      </g>
      <line
        x1={0}
        y1={GROUND_Y}
        x2={600}
        y2={GROUND_Y}
        stroke="currentColor"
        strokeWidth={0.75}
        strokeDasharray="1 5"
        opacity={0.5}
      />
      {WATER.map((d) => (
        <path key={d} d={d} stroke="currentColor" strokeWidth={0.6} opacity={0.28} />
      ))}

      {config.structure.map((d, index) => {
        const isDeck = index === 0;
        return (
          <motion.path
            key={`${variant}-structure-${d}`}
            d={d}
            stroke="currentColor"
            strokeWidth={isDeck ? config.deckWidth : 1.3}
            strokeLinecap="butt"
            strokeLinejoin="round"
            initial={{ pathLength: 0, opacity: 0 }}
            whileInView={{ pathLength: 1, opacity: 1 }}
            viewport={{ once: true }}
            transition={{
              duration: isDeck ? 1.6 : 0.6,
              delay: isDeck ? 0 : 0.25 + Math.min(index, 12) * 0.05,
              ease: [0.22, 1, 0.36, 1],
            }}
          />
        );
      })}

      {config.lattice.map((d, index) => (
        <motion.path
          key={`${variant}-lattice-${d}`}
          d={d}
          stroke="currentColor"
          strokeWidth={0.85}
          strokeLinecap="butt"
          opacity={0.85}
          initial={{ pathLength: 0, opacity: 0 }}
          whileInView={{ pathLength: 1, opacity: 0.85 }}
          viewport={{ once: true }}
          transition={{
            duration: 0.35,
            delay: 0.6 + Math.min(index, 30) * 0.018,
            ease: [0.22, 1, 0.36, 1],
          }}
        />
      ))}

      {config.hatches.map((d, index) => (
        <motion.path
          key={`${variant}-hatch-${d}`}
          d={d}
          stroke="currentColor"
          strokeWidth={0.55}
          strokeLinecap="butt"
          opacity={0.4}
          initial={{ pathLength: 0, opacity: 0 }}
          whileInView={{ pathLength: 1, opacity: 0.4 }}
          viewport={{ once: true }}
          transition={{
            duration: 0.35,
            delay: 1 + Math.min(index, 30) * 0.02,
            ease: [0.22, 1, 0.36, 1],
          }}
        />
      ))}

      {ticks.map((d, index) => (
        <motion.path
          key={`${variant}-tick-${d}`}
          d={d}
          stroke="currentColor"
          strokeWidth={0.6}
          strokeLinecap="butt"
          opacity={0.65}
          initial={{ pathLength: 0, opacity: 0 }}
          whileInView={{ pathLength: 1, opacity: 0.65 }}
          viewport={{ once: true }}
          transition={{
            duration: 0.4,
            delay: 0.5 + index * 0.03,
            ease: [0.22, 1, 0.36, 1],
          }}
        />
      ))}

      {showAnnotation ? (
        <motion.g
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 1.2 }}
        >
          <line
            x1={config.spanLeft}
            y1={DIM_Y}
            x2={config.spanRight}
            y2={DIM_Y}
            stroke="currentColor"
            strokeWidth={0.75}
            strokeDasharray="4 3"
            opacity={0.75}
          />
          <line
            x1={config.spanLeft}
            y1={DIM_Y - 5}
            x2={config.spanLeft}
            y2={DIM_Y + 5}
            stroke="currentColor"
            strokeWidth={0.75}
            opacity={0.75}
          />
          <line
            x1={config.spanRight}
            y1={DIM_Y - 5}
            x2={config.spanRight}
            y2={DIM_Y + 5}
            stroke="currentColor"
            strokeWidth={0.75}
            opacity={0.75}
          />
          <text
            x={midX}
            y={LABEL_Y}
            textAnchor="middle"
            fill="currentColor"
            opacity={0.8}
            fontSize={10}
            fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
            letterSpacing="0.04em"
          >
            {config.label}
          </text>
        </motion.g>
      ) : null}
    </svg>
  );
}
