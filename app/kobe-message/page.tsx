import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { MessageContent } from "@/components/team/MessageContent";
import { buildMetadata } from "@/lib/metadata";
import { teamMembers } from "@/data/team";

export const metadata: Metadata = buildMetadata({
  title: "神戸オフィス代表メッセージ",
  description: "社会保険労務士法人ホワイトブリッジパートナーズ 神戸オフィス代表 角振摩利子からのメッセージ。",
  path: "/kobe-message",
});

export default function KobeMessagePage() {
  const member = teamMembers.find((m) => m.slug === "kobe-representative")!;

  return (
    <>
      <PageHero eyebrow="Message" title="神戸オフィス代表メッセージ" lead={`${member.name} / ${member.role}`} />
      <MessageContent member={member} />
    </>
  );
}
