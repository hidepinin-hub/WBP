import { Container } from "@/components/ui/Container";
import { FadeIn } from "@/components/motion/FadeIn";
import { HandDrawnBridge } from "@/components/ui/HandDrawnBridge";
import { DesignMotif } from "@/components/ui/DesignMotif";

type PageHeroProps = {
  eyebrow: string;
  title: string;
  lead?: string;
};

const bridgeVariants = ["cable-stayed", "arch", "suspension", "beam"] as const;

function seedSum(seed: string) {
  return seed.split("").reduce((acc, char) => acc + char.charCodeAt(0), 0);
}

function pickVariant(seed: string) {
  return bridgeVariants[seedSum(seed) % bridgeVariants.length];
}

export function PageHero({ eyebrow, title, lead }: PageHeroProps) {
  const alignRight = seedSum(eyebrow) % 2 === 0;
  return (
    <section className="relative overflow-hidden bg-navy pb-20 pt-40 text-paper md:pb-28 md:pt-48">
      <DesignMotif
        variant="blueprint-grid"
        className="pointer-events-none absolute inset-0 h-full w-full text-paper/[0.04]"
      />
      <div
        className={`pointer-events-none absolute -bottom-6 text-gold/35 ${
          alignRight ? "-right-10 md:-right-4" : "-left-10 md:-left-4"
        }`}
      >
        <HandDrawnBridge variant={pickVariant(eyebrow)} className="h-32 w-72 sm:h-36 sm:w-96 md:h-44 md:w-[30rem]" />
      </div>
      <Container className="relative flex flex-col gap-6">
        <FadeIn className="flex flex-col gap-6">
          <span className="eyebrow">{eyebrow}</span>
          <h1 className="text-balance whitespace-pre-line text-3xl font-medium leading-[1.5] tracking-[0.02em] text-paper md:text-4xl lg:text-5xl">
            {title}
          </h1>
          {lead ? (
            <p className="max-w-2xl text-balance whitespace-pre-line text-base leading-loose text-paper/70 md:text-lg">
              {lead}
            </p>
          ) : null}
        </FadeIn>
      </Container>
    </section>
  );
}
