import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MDXRemote } from "next-mdx-remote/rsc";
import { Container } from "@/components/ui/Container";
import { FadeIn } from "@/components/motion/FadeIn";
import { HandDrawnBridge } from "@/components/ui/HandDrawnBridge";
import { getAllJournalEntries, getJournalEntryBySlug } from "@/lib/journal";
import { buildMetadata } from "@/lib/metadata";
import { articleJsonLd } from "@/lib/structured-data";
import { siteConfig } from "@/data/site";

const bridgeVariants = ["cable-stayed", "arch", "suspension", "beam"] as const;

type PageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return getAllJournalEntries().map((entry) => ({ slug: entry.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const entry = getJournalEntryBySlug(slug);
  if (!entry) return {};

  return buildMetadata({
    title: entry.title,
    description: entry.description,
    path: `/journal/${slug}`,
  });
}

export default async function JournalEntryPage({ params }: PageProps) {
  const { slug } = await params;
  const entry = getJournalEntryBySlug(slug);

  if (!entry) {
    notFound();
  }

  const jsonLd = articleJsonLd({
    title: entry.title,
    description: entry.description,
    url: `${siteConfig.url}/journal/${slug}`,
    datePublished: entry.date,
  });

  const variantIndex = slug.length % bridgeVariants.length;

  return (
    <article className="relative overflow-hidden bg-paper py-40 md:py-48">
      <div className="pointer-events-none absolute -left-8 -bottom-6 text-navy/[0.16]">
        <HandDrawnBridge
          variant={bridgeVariants[variantIndex]}
          showAnnotation={false}
          className="h-36 w-72 md:h-48 md:w-[26rem]"
        />
      </div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Container className="relative flex flex-col gap-12">
        <FadeIn className="flex flex-col gap-6 border-b border-charcoal/10 pb-12">
          <Link href="/journal" className="text-sm tracking-wide2 text-gold hover:underline">
            ← Bridge Journal 一覧へ
          </Link>
          <div className="flex items-center gap-3 text-xs tracking-wide2 text-charcoal/50">
            <span className="border border-gold/50 px-2 py-1 text-gold">{entry.category}</span>
            <time dateTime={entry.date}>{entry.date}</time>
          </div>
          <h1 className="text-3xl font-medium leading-snug text-navy md:text-4xl">
            {entry.title}
          </h1>
        </FadeIn>

        <FadeIn
          delay={0.1}
          className="flex max-w-2xl flex-col gap-6 text-base leading-loose text-charcoal/80 md:text-lg [&_a]:text-gold [&_a]:underline [&_h2]:mt-6 [&_h2]:font-serif-jp [&_h2]:text-2xl [&_h2]:text-navy [&_ul]:list-disc [&_ul]:pl-6"
        >
          <MDXRemote source={entry.content} />
        </FadeIn>
      </Container>
    </article>
  );
}
