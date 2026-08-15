import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { FadeIn } from "@/components/motion/FadeIn";
import { HandDrawnBridge } from "@/components/ui/HandDrawnBridge";
import { DesignMotif } from "@/components/ui/DesignMotif";
import { teamMembers } from "@/data/team";

const links: Record<string, string> = {
  representative: "/message",
  "kobe-representative": "/kobe-message",
};

export function Representatives() {
  return (
    <section className="relative overflow-hidden bg-mist py-24 md:py-40">
      <div className="pointer-events-none absolute -bottom-8 -right-6 text-navy/[0.16]">
        <HandDrawnBridge variant="cable-stayed" showAnnotation={false} className="h-36 w-72 md:h-48 md:w-[26rem]" />
      </div>
      <DesignMotif
        variant="connection-nodes"
        className="pointer-events-none absolute -left-10 top-0 h-48 w-64 text-gold/20 md:h-64 md:w-96"
      />
      <Container className="relative flex flex-col gap-16">
        <SectionHeading
          eyebrow="Representatives"
          title={"同じ思想を、\n異なる経験から。"}
          align="left"
        />

        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 md:gap-10">
          {teamMembers.map((member, index) => (
            <FadeIn key={member.slug} delay={index * 0.1}>
              <Link
                href={links[member.slug] ?? "/team"}
                className="group flex h-full flex-col gap-6 border border-charcoal/10 bg-paper p-10 transition-colors duration-500 hover:border-gold/60"
              >
                {member.photo ? (
                  <div className="relative h-20 w-20 overflow-hidden rounded-full border border-gold/60">
                    <Image
                      src={member.photo}
                      alt={member.name}
                      fill
                      sizes="80px"
                      className="object-cover object-top"
                    />
                  </div>
                ) : (
                  <div className="flex h-20 w-20 items-center justify-center rounded-full border border-gold/60">
                    <span className="h-2 w-2 rounded-full bg-gold" />
                  </div>
                )}
                <div className="flex flex-col gap-1">
                  <span className="eyebrow">{member.roleEn}</span>
                  <h3 className="text-xl font-medium text-navy">{member.name}</h3>
                  <span className="text-sm text-charcoal/60">{member.role}</span>
                  <span className="text-sm text-charcoal/50">{member.office}</span>
                </div>
                <p className="text-sm leading-loose text-charcoal/70">{member.messageLead}</p>
                <span className="mt-auto inline-flex items-center gap-2 text-sm tracking-wide2 text-gold">
                  メッセージを読む
                  <span
                    aria-hidden="true"
                    className="inline-block h-px w-6 bg-current transition-all duration-500 ease-bridge group-hover:w-10"
                  />
                </span>
              </Link>
            </FadeIn>
          ))}
        </div>
      </Container>
    </section>
  );
}
