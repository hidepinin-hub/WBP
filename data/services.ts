export type Service = {
  slug: string;
  name: string;
  nameEn: string;
  summary: string;
  description: string[];
};

export const services: Service[] = [
  {
    slug: "advisory",
    name: "労務顧問",
    nameEn: "Labor Advisory",
    summary: "日々の判断に寄り添い、迷いの中に橋をかける継続的な対話。",
    description: [
      "労務顧問は、制度の運用代行ではなく、経営者が日々直面する判断に伴走する仕事だと考えています。",
      "「これはルール違反か」ではなく「この会社にとって何が納得解か」を、対話を重ねながら一緒に探ります。",
    ],
  },
  {
    slug: "social-insurance",
    name: "社会保険・労働保険手続",
    nameEn: "Insurance Procedures",
    summary: "正確な手続きの先に、安心して働ける土台を築く。",
    description: [
      "入退社や給与変動に伴う諸手続きを正確かつ迅速に行い、従業員が安心して働ける基盤を支えます。",
      "手続きは目的ではなく、信頼できる組織であるための土台だと捉えています。",
    ],
  },
  {
    slug: "payroll",
    name: "給与計算",
    nameEn: "Payroll",
    summary: "数字の正確さは、働く人への誠実さの表れです。",
    description: [
      "給与計算は毎月の業務であると同時に、従業員一人ひとりへの誠実さが問われる仕事です。",
      "正確な計算と分かりやすい説明を通じて、会社と従業員の信頼関係を支えます。",
    ],
  },
  {
    slug: "regulations",
    name: "就業規則・諸規程",
    nameEn: "Employment Regulations",
    summary: "規程に、その会社らしい色をのせていく作業です。",
    description: [
      "就業規則は雛形を当てはめるものではなく、その企業の価値観や現場の実態を言語化するものだと考えています。",
      "対話を通じて、その会社らしい規程へと育てていきます。",
    ],
  },
  {
    slug: "labor-disputes",
    name: "労使トラブル対応",
    nameEn: "Labor Dispute Support",
    summary: "対立の奥にある、言葉にならない想いに向き合う。",
    description: [
      "労使トラブルの多くは、制度の不備よりも「伝わらなかったこと」から生まれます。",
      "双方の間に立ち、対話を通じて納得できる着地点へ橋をかけます。",
    ],
  },
  {
    slug: "hr-evaluation",
    name: "人事評価制度",
    nameEn: "HR Evaluation System",
    summary: "評価を、対話のきっかけに変えていく仕組みづくり。",
    description: [
      "評価制度は査定のためだけの仕組みではなく、経営の想いと現場の努力をつなぐ対話の機会です。",
      "納得感のある基準を、経営者と現場の双方から言語化していきます。",
    ],
  },
  {
    slug: "hr-dx",
    name: "労務DX・勤怠システム導入支援",
    nameEn: "HR DX & Attendance Systems",
    summary: "仕組みを整え、人が本来向き合うべきことに集中できる環境へ。",
    description: [
      "労務DXは効率化そのものが目的ではなく、人が人にしかできない仕事に向き合うための土台づくりです。",
      "現場の実情に合わせて、無理のない導入を支援します。",
    ],
  },
  {
    slug: "subsidies",
    name: "助成金支援",
    nameEn: "Subsidy Support",
    summary: "制度を、未来への投資に変えるための入口として。",
    description: [
      "助成金は受給がゴールではなく、企業が次の一歩を踏み出すための後押しだと考えています。",
      "自社の状況に合った制度を見極め、活用まで伴走します。",
    ],
  },
  {
    slug: "health-management",
    name: "健康経営支援",
    nameEn: "Health Management Support",
    summary: "人の健やかさを、経営の中心に据えるための伴走。",
    description: [
      "健康経営は制度の導入ではなく、経営者が従業員の健やかさをどう考えるかという姿勢の表明です。",
      "その姿勢を仕組みへと落とし込むお手伝いをします。",
    ],
  },
  {
    slug: "mental-health",
    name: "メンタルヘルス支援",
    nameEn: "Mental Health Support",
    summary: "言葉にならない違和感に、耳を傾ける時間をつくる。",
    description: [
      "メンタルヘルスの課題は、制度だけでは捉えきれない繊細な領域です。",
      "臨床の視点も交えながら、本人と組織の双方にとって無理のない道を探ります。",
    ],
  },
  {
    slug: "harassment",
    name: "ハラスメント対策",
    nameEn: "Harassment Prevention",
    summary: "規程と、日々の関係性の両輪から組織を整える。",
    description: [
      "ハラスメント対策は規程整備だけでは機能しません。日々のコミュニケーションのあり方まで含めて向き合います。",
      "起きてからの対応と、起きない土壌づくりの両方を支援します。",
    ],
  },
  {
    slug: "training",
    name: "企業研修",
    nameEn: "Corporate Training",
    summary: "知識を、現場で使える対話の力に変える場をつくる。",
    description: [
      "研修は情報を伝える場ではなく、参加者自身が問いに向き合う時間であるべきだと考えています。",
      "階層やテーマに応じて、対話を軸にしたプログラムを設計します。",
    ],
  },
];
