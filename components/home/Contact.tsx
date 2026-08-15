import { Container } from "@/components/ui/Container";
import { FadeIn } from "@/components/motion/FadeIn";
import { Button } from "@/components/ui/Button";
import { HandDrawnBridge } from "@/components/ui/HandDrawnBridge";
import { DesignMotif } from "@/components/ui/DesignMotif";

export function Contact() {
  return (
    <section className="relative overflow-hidden bg-paper py-24 md:py-40">
      <div className="pointer-events-none absolute inset-x-0 top-0 flex justify-center text-navy/60">
        <HandDrawnBridge variant="arch" className="h-24 w-[32rem] md:h-28 md:w-[40rem]" />
      </div>
      <DesignMotif
        variant="connection-nodes"
        className="pointer-events-none absolute -bottom-6 -left-8 h-40 w-56 text-navy/[0.1] md:h-56 md:w-80"
      />
      <Container className="flex flex-col items-center gap-10 text-center">
        <FadeIn className="flex flex-col items-center gap-6">
          <span className="eyebrow">Contact</span>
          <h2 className="text-balance whitespace-pre-line text-3xl font-medium leading-[1.5] tracking-[0.02em] text-navy md:text-4xl lg:text-5xl">
            {"まずは、\n話すところから始めませんか。"}
          </h2>
        </FadeIn>
        <FadeIn delay={0.15} className="max-w-xl">
          <p className="text-base leading-loose text-charcoal/80 md:text-lg">
            まだ相談内容が整理されていなくても構いません。
            何が問題なのか分からない段階から、
            一緒に考えることも私たちの仕事です。
          </p>
        </FadeIn>
        <FadeIn delay={0.3} className="flex flex-wrap justify-center gap-4">
          <Button href="/contact" variant="primary">
            お問い合わせ
          </Button>
          <Button href="/contact?topic=advisory" variant="primary" className="border-navy text-navy hover:bg-navy hover:text-paper">
            顧問契約について相談する
          </Button>
        </FadeIn>
      </Container>
    </section>
  );
}
