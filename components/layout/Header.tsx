"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { navItems, siteConfig } from "@/data/site";

export function Header() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b bg-paper/95 backdrop-blur-sm transition-shadow duration-500 ${
        scrolled || isOpen ? "border-charcoal/10 shadow-[0_1px_0_0_rgba(0,0,0,0.06)]" : "border-transparent"
      }`}
    >
      <div className="mx-auto flex w-full max-w-container items-center justify-between px-6 py-4 md:px-10">
        <Link href="/" className="flex items-center gap-4" aria-label={siteConfig.nameJa}>
          <Image
            src="/logo/WhiteBridge_yoko_white.png"
            alt="White Bridge Partners"
            width={561}
            height={100}
            className="h-8 w-auto md:h-9"
            priority
          />
          <span className="hidden border-l border-charcoal/15 pl-4 font-sans-jp text-[10px] leading-tight tracking-wide2 text-charcoal/60 sm:block md:text-xs">
            社会保険労務士法人
            <br />
            ホワイトブリッジパートナーズ
          </span>
        </Link>

        <nav className="hidden items-center gap-8 lg:flex" aria-label="グローバルナビゲーション">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`text-sm tracking-wide2 text-charcoal/80 transition-colors duration-300 hover:text-gold ${
                pathname === item.href ? "text-navy" : ""
              }`}
            >
              {item.label}
            </Link>
          ))}
          <Link
            href="/contact"
            className="border border-navy px-5 py-2.5 text-sm tracking-wide2 text-navy transition-colors duration-300 hover:bg-navy hover:text-paper"
          >
            お問い合わせ
          </Link>
        </nav>

        <button
          type="button"
          className="flex h-10 w-10 flex-col items-center justify-center gap-1.5 lg:hidden"
          aria-label={isOpen ? "メニューを閉じる" : "メニューを開く"}
          aria-expanded={isOpen}
          onClick={() => setIsOpen((prev) => !prev)}
        >
          <span
            className={`h-px w-6 bg-navy transition-transform duration-300 ${
              isOpen ? "translate-y-[3.5px] rotate-45" : ""
            }`}
          />
          <span
            className={`h-px w-6 bg-navy transition-transform duration-300 ${
              isOpen ? "-translate-y-[3.5px] -rotate-45" : ""
            }`}
          />
        </button>
      </div>

      {isOpen ? (
        <nav
          className="flex flex-col gap-1 border-t border-charcoal/10 bg-paper px-6 pb-8 pt-4 lg:hidden"
          aria-label="モバイルナビゲーション"
        >
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="border-b border-charcoal/5 py-4 text-base text-navy"
            >
              {item.label}
            </Link>
          ))}
          <Link
            href="/contact"
            className="mt-4 inline-flex items-center justify-center border border-navy px-5 py-3 text-sm tracking-wide2 text-navy"
          >
            お問い合わせ
          </Link>
        </nav>
      ) : null}
    </header>
  );
}
