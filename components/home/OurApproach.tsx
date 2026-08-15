import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { FadeIn } from "@/components/motion/FadeIn";
import { DesignMotif } from "@/components/ui/DesignMotif";

const pillars = [
  {
    number: "01",
    en: "Listen",
    title: "答えを、決めつけない。",
    body: "答えは、経営者や組織の中にある。だからこそ、私たちは、専門家としての正しさを一方的に押しつけるのではなく、まず、その声に耳を傾けます。",
  },
  {
    number: "02",
    en: "Dialogue",
    title: "対話から、解決をつくる。",
    body: "立場が違えば、見えている景色も違います。だからこそ、それぞれの考えや想いを理解し、専門性と対話を掛け合わせながら、その企業にとって納得できる解決を目指します。",
  },
  {
    number: "03",
    en: "Bridge",
    title: "その先へ、橋をかける。",
    body: "人と人。企業と従業員。制度と想い。そして、人と企業の可能性を、社会へ。その「あいだ」に立ち、新しい可能性へとつながる橋をかけます。",
  },
];

export function OurApproach() {
  return (
    <section className="relative overflow-hidden bg-paper py-24 md:py-40">
      <DesignMotif
        variant="connection-nodes"
        className="pointer-events-none absolute -right-12 -top-6 h-48 w-64 text-navy/[0.08] md:h-64 md:w-96"
      />
      <Container className="relative flex flex-col gap-16">
        <SectionHeading
          eyebrow="Our Approach"
          title={"私たちが大切にする、\n3つのこと。"}
          align="left"
        />

        <div className="grid grid-cols-1 gap-px bg-charcoal/10 md:grid-cols-3">
          {pillars.map((pillar, index) => (
            <FadeIn key={pillar.en} delay={Math.min(index * 0.1, 0.3)}>
              <div className="flex h-full flex-col gap-5 bg-paper p-10">
                <span className="font-serif-en text-xs tracking-wide2 text-gold">{pillar.number}</span>
                <h3 className="font-serif-en text-2xl tracking-wide2 text-navy md:text-3xl">
                  {pillar.en.toUpperCase()}
                </h3>
                <span className="h-px w-10 bg-gold" aria-hidden="true" />
                <h4 className="text-lg font-medium text-navy">{pillar.title}</h4>
                <p className="text-sm leading-loose text-charcoal/70 md:text-base">{pillar.body}</p>
              </div>
            </FadeIn>
          ))}
        </div>
      </Container>
    </section>
  );
}
