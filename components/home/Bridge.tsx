import { Container } from "@/components/ui/Container";
import { FadeIn } from "@/components/motion/FadeIn";
import { HandDrawnBridge } from "@/components/ui/HandDrawnBridge";

export function Bridge() {
  return (
    <section className="relative overflow-hidden bg-navy py-24 text-paper md:py-40">
      <div className="pointer-events-none absolute inset-x-0 bottom-0 text-gold/85">
        <HandDrawnBridge variant="suspension" className="h-36 w-full md:h-44" />
      </div>
      <Container className="relative flex flex-col gap-14">
        <FadeIn className="flex flex-col gap-6">
          <span className="eyebrow">Brand Message</span>
          <h2 className="max-w-2xl whitespace-pre-line text-3xl font-medium leading-[1.5] tracking-[0.02em] text-paper md:text-4xl lg:text-5xl">
            {"答えのない問いに向き合い、\n未来へ橋をかける。"}
          </h2>
        </FadeIn>
        <FadeIn delay={0.15} className="grid gap-8 md:grid-cols-2 md:gap-16">
          <div className="flex flex-col gap-6 text-base leading-loose text-paper/70 md:text-lg">
            <p>
              法令や制度だけでは、
              答えを出せないことがあります。
              正しさだけでは、人が動かないこともあります。
            </p>
            <p>
              そして、企業経営には、
              まだ誰も答えを持っていない問いがあります。
              そんなとき、私たちは拙速に答えを出しません。
            </p>
          </div>
          <div className="flex flex-col gap-6 text-base leading-loose text-paper/70 md:text-lg">
            <p>
              経営者の声を聴き、働く人の想いを知り、
              組織が歩んできた背景を理解する。
            </p>
            <p>
              対話を重ねることで、
              その組織の中にある答えを、ともに探していきます。
            </p>
          </div>
        </FadeIn>

        <FadeIn delay={0.2} className="border-t border-paper/15 pt-10 text-center">
          <p className="mx-auto max-w-2xl whitespace-pre-line text-lg font-medium leading-[1.9] text-paper md:text-xl">
            {"人と人を。\n企業と従業員を。\n制度と想いを。\nそして、現在と未来を。"}
          </p>
          <p className="mx-auto mt-6 max-w-xl text-base leading-loose text-paper/70 md:text-lg">
            道が見えないのなら、その先へ進むための橋をかける。
            White Bridge Partnersは、その「あいだ」に立つパートナーであり続けます。
          </p>
        </FadeIn>

        <FadeIn delay={0.3} className="border-t border-paper/15 pt-14">
          <div className="mx-auto flex max-w-2xl flex-col items-center gap-6 text-center">
            <p className="text-base leading-loose text-paper/70 md:text-lg">
              制度を整えるだけでもない。問題を解決するだけでもない。
              人が持つ力を企業へ。企業が生み出す価値を社会へ。
              そして、その社会が、また新しい人と企業の可能性を育んでいく。
            </p>
            <p className="text-base leading-loose text-paper/70 md:text-lg">
              その循環の「あいだ」に立ち、信頼をつむぎ、対話を重ね、
              まだ道のないところに橋をかける。
            </p>
            <span className="font-serif-en text-lg tracking-wide2 text-gold md:text-xl">
              信頼をつむぎ、未来をともに。
            </span>
            <p className="text-sm tracking-wide2 text-paper/50">
              社会保険労務士法人 ホワイトブリッジパートナーズ
            </p>
          </div>
        </FadeIn>
      </Container>
    </section>
  );
}
