import type { Metadata } from "next";
import Image from "next/image";
import { PageHero } from "@/components/ui/PageHero";
import { Container } from "@/components/ui/Container";
import { FadeIn } from "@/components/motion/FadeIn";
import { HandDrawnBridge } from "@/components/ui/HandDrawnBridge";
import { JapanMap } from "@/components/ui/JapanMap";
import { JapanMapLegend } from "@/components/ui/JapanMapLegend";
import { buildMetadata } from "@/lib/metadata";
import { offices } from "@/data/offices";

export const metadata: Metadata = buildMetadata({
  title: "拠点",
  description: "一つの思想、二つの拠点。中嶋事務所(山形)とつのふり事務所(神戸)のご案内。",
  path: "/offices",
});

export default function OfficesPage() {
  return (
    <>
      <PageHero
        eyebrow="Offices"
        title={"一つの思想。\n二つの拠点。"}
        lead="拠点は異なっても、対話を通じて答えに辿り着くという姿勢は共通しています。"
      />

      <section className="bg-mist py-20 md:py-28">
        <Container className="flex flex-col items-center gap-6">
          <span className="eyebrow">Locations</span>
          <h2 className="text-center text-2xl font-medium text-navy md:text-3xl">拠点所在地</h2>
          <JapanMap className="h-auto w-full max-w-xs text-navy md:max-w-sm" />
          <JapanMapLegend />
        </Container>
      </section>

      <section className="relative overflow-hidden bg-paper py-24 md:py-32">
        <div className="pointer-events-none absolute -right-8 -bottom-6 text-navy/[0.16]">
          <HandDrawnBridge variant="suspension" showAnnotation={false} className="h-36 w-72 md:h-48 md:w-[26rem]" />
        </div>
        <Container className="relative flex flex-col gap-16">
          {offices.map((office, index) => (
            <FadeIn key={office.slug} delay={index * 0.1}>
              <div className="grid grid-cols-1 gap-10 border-t border-charcoal/10 pt-12 md:grid-cols-[1fr_1.2fr]">
                <div className="flex min-h-[160px] items-center justify-center border border-gold/30 bg-mist p-10">
                  <Image
                    src={office.logo}
                    alt={`${office.name}のロゴ`}
                    width={office.logoWidth}
                    height={office.logoHeight}
                    className="h-auto w-auto max-h-20 max-w-full md:max-h-24"
                  />
                </div>
                <div className="flex flex-col gap-6">
                  <div className="flex items-baseline justify-between gap-4">
                    <h2 className="text-2xl font-medium text-navy">{office.name}</h2>
                    <span className="font-serif-en text-sm text-gold">{office.nameEn}</span>
                  </div>
                  <dl className="flex flex-col gap-3 text-sm text-charcoal/70 md:text-base">
                    <div className="flex gap-4">
                      <dt className="w-20 shrink-0 text-charcoal/40">代表</dt>
                      <dd>
                        {office.representative}
                        <span className="ml-2 text-charcoal/50">({office.representativeRole})</span>
                      </dd>
                    </div>
                    <div className="flex gap-4">
                      <dt className="w-20 shrink-0 text-charcoal/40">所在地</dt>
                      <dd>{office.address}</dd>
                    </div>
                  </dl>
                  <ul className="flex flex-col gap-2 border-t border-charcoal/10 pt-6 text-sm leading-relaxed text-charcoal/70 md:text-base">
                    {office.features.map((feature) => (
                      <li key={feature} className="flex gap-2">
                        <span aria-hidden="true" className="mt-2 h-1 w-1 shrink-0 rounded-full bg-gold" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </FadeIn>
          ))}
          <p className="text-xs text-charcoal/40">
            ※ 拠点外観の写真が用意できましたら、事務所ロゴと差し替え・併用が可能です。
          </p>
        </Container>
      </section>
    </>
  );
}
