import { Container } from "@/components/ui/Container";
import { FadeIn } from "@/components/motion/FadeIn";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { HandDrawnBridge } from "@/components/ui/HandDrawnBridge";
import { DesignMotif } from "@/components/ui/DesignMotif";

export function Purpose() {
  return (
    <section className="relative overflow-hidden bg-paper py-24 md:py-40">
      <DesignMotif
        variant="connection-nodes"
        className="pointer-events-none absolute -right-10 -top-8 h-48 w-64 text-navy/[0.08] md:h-64 md:w-96"
      />
      <div className="pointer-events-none absolute -bottom-10 -left-10 text-navy/[0.16]">
        <HandDrawnBridge variant="arch" showAnnotation={false} className="h-40 w-72 md:h-52 md:w-[28rem]" />
      </div>
      <Container className="relative flex flex-col gap-14">
        <SectionHeading eyebrow="Purpose" title={"人と企業の可能性を、\n社会の力へ。"} align="left" />

        <FadeIn delay={0.15} className="grid gap-8 md:grid-cols-2 md:gap-16">
          <div className="flex flex-col gap-6 text-base leading-loose text-charcoal/80 md:text-lg">
            <p>
              私たちは、人が持つ可能性と、企業が持つ可能性には、
              その組織の中だけにとどまらない力があると考えています。
            </p>
            <p>
              一人ひとりが自分らしく力を発揮することが、企業の成長につながる。
              企業が成長し、新しい価値を生み出すことが、地域や社会をより豊かにしていく。
              そして、より良い社会が、また人と企業の新たな可能性を育んでいく。
            </p>
          </div>
          <div className="flex flex-col gap-8">
            <p className="whitespace-pre-line text-lg font-medium leading-[1.9] text-navy md:text-xl">
              {"人から企業へ。\n企業から社会へ。\nそして、社会から、また人へ。"}
            </p>
            <div className="flex flex-col gap-6 text-base leading-loose text-charcoal/80 md:text-lg">
              <p>私たちが目指すのは、そんな可能性が循環する社会です。</p>
              <p>
                社会保険労務士という専門性を礎に、人と企業の「あいだ」に立ち、
                対話を通じて、それぞれが持つ力を引き出し、つないでいく。
              </p>
            </div>
          </div>
        </FadeIn>

        <FadeIn delay={0.25} className="border-t border-gold/30 pt-10 text-center">
          <p className="mx-auto max-w-2xl text-xl font-medium leading-[1.7] text-navy md:text-2xl">
            人と企業の可能性を、社会の力へ。
          </p>
          <p className="mx-auto mt-4 max-w-xl text-sm leading-loose text-charcoal/60 md:text-base">
            そのための橋をかけることが、ホワイトブリッジパートナーズの存在意義です。
          </p>
        </FadeIn>
      </Container>
    </section>
  );
}
