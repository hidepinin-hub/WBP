import type { ReactNode } from "react";

export function Card({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`border border-charcoal/10 bg-paper p-8 transition-colors duration-500 hover:border-gold/60 ${className}`}
    >
      {children}
    </div>
  );
}
