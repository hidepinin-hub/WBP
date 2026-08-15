export type ServiceStructureItem = {
  name: string;
  description: string;
};

export type ServiceStructurePillar = {
  title: string;
  titleEn: string;
  icon: "clipboard" | "handshake" | "heart";
  items: ServiceStructureItem[];
};

export const serviceStructurePillars: ServiceStructurePillar[] = [
  {
    title: "手続・制度を支える",
    titleEn: "Business Support",
    icon: "clipboard",
    items: [
      {
        name: "事務センター",
        description: "社会保険・労働保険手続、給与計算、各種届出業務などを正確・迅速に支援します。",
      },
      {
        name: "助成金センター",
        description: "助成金の診断・提案から申請・受給まで、企業の成長を制度面から支援します。",
      },
      {
        name: "退職金コンサルティング室",
        description: "退職金制度の設計・見直し・運用まで、企業の未来を見据えた制度づくりを支援します。",
      },
    ],
  },
  {
    title: "労使関係を支える",
    titleEn: "Labor Relations",
    icon: "handshake",
    items: [
      {
        name: "労務問題解決支援センター",
        description: "労使トラブルの予防から解決まで、専門的な知見と経験で最適な解決策を導きます。",
      },
      {
        name: "ハラスメント対策支援センター",
        description: "相談対応から再発防止、研修・体制整備まで、安心できる職場づくりを支援します。",
      },
    ],
  },
  {
    title: "人を支える",
    titleEn: "Human & Well-being",
    icon: "heart",
    items: [
      {
        name: "メンタルヘルス支援室",
        description: "メンタル不調の予防、相談対応、休復職支援など、心の健康と職場環境の向上を支援します。",
      },
      {
        name: "キャリアコンサルティング室",
        description: "従業員一人ひとりのキャリア形成や将来設計に寄り添い、個々の可能性を引き出す相談支援を行います。",
      },
    ],
  },
];

export const serviceStructureRoot = {
  title: "すべての支援の根幹にあるもの",
  lead: "対話を通じて、人と企業が未来へ進むための「橋」をかける",
};
