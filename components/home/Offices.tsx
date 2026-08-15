import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { FadeIn } from "@/components/motion/FadeIn";
import { HandDrawnBridge } from "@/components/ui/HandDrawnBridge";
import { DesignMotif } from "@/components/ui/DesignMotif";
import { JapanMap } from "@/components/ui/JapanMap";
import { JapanMapLegend } from "@/components/ui/JapanMapLegend";
import { offices } from "@/data/offices";

export function Offices() {
  return (
    <section className="relative overflow-hidden bg-paper py-24 md:py-40">
      <div className="pointer-events-none absolute -bottom-8 -left-6 text-navy/[0.16]">
        <HandDrawnBridge variant="suspension" showAnnotation={false} className="h-36 w-72 md:h-48 md:w-[26rem]" />
      </div>
      <DesignMotif
        variant="connection-nodes"
        className="pointer-events-none absolute -right-10 top-4 h-48 w-64 text-navy/[0.12] md:h-64 md:w-96"
      />
      <Container className="relative flex flex-col gap-16">
        <div className="flex flex-col gap-10 md:flex-row md:items-center md:justify-between md:gap-16">
          <SectionHeading eyebrow="Offices" title={"一つの思想。\n二つの拠点。"} align="left" />
          <FadeIn delay={0.15} className="mx-auto flex w-full max-w-[260px] shrink-0 flex-col gap-4 md:mx-0">
            <JapanMap className="h-auto w-full text-navy" />
            <JapanMapLegend />
          </FadeIn>
        </div>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
          {offices.map((office, index) => (
            <FadeIn key={office.slug} delay={index * 0.1}>
              <div className="flex h-full flex-col items-start gap-6 border border-charcoal/10 p-10">
                <Image
                  src={office.logo}
                  alt={`${office.name}のロゴ`}
                  width={office.logoWidth}
                  height={office.logoHeight}
                  className="h-auto w-auto max-h-10 max-w-full shrink-0"
                />
                <div className="flex items-baseline justify-between gap-4">
                  <h3 className="text-xl font-medium text-navy">{office.name}</h3>
                  <span className="font-serif-en text-sm text-gold">{office.nameEn}</span>
                </div>
                <dl className="flex flex-col gap-2 text-sm text-charcoal/70">
                  <div className="flex gap-3">
                    <dt className="w-16 shrink-0 text-charcoal/40">代表</dt>
                    <dd>
                      {office.representative}
                      <span className="ml-2 text-charcoal/50">({office.representativeRole})</span>
                    </dd>
                  </div>
                  <div className="flex gap-3">
                    <dt className="w-16 shrink-0 text-charcoal/40">所在地</dt>
                    <dd>{office.address}</dd>
                  </div>
                </dl>
                <ul className="flex flex-col gap-2 border-t border-charcoal/10 pt-6 text-sm leading-relaxed text-charcoal/70">
                  {office.features.map((feature) => (
                    <li key={feature} className="flex gap-2">
                      <span aria-hidden="true" className="mt-2 h-1 w-1 shrink-0 rounded-full bg-gold" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            </FadeIn>
          ))}
        </div>
      </Container>
    </section>
  );
}
