import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { Container } from "@/components/ui/Container";
import { FadeIn } from "@/components/motion/FadeIn";
import { HandDrawnBridge } from "@/components/ui/HandDrawnBridge";
import { buildMetadata } from "@/lib/metadata";
import { siteConfig } from "@/data/site";

export const metadata: Metadata = buildMetadata({
  title: "私たちについて",
  description:
    "社会保険労務士法人ホワイトブリッジパートナーズの法人概要と、White Bridge Partnersという名称に込めた想い。",
  path: "/about",
});

const facts = [
  { label: "法人名", value: siteConfig.nameJa },
  { label: "英文名称", value: siteConfig.nameEn },
  { label: "法人代表", value: "中嶋 英統" },
  { label: "設立", value: siteConfig.establishedOnDisplay },
  { label: "本部所在地", value: siteConfig.headOfficeAddress },
  { label: "メールアドレス", value: siteConfig.email },
  { label: "法人番号", value: siteConfig.corporateNumber },
  { label: "拠点", value: "中嶋事務所(山形) / つのふり事務所(神戸)" },
  { label: "業務内容", value: "労務顧問、社会保険・労働保険手続、給与計算 ほか" },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About"
        title={"私たちについて"}
        lead="White Bridge Partnersという名前には、私たち社会保険労務士としての使命と想いが込められています。"
      />

      <section className="relative overflow-hidden bg-paper py-24 md:py-32">
        <div className="pointer-events-none absolute -bottom-8 -right-6 text-navy/[0.16]">
          <HandDrawnBridge variant="cable-stayed" showAnnotation={false} className="h-36 w-72 md:h-48 md:w-[26rem]" />
        </div>
        <Container className="relative flex flex-col gap-24">
          <FadeIn className="flex flex-col gap-8">
            <h2 className="text-2xl font-medium text-navy md:text-3xl">
              名称の由来
            </h2>
            <div className="flex flex-col gap-6 text-base leading-loose text-charcoal/80 md:text-lg">
              <p>
                私たちは、「人と人」「企業と従業員」「経営と現場」「制度と想い」「現在と未来」など、
                さまざまな“あいだ”に立ち、対話と信頼をもとに橋をかける存在でありたいと考えています。
              </p>
              <p>
                私たちが目指すのは、まだ道がないところに橋をかけ、新たな可能性を拓くことです。
              </p>
              <p>
                「White」は、まだ何色にも染まっていない、公正で誠実な姿勢を象徴しています。
                最初は白い橋でも、その企業と関わり、対話を重ねる中で、その会社らしい色に染まっていく。
              </p>
              <p>
                その企業らしい未来へ続く橋を、ともに架けたい。それが、White Bridge Partnersという名前に込めた願いです。
              </p>
            </div>
          </FadeIn>

          <FadeIn delay={0.1} className="flex flex-col gap-8">
            <h2 className="text-2xl font-medium text-navy md:text-3xl">法人概要</h2>
            <dl className="grid grid-cols-1 divide-y divide-charcoal/10 border-t border-charcoal/10 text-sm md:text-base">
              {facts.map((fact) => (
                <div key={fact.label} className="grid grid-cols-1 gap-2 py-5 sm:grid-cols-[10rem_1fr]">
                  <dt className="text-charcoal/50">{fact.label}</dt>
                  <dd className="text-charcoal/90">{fact.value}</dd>
                </div>
              ))}
            </dl>
          </FadeIn>
        </Container>
      </section>
    </>
  );
}
