import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/ui/PageHero";
import { Container } from "@/components/ui/Container";
import { FadeIn } from "@/components/motion/FadeIn";
import { HandDrawnBridge } from "@/components/ui/HandDrawnBridge";
import { getAllJournalEntries } from "@/lib/journal";
import { buildMetadata } from "@/lib/metadata";

export const metadata: Metadata = buildMetadata({
  title: "Bridge Journal",
  description:
    "労務・人事・組織・メンタルヘルス・法改正など、White Bridge Partnersが日々の仕事の中で考えていることを発信するジャーナル。",
  path: "/journal",
});

export default function JournalPage() {
  const entries = getAllJournalEntries();

  return (
    <>
      <PageHero
        eyebrow="Journal"
        title="Bridge Journal"
        lead="労務・人事・組織・メンタルヘルスをめぐる、私たちの考えや気づきを綴っています。"
      />
      <section className="relative overflow-hidden bg-paper py-24 md:py-32">
        <div className="pointer-events-none absolute -right-6 -bottom-8 text-navy/[0.16]">
          <HandDrawnBridge variant="arch" showAnnotation={false} className="h-36 w-72 md:h-48 md:w-[26rem]" />
        </div>
        <Container className="relative">
          <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-3 md:gap-10">
            {entries.map((entry, index) => (
              <FadeIn key={entry.slug} delay={Math.min(index * 0.05, 0.4)}>
                <Link href={`/journal/${entry.slug}`} className="group flex h-full flex-col gap-4">
                  <div className="flex items-center gap-3 text-xs tracking-wide2 text-charcoal/50">
                    <span className="border border-gold/50 px-2 py-1 text-gold">
                      {entry.category}
                    </span>
                    <time dateTime={entry.date}>{entry.date}</time>
                  </div>
                  <h2 className="text-lg font-medium leading-snug text-navy transition-colors duration-300 group-hover:text-gold">
                    {entry.title}
                  </h2>
                  <p className="text-sm leading-loose text-charcoal/70">{entry.excerpt}</p>
                </Link>
              </FadeIn>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
