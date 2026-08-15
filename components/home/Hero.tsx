import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { FadeIn } from "@/components/motion/FadeIn";
import { LineDraw } from "@/components/motion/LineDraw";
import { HandDrawnBridge } from "@/components/ui/HandDrawnBridge";

export function Hero() {
  return (
    <section className="relative flex min-h-[100svh] items-center overflow-hidden bg-navy text-paper">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-b from-navy via-navy-light to-navy" />

        {/* grand-scale bridge photography — faint behind the text on the left, growing sharper
            toward the right where there's no copy to compete with */}
        <div className="absolute inset-0">
          <Image
            src="/hero/sydney-harbour-bridge.jpg"
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover opacity-90 [-webkit-mask-image:linear-gradient(to_right,rgba(0,0,0,0.08)_0%,rgba(0,0,0,0.3)_40%,rgba(0,0,0,0.75)_70%,rgba(0,0,0,1)_100%)] [mask-image:linear-gradient(to_right,rgba(0,0,0,0.08)_0%,rgba(0,0,0,0.3)_40%,rgba(0,0,0,0.75)_70%,rgba(0,0,0,1)_100%)]"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-navy/70 via-navy/45 to-navy/15" />
          <div className="absolute inset-0 bg-gradient-to-b from-navy via-navy/40 to-navy" />
        </div>

        <div
          className="absolute -left-1/4 top-1/3 h-[60vw] w-[60vw] rounded-full opacity-30 blur-3xl"
          style={{
            background:
              "radial-gradient(circle, rgba(183,154,91,0.35) 0%, rgba(183,154,91,0) 70%)",
          }}
        />
        <div
          className="absolute -right-1/4 bottom-0 h-[50vw] w-[50vw] rounded-full opacity-20 blur-3xl"
          style={{
            background:
              "radial-gradient(circle, rgba(245,245,243,0.25) 0%, rgba(245,245,243,0) 70%)",
          }}
        />
        <LineDraw
          path="M-50,420 C 250,120 550,520 850,220 C 1000,80 1150,180 1250,120"
          width={1280}
          height={600}
          strokeWidth={1}
          duration={2.8}
          className="absolute inset-0 h-full w-full opacity-60"
        />
        <HandDrawnBridge className="absolute inset-x-0 bottom-0 h-32 w-full text-gold/70 sm:h-40 md:h-48" />
      </div>

      <Container className="relative z-10 flex flex-col gap-12 pb-24 pt-40">
        <FadeIn delay={0.1} className="flex flex-col gap-3">
          <span className="eyebrow text-gold">White Bridge Partners</span>
          <p className="font-sans-jp text-sm tracking-wide2 text-paper/70">
            社会保険労務士法人ホワイトブリッジパートナーズ
          </p>
        </FadeIn>

        <FadeIn delay={0.2}>
          <p className="font-serif-en text-sm tracking-wide2 text-gold md:text-base">
            信頼をつむぎ、未来をともに。
          </p>
        </FadeIn>

        <FadeIn delay={0.25}>
          <h1 className="whitespace-pre-line font-serif-jp text-4xl font-medium leading-[1.5] tracking-[0.02em] text-paper sm:text-5xl md:text-6xl lg:text-[4rem] lg:leading-[1.45]">
            {"答えのない問いに向き合い、\n未来へ橋をかける。"}
          </h1>
        </FadeIn>

        <FadeIn delay={0.4}>
          <p className="max-w-xl whitespace-pre-line text-base leading-loose text-paper/70 md:text-lg">
            {"答えは、いつも経営者と組織の中にある。\n私たちは、対話を通じてその答えに辿り着く伴走者です。"}
          </p>
        </FadeIn>

        <FadeIn delay={0.55} className="flex flex-wrap gap-4 pt-4">
          <Button href="/about" variant="primary" className="border-gold text-paper hover:bg-gold hover:text-navy hover:border-gold">
            私たちについて
          </Button>
          <Button href="/contact" variant="ghost">
            ご相談はこちら
          </Button>
        </FadeIn>
      </Container>

      <div className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-paper/40 md:flex">
        <span className="text-[10px] tracking-wide3">SCROLL</span>
        <span className="h-10 w-px bg-paper/30" />
      </div>
    </section>
  );
}
