export type Office = {
  slug: string;
  name: string;
  nameEn: string;
  logo: string;
  logoWidth: number;
  logoHeight: number;
  representative: string;
  representativeRole: string;
  address: string;
  features: string[];
};

export const offices: Office[] = [
  {
    slug: "yamagata",
    name: "中嶋事務所",
    nameEn: "Nakajima Office",
    logo: "/logo/nakajima_logo.jpg",
    logoWidth: 2363,
    logoHeight: 473,
    representative: "中嶋 英統",
    representativeRole: "法人代表",
    address: "山形県山形市旅篭町2丁目2-26 庄司ビル5階",
    features: [
      "法人の本部機能を担う拠点",
      "経営・制度・臨床、3つの視点を併せ持つ労務顧問",
      "東北エリアの企業を中心に、対話を軸とした伴走支援",
    ],
  },
  {
    slug: "kobe",
    name: "つのふり事務所",
    nameEn: "Tsunofuri Office",
    logo: "/logo/tsunofuri_logo.jpg",
    logoWidth: 508,
    logoHeight: 77,
    representative: "角振 摩利子",
    representativeRole: "神戸オフィス代表",
    address: "兵庫県神戸市中央区琴ノ緒町4丁目5-7 商工印刷ビル220",
    features: [
      "関西エリアを担う神戸オフィス",
      "広告・行政・教育、異なる経験を横断する視点",
      "伝わる言葉で、制度と現場をつなぐ支援",
    ],
  },
];
