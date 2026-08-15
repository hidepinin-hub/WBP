import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { FadeIn } from "@/components/motion/FadeIn";
import { HandDrawnBridge } from "@/components/ui/HandDrawnBridge";
import { getAllJournalEntries } from "@/lib/journal";

export function JournalPreview() {
  const entries = getAllJournalEntries().slice(0, 3);

  return (
    <section className="relative overflow-hidden bg-mist py-24 md:py-40">
      <div className="pointer-events-none absolute -left-6 top-0 text-navy/[0.16]">
        <HandDrawnBridge variant="beam" showAnnotation={false} className="h-32 w-64 md:h-44 md:w-[24rem]" />
      </div>
      <Container className="relative flex flex-col gap-16">
        <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-end">
          <SectionHeading eyebrow="Bridge Journal" title="Bridge Journal" align="left" />
          <FadeIn delay={0.1}>
            <Link
              href="/journal"
              className="text-sm tracking-wide2 text-gold underline-offset-4 hover:underline"
            >
              記事一覧を見る
            </Link>
          </FadeIn>
        </div>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          {entries.map((entry, index) => (
            <FadeIn key={entry.slug} delay={index * 0.1}>
              <Link href={`/journal/${entry.slug}`} className="group flex h-full flex-col gap-4">
                <div className="flex items-center gap-3 text-xs tracking-wide2 text-charcoal/50">
                  <span className="border border-gold/50 px-2 py-1 text-gold">
                    {entry.category}
                  </span>
                  <time dateTime={entry.date}>{entry.date}</time>
                </div>
                <h3 className="text-lg font-medium leading-snug text-navy transition-colors duration-300 group-hover:text-gold">
                  {entry.title}
                </h3>
                <p className="text-sm leading-loose text-charcoal/70">{entry.excerpt}</p>
              </Link>
            </FadeIn>
          ))}
        </div>
      </Container>
    </section>
  );
}
