export const siteConfig = {
  nameJa: "社会保険労務士法人ホワイトブリッジパートナーズ",
  nameEn: "White Bridge Partners",
  shortNameEn: "White Bridge Partners",
  tagline: "答えのない問いに向き合い、未来へ橋をかける。",
  taglineSecondary: "信頼をつむぎ、未来をともに。",
  description:
    "社会保険労務士法人ホワイトブリッジパートナーズは、対話を通じて経営者と組織の中にある答えに辿り着く伴走者です。信頼をつむぎながら、制度と人、経営と現場のあいだに橋をかけます。",
  // TODO: 本番公開までに正式なURLへ差し替えてください
  url: "https://www.whitebridge-partners.jp",
  email: "hello@sr-wbp.jp",
  // 電話番号は非掲載の方針のため、サイト上には表示しません
  headOfficeAddress: "山形県山形市旅篭町2丁目2-26 庄司ビル5階",
  establishedOn: "2025-09-05",
  establishedOnDisplay: "2025年9月5日",
  corporateNumber: "7390005009132",
  sns: {
    // TODO: 運用するSNSのURLを設定してください
    note: undefined as string | undefined,
    x: undefined as string | undefined,
    facebook: undefined as string | undefined,
  },
} as const;

export type NavItem = {
  label: string;
  labelEn: string;
  href: string;
};

export const navItems: NavItem[] = [
  { label: "私たちについて", labelEn: "About", href: "/about" },
  { label: "理念", labelEn: "Philosophy", href: "/philosophy" },
  { label: "サービス", labelEn: "Services", href: "/services" },
  { label: "拠点", labelEn: "Offices", href: "/offices" },
  { label: "代表紹介", labelEn: "Team", href: "/team" },
  { label: "採用情報", labelEn: "Recruit", href: "/recruit" },
  { label: "ジャーナル", labelEn: "Journal", href: "/journal" },
];

export const footerLinks: NavItem[] = [
  ...navItems,
  { label: "お問い合わせ", labelEn: "Contact", href: "/contact" },
  { label: "プライバシーポリシー", labelEn: "Privacy", href: "/privacy" },
];
