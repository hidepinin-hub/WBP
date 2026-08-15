import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { Container } from "@/components/ui/Container";
import { FadeIn } from "@/components/motion/FadeIn";
import { HandDrawnBridge } from "@/components/ui/HandDrawnBridge";
import { DesignMotif } from "@/components/ui/DesignMotif";
import { OurApproach } from "@/components/home/OurApproach";
import { Button } from "@/components/ui/Button";
import { buildMetadata } from "@/lib/metadata";

export const metadata: Metadata = buildMetadata({
  title: "理念",
  description:
    "信頼をつむぎ、未来をともに。答えのない問いに向き合い、未来へ橋をかける。White Bridge Partnersの理念。",
  path: "/philosophy",
});

export default function PhilosophyPage() {
  return (
    <>
      <PageHero
        eyebrow="Philosophy"
        title={"信頼をつむぎ、\n未来をともに。"}
        lead="企業には、それぞれの歴史があり、そこで働く人の想いがあり、目指す未来があります。"
      />

      <section className="relative overflow-hidden bg-paper py-24 md:py-32">
        <DesignMotif
          variant="blueprint-grid"
          className="pointer-events-none absolute inset-0 h-full w-full text-navy/[0.05]"
        />
        <Container className="relative mx-auto flex max-w-3xl flex-col gap-6 text-base leading-loose text-charcoal/80 md:text-lg">
          <FadeIn>
            <p>
              だからこそ、すべての企業に当てはまるひとつの「正解」があるとは、私たちは考えていません。
            </p>
          </FadeIn>
          <FadeIn delay={0.1}>
            <p>
              私たちが向き合うのは、法令や制度だけでは答えを出すことのできない、人と組織に関わるさまざまな問いです。
            </p>
          </FadeIn>
        </Container>
      </section>

      <section className="relative overflow-hidden bg-mist py-24 md:py-32">
        <div className="pointer-events-none absolute -right-10 -top-6 text-navy/[0.14]">
          <HandDrawnBridge variant="arch" showAnnotation={false} className="h-36 w-72 md:h-48 md:w-[26rem]" />
        </div>
        <Container className="relative mx-auto flex max-w-3xl flex-col gap-8">
          <h2 className="text-balance text-2xl font-medium leading-[1.5] text-navy md:text-3xl">
            答えは、組織の中にある。
          </h2>
          <div className="flex flex-col gap-6 text-base leading-loose text-charcoal/80 md:text-lg">
            <p>
              経営者の考え。働く人の想い。会社が歩んできた歴史。これから目指したい未来。
            </p>
            <p>
              そこにあるものを丁寧に紐解いていくことで、その企業だからこそ辿り着ける答えがあると、私たちは考えています。
            </p>
            <p>
              だから私たちは、専門家として答えを一方的に示すのではなく、まず聴き、ともに考えることから始めます。
            </p>
          </div>
        </Container>
      </section>

      <section className="relative overflow-hidden bg-paper py-24 md:py-32">
        <div className="pointer-events-none absolute -left-10 bottom-0 text-navy/[0.14]">
          <HandDrawnBridge variant="cable-stayed" showAnnotation={false} className="h-36 w-72 md:h-48 md:w-[26rem]" />
        </div>
        <Container className="relative mx-auto flex max-w-3xl flex-col gap-8">
          <h2 className="text-balance text-2xl font-medium leading-[1.5] text-navy md:text-3xl">
            対話から、解決をつくる。
          </h2>
          <div className="flex flex-col gap-6 text-base leading-loose text-charcoal/80 md:text-lg">
            <p>
              企業と従業員。経営と現場。制度と想い。立場が違えば、見えている景色も違います。
            </p>
            <p>私たちは、その「あいだ」に立ち、それぞれの声に耳を傾けます。</p>
            <p>
              法律や制度という専門性を礎にしながら、対話を重ね、その企業にとって納得できる解決をともに探していきます。
            </p>
          </div>
        </Container>
      </section>

      <section className="relative overflow-hidden bg-navy py-24 text-paper md:py-32">
        <div className="pointer-events-none absolute inset-x-0 bottom-0 text-gold/70">
          <HandDrawnBridge variant="suspension" className="h-32 w-full md:h-40" />
        </div>
        <Container className="relative mx-auto flex max-w-3xl flex-col gap-8">
          <h2 className="text-balance text-2xl font-medium leading-[1.5] text-paper md:text-3xl">
            答えのない問いに向き合い、未来へ橋をかける。
          </h2>
          <div className="flex flex-col gap-6 text-base leading-loose text-paper/70 md:text-lg">
            <p>
              法令や制度だけでは、答えを出せないことがあります。正しさだけでは、人が動かないこともあります。
            </p>
            <p>そして、企業経営には、まだ誰も答えを持っていない問いがあります。そんなとき、私たちは拙速に答えを出しません。</p>
            <p>
              経営者の声を聴き、働く人の想いを知り、組織が歩んできた背景を理解する。対話を重ねることで、その組織の中にある答えを、ともに探していきます。
            </p>
            <p>
              道が見えないのなら、その先へ進むための橋をかける。White Bridge Partnersは、その「あいだ」に立つパートナーであり続けます。
            </p>
          </div>
        </Container>
      </section>

      <OurApproach />

      <section className="bg-mist py-20 md:py-28">
        <Container className="flex flex-col items-center gap-6 text-center">
          <p className="max-w-xl text-base leading-loose text-charcoal/70 md:text-lg">
            答えのない問いに向き合い、未来へ橋をかける。まずは、私たちの取り組みをご覧ください。
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Button href="/services">サービスを見る</Button>
            <Button href="/contact" variant="primary" className="border-navy hover:border-navy">
              お問い合わせ
            </Button>
          </div>
        </Container>
      </section>
    </>
  );
}
