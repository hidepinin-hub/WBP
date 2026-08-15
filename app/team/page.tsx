import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PageHero } from "@/components/ui/PageHero";
import { Container } from "@/components/ui/Container";
import { FadeIn } from "@/components/motion/FadeIn";
import { HandDrawnBridge } from "@/components/ui/HandDrawnBridge";
import { buildMetadata } from "@/lib/metadata";
import { teamMembers } from "@/data/team";

export const metadata: Metadata = buildMetadata({
  title: "代表紹介",
  description: "同じ思想を、異なる経験から。White Bridge Partners 代表2名のご紹介。",
  path: "/team",
});

const links: Record<string, string> = {
  representative: "/message",
  "kobe-representative": "/kobe-message",
};

export default function TeamPage() {
  return (
    <>
      <PageHero
        eyebrow="Team"
        title={"同じ思想を、\n異なる経験から。"}
        lead="制度と人、それぞれ異なる道のりを歩んできた二人が、同じ理念のもとで企業と向き合っています。"
      />

      <section className="relative overflow-hidden bg-paper py-24 md:py-32">
        <div className="pointer-events-none absolute -left-6 top-0 text-navy/[0.16]">
          <HandDrawnBridge variant="cable-stayed" showAnnotation={false} className="h-36 w-72 md:h-48 md:w-[26rem]" />
        </div>
        <Container className="relative grid grid-cols-1 gap-12 md:grid-cols-2 md:gap-10">
          {teamMembers.map((member, index) => (
            <FadeIn key={member.slug} delay={index * 0.1}>
              <div className="flex h-full flex-col gap-6 border border-charcoal/10 p-10">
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
                  <h2 className="text-xl font-medium text-navy">{member.name}</h2>
                  <span className="text-sm text-charcoal/60">{member.title}</span>
                  <span className="text-sm text-charcoal/50">{member.office}</span>
                </div>
                {member.qualifications.length > 0 ? (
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
                ) : null}
                <ul className="flex flex-col gap-2 border-t border-charcoal/10 pt-6 text-sm leading-relaxed text-charcoal/70">
                  {member.career.map((item) => (
                    <li key={item} className="flex gap-2">
                      <span aria-hidden="true" className="mt-2 h-1 w-1 shrink-0 rounded-full bg-gold" />
                      {item}
                    </li>
                  ))}
                </ul>
                <p className="text-sm leading-loose text-charcoal/70">{member.messageLead}</p>
                <Link
                  href={links[member.slug] ?? "/team"}
                  className="mt-auto inline-flex items-center gap-2 text-sm tracking-wide2 text-gold"
                >
                  メッセージ全文を読む
                  <span aria-hidden="true" className="inline-block h-px w-6 bg-current" />
                </Link>
              </div>
            </FadeIn>
          ))}
        </Container>
      </section>
    </>
  );
}
