import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/ui/PageHero";
import { Container } from "@/components/ui/Container";
import { FadeIn } from "@/components/motion/FadeIn";
import { Card } from "@/components/ui/Card";
import { ServiceStructure } from "@/components/services/ServiceStructure";
import { HandDrawnBridge } from "@/components/ui/HandDrawnBridge";
import { buildMetadata } from "@/lib/metadata";
import { services } from "@/data/services";

export const metadata: Metadata = buildMetadata({
  title: "サービス",
  description:
    "3つの専門領域から、人と企業を支える。White Bridge Partnersが提供するサービス一覧。",
  path: "/services",
});

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="What We Support"
        title={"3つの専門領域から、\n人と企業を支える。"}
        lead="仕組みを整える。人と向き合う。未来をつくる。私たちのサービスは、手続きの代行だけを目的としたものではありません。それぞれの先にある、人と企業の未来を見据えています。"
      />

      <section className="bg-paper py-24 md:py-32">
        <Container>
          <ServiceStructure />
        </Container>
      </section>

      <section className="relative overflow-hidden bg-mist py-24 md:py-32">
        <div className="pointer-events-none absolute -right-6 -bottom-6 text-navy/[0.16]">
          <HandDrawnBridge variant="beam" showAnnotation={false} className="h-32 w-64 md:h-44 md:w-[24rem]" />
        </div>
        <Container className="relative flex flex-col gap-12">
          <FadeIn className="flex flex-col gap-3">
            <span className="eyebrow">Service Index</span>
            <h2 className="text-2xl font-medium text-navy md:text-3xl">個別サービス一覧</h2>
          </FadeIn>
          <div className="grid grid-cols-1 gap-px bg-charcoal/10 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service, index) => (
              <FadeIn key={service.slug} delay={Math.min(index * 0.05, 0.4)}>
                <Link href={`/services/${service.slug}`} className="block h-full">
                  <Card className="flex h-full flex-col gap-4 border-none bg-paper hover:bg-mist">
                    <span className="font-serif-en text-xs tracking-wide2 text-gold">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <h3 className="text-lg font-medium text-navy">{service.name}</h3>
                    <p className="text-sm leading-loose text-charcoal/70">{service.summary}</p>
                  </Card>
                </Link>
              </FadeIn>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
