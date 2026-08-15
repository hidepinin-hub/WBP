import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHero } from "@/components/ui/PageHero";
import { Container } from "@/components/ui/Container";
import { FadeIn } from "@/components/motion/FadeIn";
import { Button } from "@/components/ui/Button";
import { HandDrawnBridge } from "@/components/ui/HandDrawnBridge";
import { buildMetadata } from "@/lib/metadata";
import { services } from "@/data/services";

const bridgeVariants = ["cable-stayed", "arch", "suspension", "beam"] as const;

type PageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = services.find((item) => item.slug === slug);
  if (!service) return {};

  return buildMetadata({
    title: service.name,
    description: service.summary,
    path: `/services/${slug}`,
  });
}

export default async function ServiceDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const index = services.findIndex((item) => item.slug === slug);
  const service = services[index];

  if (!service) {
    notFound();
  }

  return (
    <>
      <PageHero eyebrow={`Services / ${service.nameEn}`} title={service.name} lead={service.summary} />

      <section className="relative overflow-hidden bg-paper py-24 md:py-32">
        <div className="pointer-events-none absolute -left-8 -bottom-6 text-navy/[0.16]">
          <HandDrawnBridge
            variant={bridgeVariants[index % bridgeVariants.length]}
            showAnnotation={false}
            className="h-36 w-72 md:h-48 md:w-[26rem]"
          />
        </div>
        <Container className="relative flex flex-col gap-16">
          <FadeIn className="flex max-w-2xl flex-col gap-6 text-base leading-loose text-charcoal/80 md:text-lg">
            {service.description.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </FadeIn>

          <FadeIn delay={0.15}>
            <Button href="/contact">このサービスについて相談する</Button>
          </FadeIn>

          <div className="flex flex-col gap-6 border-t border-charcoal/10 pt-12">
            <span className="text-xs tracking-wide2 text-charcoal/40">OTHER SERVICES</span>
            <div className="flex flex-wrap gap-3">
              {services
                .filter((item) => item.slug !== service.slug)
                .slice(0, 4)
                .map((item) => (
                  <Link
                    key={item.slug}
                    href={`/services/${item.slug}`}
                    className="border border-charcoal/10 px-4 py-2 text-sm text-charcoal/70 transition-colors duration-300 hover:border-gold hover:text-gold"
                  >
                    {item.name}
                  </Link>
                ))}
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
