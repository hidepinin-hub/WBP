import Link from "next/link";
import type { ReactNode } from "react";

type ButtonProps = {
  href: string;
  children: ReactNode;
  variant?: "primary" | "ghost";
  className?: string;
};

export function Button({ href, children, variant = "primary", className = "" }: ButtonProps) {
  const base =
    "group inline-flex items-center gap-3 px-8 py-4 text-sm tracking-wide2 transition-all duration-500 ease-bridge";

  const styles =
    variant === "primary"
      ? "border border-gold text-navy hover:bg-navy hover:text-paper hover:border-navy"
      : "border border-paper/40 text-paper hover:border-paper hover:bg-paper/10";

  return (
    <Link href={href} className={`${base} ${styles} ${className}`}>
      <span>{children}</span>
      <span aria-hidden="true" className="inline-block h-px w-6 bg-current transition-all duration-500 ease-bridge group-hover:w-10" />
    </Link>
  );
}
