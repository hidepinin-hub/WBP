import { Container } from "@/components/ui/Container";
import { FadeIn } from "@/components/motion/FadeIn";
import { Button } from "@/components/ui/Button";
import { HandDrawnBridge } from "@/components/ui/HandDrawnBridge";
import { DesignMotif } from "@/components/ui/DesignMotif";

export function Recruit() {
  return (
    <section className="relative overflow-hidden bg-navy py-24 text-paper md:py-40">
      <div className="pointer-events-none absolute -left-10 -top-10 text-gold/30">
        <HandDrawnBridge variant="suspension" showAnnotation={false} className="h-40 w-72 md:h-52 md:w-[28rem]" />
      </div>
      <DesignMotif
        variant="stacked-blocks"
        className="pointer-events-none absolute -bottom-4 -right-8 h-40 w-56 text-gold/20 md:h-56 md:w-80"
      />
      <Container className="relative flex flex-col items-start gap-10">
        <FadeIn className="flex flex-col gap-6">
          <span className="eyebrow">Recruit</span>
          <h2 className="text-balance whitespace-pre-line text-3xl font-medium leading-[1.5] tracking-[0.02em] text-paper md:text-4xl lg:text-5xl">
            {"社労士として、\n自分らしいキャリアを。"}
          </h2>
        </FadeIn>
        <FadeIn delay={0.15} className="flex max-w-2xl flex-col gap-6 text-base leading-loose text-paper/70 md:text-lg">
          <p>目指すキャリアは、人それぞれでいい。</p>
          <p>
            ガンガン働いて経験を積みたい人も、家庭を大切にしながら働き続けたい人も、
            いつか自分の事務所を持ちたい人も。
          </p>
          <p>社会保険労務士として長く活躍できる環境を、一人ひとりに合わせてつくっていきます。</p>
        </FadeIn>
        <FadeIn delay={0.3}>
          <Button href="/recruit" variant="ghost">
            採用情報を見る
          </Button>
        </FadeIn>
      </Container>
    </section>
  );
}
