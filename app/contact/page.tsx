import type { Metadata } from "next";
import { Suspense } from "react";
import { PageHero } from "@/components/ui/PageHero";
import { Container } from "@/components/ui/Container";
import { FadeIn } from "@/components/motion/FadeIn";
import { ContactForm } from "@/components/contact/ContactForm";
import { HandDrawnBridge } from "@/components/ui/HandDrawnBridge";
import { buildMetadata } from "@/lib/metadata";
import { siteConfig } from "@/data/site";

export const metadata: Metadata = buildMetadata({
  title: "お問い合わせ",
  description:
    "まずは、話すところから始めませんか。White Bridge Partnersへのお問い合わせはこちらから。",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title={"まずは、\n話すところから始めませんか。"}
        lead="まだ相談内容が整理されていなくても構いません。何が問題なのか分からない段階から、一緒に考えることも私たちの仕事です。"
      />

      <section className="relative overflow-hidden bg-paper py-24 md:py-32">
        <Container className="relative grid grid-cols-1 gap-16 md:grid-cols-[1fr_1.4fr] md:gap-20">
          <FadeIn className="flex flex-col gap-8">
            <div className="flex flex-col gap-2">
              <span className="text-xs tracking-wide2 text-charcoal/40">MAIL</span>
              <a href={`mailto:${siteConfig.email}`} className="text-lg text-navy hover:text-gold">
                {siteConfig.email}
              </a>
            </div>
            <p className="text-sm leading-loose text-charcoal/60">
              顧問契約に関するご相談、労務トラブル、採用に関するお問い合わせなど、内容を問わずお気軽にご連絡ください。
            </p>
            <div className="pointer-events-none mt-auto hidden text-navy/25 md:block">
              <HandDrawnBridge variant="suspension" showAnnotation={false} className="h-28 w-64" />
            </div>
          </FadeIn>

          <FadeIn delay={0.1}>
            <Suspense fallback={null}>
              <ContactForm />
            </Suspense>
          </FadeIn>
        </Container>
      </section>
    </>
  );
}
