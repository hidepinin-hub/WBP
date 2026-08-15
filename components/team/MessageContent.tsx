import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { FadeIn } from "@/components/motion/FadeIn";
import { HandDrawnBridge } from "@/components/ui/HandDrawnBridge";
import type { TeamMember } from "@/data/team";

export function MessageContent({ member }: { member: TeamMember }) {
  return (
    <section className="relative overflow-hidden bg-paper py-24 md:py-32">
      <div className="pointer-events-none absolute -left-10 -top-6 text-navy/[0.16]">
        <HandDrawnBridge variant="cable-stayed" showAnnotation={false} className="h-36 w-72 md:h-48 md:w-[26rem]" />
      </div>
      <Container className="relative grid grid-cols-1 gap-16 md:grid-cols-[1fr_2fr] md:gap-20">
        <FadeIn className="flex flex-col gap-8">
          {member.photo ? (
            <div className="relative aspect-[4/5] w-full max-w-xs overflow-hidden bg-mist">
              <Image
                src={member.photo}
                alt={member.name}
                fill
                sizes="(min-width: 768px) 320px, 60vw"
                className="object-cover object-top"
                priority
              />
            </div>
          ) : (
            <div className="flex h-24 w-24 items-center justify-center rounded-full border border-gold/60">
              <span className="h-2.5 w-2.5 rounded-full bg-gold" />
            </div>
          )}

          <div className="flex flex-col gap-1">
            <span className="eyebrow">{member.roleEn}</span>
            <h2 className="text-xl font-medium text-navy">{member.name}</h2>
            <span className="text-sm text-charcoal/60">{member.title}</span>
            <span className="text-sm text-charcoal/50">{member.office}</span>
          </div>

          {member.qualifications.length > 0 ? (
            <div className="flex flex-col gap-3 border-t border-charcoal/10 pt-6">
              <span className="text-xs tracking-wide2 text-charcoal/40">QUALIFICATIONS</span>
              <div className="flex flex-wrap gap-2">
                {member.qualifications.map((qualification) => (
                  <span
                    key={qualification}
                    className="border border-gold/40 px-3 py-1 text-xs text-charcoal/70"
                  >
                    {qualification}
                  </span>
                ))}
              </div>
              {member.examPasses.length > 0 ? (
                <p className="text-xs leading-relaxed text-charcoal/50">
                  試験合格: {member.examPasses.join(" / ")}
                </p>
              ) : null}
            </div>
          ) : null}

          <div className="flex flex-col gap-2 border-t border-charcoal/10 pt-6">
            <span className="text-xs tracking-wide2 text-charcoal/40">CAREER</span>
            <ul className="flex flex-col gap-2 text-sm leading-relaxed text-charcoal/70">
              {member.career.map((item) => (
                <li key={item} className="flex gap-2">
                  <span aria-hidden="true" className="mt-2 h-1 w-1 shrink-0 rounded-full bg-gold" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </FadeIn>

        <FadeIn delay={0.15} className="flex flex-col gap-8">
          <p className="text-xl font-medium leading-relaxed text-navy md:text-2xl">
            {member.messageLead}
          </p>
          <div className="flex flex-col gap-6 text-base leading-loose text-charcoal/80 md:text-lg">
            {member.message.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </FadeIn>
      </Container>
    </section>
  );
}
