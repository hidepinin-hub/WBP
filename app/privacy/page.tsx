import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { Container } from "@/components/ui/Container";
import { FadeIn } from "@/components/motion/FadeIn";
import { HandDrawnBridge } from "@/components/ui/HandDrawnBridge";
import { buildMetadata } from "@/lib/metadata";
import { siteConfig } from "@/data/site";

export const metadata: Metadata = buildMetadata({
  title: "プライバシーポリシー",
  description: `${siteConfig.nameJa}における個人情報の取り扱いについて。`,
  path: "/privacy",
});

const sections = [
  {
    title: "第1条(個人情報の定義)",
    body: "本ポリシーにおいて個人情報とは、個人情報保護法にいう「個人情報」を指すものとし、氏名、生年月日、住所、電話番号、連絡先その他の記述等により特定の個人を識別できる情報を指します。",
  },
  {
    title: "第2条(個人情報の取得方法)",
    body: "当法人は、お問い合わせフォーム、電話、メール、面談等、適法かつ公正な手段によって個人情報を取得します。",
  },
  {
    title: "第3条(個人情報を収集・利用する目的)",
    body: "当法人が個人情報を取得・利用する目的は、社会保険労務士業務の遂行、お問い合わせへの対応、採用選考、その他業務に付随する連絡のためです。",
  },
  {
    title: "第4条(個人情報の第三者提供)",
    body: "当法人は、法令に基づく場合を除き、あらかじめご本人の同意を得ることなく第三者に個人情報を提供することはありません。",
  },
  {
    title: "第5条(個人情報の管理)",
    body: "当法人は、個人情報の正確性及び安全性確保のため、セキュリティ対策を実施し、個人情報の漏えい、滅失又は毀損の防止に努めます。",
  },
  {
    title: "第6条(個人情報の開示・訂正・削除)",
    body: "ご本人からの個人情報の開示、訂正、削除等のご請求があった場合、ご本人であることを確認の上、法令に従い速やかに対応いたします。",
  },
  {
    title: "第7条(お問い合わせ窓口)",
    body: `本ポリシーに関するお問い合わせは、下記窓口までご連絡ください。${siteConfig.nameJa} ${siteConfig.email}`,
  },
];

export default function PrivacyPage() {
  return (
    <>
      <PageHero eyebrow="Privacy Policy" title="プライバシーポリシー" />

      <section className="relative overflow-hidden bg-paper py-24 md:py-32">
        <div className="pointer-events-none absolute -right-8 -top-4 text-navy/[0.12]">
          <HandDrawnBridge variant="beam" showAnnotation={false} className="h-24 w-56 md:h-32 md:w-72" />
        </div>
        <Container className="relative mx-auto flex max-w-3xl flex-col gap-12">
          <FadeIn>
            <p className="text-sm leading-loose text-charcoal/70">
              {siteConfig.nameJa}(以下「当法人」といいます)は、お客様の個人情報の重要性を認識し、
              個人情報の保護に関する法律(個人情報保護法)を遵守するとともに、以下のプライバシーポリシーに基づき、
              適切な取り扱い及び保護に努めます。
            </p>
          </FadeIn>

          {sections.map((section, index) => (
            <FadeIn key={section.title} delay={Math.min(index * 0.03, 0.3)} className="flex flex-col gap-3">
              <h2 className="text-lg font-medium text-navy">{section.title}</h2>
              <p className="text-sm leading-loose text-charcoal/70">{section.body}</p>
            </FadeIn>
          ))}

          <p className="text-xs text-charcoal/40">
            制定日: {new Date().getFullYear()}年〇月〇日 ※ 本文は一般的な雛形です。公開前に専門家の確認を受けてください。
          </p>
        </Container>
      </section>
    </>
  );
}
