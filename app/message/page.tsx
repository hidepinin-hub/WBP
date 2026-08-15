import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { MessageContent } from "@/components/team/MessageContent";
import { buildMetadata } from "@/lib/metadata";
import { teamMembers } from "@/data/team";

export const metadata: Metadata = buildMetadata({
  title: "法人代表メッセージ",
  description: "社会保険労務士法人ホワイトブリッジパートナーズ 法人代表 中嶋英統からのメッセージ。",
  path: "/message",
});

export default function MessagePage() {
  const member = teamMembers.find((m) => m.slug === "representative")!;

  return (
    <>
      <PageHero eyebrow="Message" title="法人代表メッセージ" lead={`${member.name} / ${member.role}`} />
      <MessageContent member={member} />
    </>
  );
}
