import { Container } from "@/components/ui/Container";
import { FadeIn } from "@/components/motion/FadeIn";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { HandDrawnBridge } from "@/components/ui/HandDrawnBridge";
import { DesignMotif } from "@/components/ui/DesignMotif";

export function Philosophy() {
  return (
    <section className="relative overflow-hidden bg-mist py-24 md:py-40">
      <DesignMotif
        variant="blueprint-grid"
        className="pointer-events-none absolute inset-0 h-full w-full text-navy/[0.05]"
      />
      <div className="pointer-events-none absolute -bottom-10 -left-10 text-navy/[0.16]">
        <HandDrawnBridge variant="beam" className="h-44 w-80 md:h-60 md:w-[32rem]" />
      </div>
      <Container className="flex flex-col gap-14">
        <SectionHeading eyebrow="Philosophy" title={"信頼をつむぎ、\n未来をともに。"} align="left" />
        <FadeIn delay={0.15} className="grid gap-8 md:grid-cols-2 md:gap-16">
          <div className="flex flex-col gap-6 text-base leading-loose text-charcoal/80 md:text-lg">
            <p>
              企業には、それぞれの歴史があり、
              そこで働く人の想いがあり、
              目指す未来があります。
            </p>
            <p>
              だからこそ、すべての企業に当てはまる
              ひとつの「正解」があるとは、私たちは考えていません。
            </p>
            <p>
              経営と現場。
              企業と従業員。
              制度と想い。
            </p>
          </div>
          <div className="flex flex-col gap-6 text-base leading-loose text-charcoal/80 md:text-lg">
            <p>
              その「あいだ」に立ち、
              まずは声を聴き、対話を重ねる。
            </p>
            <p>
              専門家として一方的に答えを示すのではなく、
              その企業の中にある答えに、ともに辿り着く。
            </p>
            <p>
              一つひとつの対話から信頼をつむぎ、
              その企業らしい未来へ、ともに歩んでいく。
              それが、私たちの変わらない姿勢です。
            </p>
          </div>
        </FadeIn>
      </Container>
    </section>
  );
}
