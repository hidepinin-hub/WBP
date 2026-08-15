import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { FadeIn } from "@/components/motion/FadeIn";
import { Button } from "@/components/ui/Button";
import { ServiceStructure } from "@/components/services/ServiceStructure";
import { HandDrawnBridge } from "@/components/ui/HandDrawnBridge";
import { DesignMotif } from "@/components/ui/DesignMotif";

export function Services() {
  return (
    <section className="relative overflow-hidden bg-paper py-24 md:py-40">
      <div className="pointer-events-none absolute -right-6 top-0 text-navy/[0.16]">
        <HandDrawnBridge variant="cable-stayed" showAnnotation={false} className="h-36 w-72 md:h-48 md:w-[26rem]" />
      </div>
      <DesignMotif
        variant="stacked-blocks"
        className="pointer-events-none absolute -bottom-6 -left-8 h-40 w-56 text-gold/25 md:h-56 md:w-80"
      />
      <Container className="relative flex flex-col gap-16">
        <SectionHeading
          eyebrow="What We Support"
          title={"3つの専門領域から、\n人と企業を支える。"}
          lead="仕組みを整える。人と向き合う。未来をつくる。"
          align="left"
        />

        <ServiceStructure />

        <FadeIn>
          <Button href="/services" variant="primary">
            サービス一覧を見る
          </Button>
        </FadeIn>
      </Container>
    </section>
  );
}
