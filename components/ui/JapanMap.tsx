"use client";

import { motion } from "framer-motion";
import { prefecturePaths } from "@/data/japan-prefecture-paths";

const HIGHLIGHTS: Record<string, { label: string; sub: string; pin: [number, number]; anchor: "start" | "end" }> = {
  Yamagata: { label: "山形", sub: "中嶋事務所", pin: [338, 190], anchor: "end" },
  Hyogo: { label: "神戸", sub: "つのふり事務所", pin: [240, 284], anchor: "start" },
};

// prefectures with existing clients, shown in a lighter tint than the two office prefectures
const CLIENT_PREFECTURES = [
  "Miyagi",
  "Fukushima",
  "Ishikawa",
  "Tokyo",
  "Kanagawa",
  "Shizuoka",
  "Osaka",
  "Kyoto",
  "Hiroshima",
  "Fukuoka",
  "Okinawa",
];

const PREFECTURE_NAMES = Object.keys(prefecturePaths);

type JapanMapProps = {
  className?: string;
};

export function JapanMap({ className }: JapanMapProps) {
  return (
    <svg
      viewBox="0 0 470 520"
      className={className}
      aria-hidden="true"
      xmlns="http://www.w3.org/2000/svg"
    >
      {PREFECTURE_NAMES.map((name) => {
        const isOffice = name in HIGHLIGHTS;
        const isClient = CLIENT_PREFECTURES.includes(name);
        return (
          <path
            key={name}
            d={prefecturePaths[name]}
            fill={isOffice || isClient ? "#B79A5B" : "currentColor"}
            fillOpacity={isOffice ? 0.85 : isClient ? 0.4 : 0.08}
            stroke={isOffice ? "#B79A5B" : "currentColor"}
            strokeOpacity={isOffice ? 1 : isClient ? 0.6 : 0.35}
            strokeWidth={isOffice ? 1.2 : 0.6}
            strokeLinejoin="round"
          />
        );
      })}

      {Object.entries(HIGHLIGHTS).map(([name, info], index) => (
        <g key={name}>
          <motion.circle
            cx={info.pin[0]}
            cy={info.pin[1]}
            r={10}
            fill="none"
            stroke="#B79A5B"
            strokeWidth={1}
            initial={{ opacity: 0, scale: 0.6 }}
            whileInView={{ opacity: [0, 0.7, 0], scale: [0.6, 1.7, 2.3] }}
            viewport={{ once: false }}
            transition={{
              duration: 2.2,
              delay: 0.4 + index * 0.3,
              repeat: Infinity,
              repeatDelay: 0.6,
              ease: "easeOut",
            }}
          />
          <circle cx={info.pin[0]} cy={info.pin[1]} r={3.5} fill="#0D1B2A" stroke="#F5F5F3" strokeWidth={1} />
          <text
            x={info.pin[0] + (info.anchor === "end" ? -14 : 14)}
            y={info.pin[1] - 8}
            textAnchor={info.anchor}
            fill="currentColor"
            fontSize={16}
            fontWeight={700}
          >
            {info.label}
          </text>
          <text
            x={info.pin[0] + (info.anchor === "end" ? -14 : 14)}
            y={info.pin[1] + 10}
            textAnchor={info.anchor}
            fill="currentColor"
            opacity={0.6}
            fontSize={11}
          >
            {info.sub}
          </text>
        </g>
      ))}
    </svg>
  );
}
