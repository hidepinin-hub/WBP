import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { Container } from "@/components/ui/Container";
import { FadeIn } from "@/components/motion/FadeIn";
import { Button } from "@/components/ui/Button";
import { HandDrawnBridge } from "@/components/ui/HandDrawnBridge";
import { DesignMotif } from "@/components/ui/DesignMotif";
import { buildMetadata } from "@/lib/metadata";

export const metadata: Metadata = buildMetadata({
  title: "採用情報",
  description: "社労士として、自分らしいキャリアを。White Bridge Partnersの採用情報。",
  path: "/recruit",
});

const workStyles = [
  {
    title: "しっかり働きたい。",
    body: "多くの企業と関わり、さまざまな労務問題を経験し、社会保険労務士として早く成長したい。そんな働き方も歓迎します。",
  },
  {
    title: "家庭も大切にしたい。",
    body: "子育て、介護、家庭環境など、人生には仕事以外にも大切な時間があります。その時々の状況に合わせながら、専門職として働き続ける。そんなキャリアも大切にします。",
  },
  {
    title: "状況が変わったら、働き方も変える。",
    body: "今は仕事に集中する。数年後は家庭を優先する。そして、また仕事の比重を高める。人生の変化に合わせて、働き方も変わっていい。",
  },
];

const independencePrograms = [
  {
    title: "独立祝金制度",
    body: "新たなスタートを応援するための独立支援。",
  },
  {
    title: "独立資金貸付制度",
    body: "開業時に必要となる資金面をサポート。",
  },
  {
    title: "顧問先引継制度",
    body: "一定の条件のもと、担当してきた顧問先等の引継ぎを検討。",
  },
];

const careerPaths = [
  "法人に残り、将来の中核を担う。",
  "専門分野を極める。",
  "新しい地域の拠点をつくる。",
  "家庭と両立しながら長く働く。",
  "そして、独立する。",
];

const candidateProfile = [
  "社会保険労務士として、もっと経験を積みたい方",
  "自分だけの専門分野をつくりたい方",
  "経営者や働く人と真摯に向き合える方",
  "「答えを教える」だけでなく、ともに考えられる方",
  "新しい社労士の働き方に挑戦したい方",
  "山形・神戸以外の地域で活躍している方",
  "家庭と専門職としてのキャリアを両立したい方",
  "将来的に独立を目指している方",
  "長い目で、互いに成長できる関係を築きたい方",
];

export default function RecruitPage() {
  return (
    <>
      <PageHero
        eyebrow="Recruit"
        title={"社労士として、\n自分らしいキャリアを。"}
        lead="目指すキャリアは、人それぞれでいい。仕事も、人生も、大切にできる環境をつくっていきます。"
      />

      <section className="relative overflow-hidden bg-paper py-24 md:py-32">
        <div className="pointer-events-none absolute -right-8 -top-6 text-navy/[0.16]">
          <HandDrawnBridge variant="beam" showAnnotation={false} className="h-36 w-72 md:h-48 md:w-[26rem]" />
        </div>
        <Container className="relative mx-auto flex max-w-3xl flex-col gap-10">
          <FadeIn className="flex flex-col gap-8 text-base leading-loose text-charcoal/80 md:text-lg">
            <p className="whitespace-pre-line">
              {"ガンガン働いて、経験を積みたい。\n専門分野をつくりたい。"}
            </p>
            <p className="whitespace-pre-line">
              {"家庭や子育てを大切にしながら、\n社会保険労務士として働き続けたい。"}
            </p>
            <p className="whitespace-pre-line">
              {"地域にとらわれず、\n新しい働き方に挑戦したい。"}
            </p>
            <p className="whitespace-pre-line">{"そしていつか、\n自分の事務所を持ちたい。"}</p>
          </FadeIn>
          <FadeIn delay={0.1} className="flex flex-col gap-6 border-t border-charcoal/10 pt-10 text-base leading-loose text-charcoal/80 md:text-lg">
            <p className="text-xl font-medium leading-[1.8] text-navy md:text-2xl">
              目指すキャリアは、人それぞれでいい。
            </p>
            <p>
              ホワイトブリッジパートナーズは、一つの働き方、一つのキャリアを全員に求める法人ではありません。
            </p>
            <p>
              仕事も、人生も、大切にできる。一人ひとりの状況や目指す未来に合わせて、社会保険労務士として長く活躍できる環境をつくっていきます。
            </p>
          </FadeIn>
        </Container>
      </section>

      <section className="relative overflow-hidden bg-mist py-24 md:py-32">
        <DesignMotif
          variant="connection-nodes"
          className="pointer-events-none absolute -right-10 -top-8 h-48 w-64 text-navy/[0.08] md:h-64 md:w-96"
        />
        <Container className="relative mx-auto flex max-w-3xl flex-col gap-8">
          <span className="eyebrow">Work Anywhere</span>
          <h2 className="text-balance text-2xl font-medium leading-[1.5] text-navy md:text-3xl">
            拠点がなくても、仲間になれる。
          </h2>
          <div className="flex flex-col gap-6 text-base leading-loose text-charcoal/80 md:text-lg">
            <p>
              私たちの拠点は山形と神戸にあります。しかし、採用する社会保険労務士を拠点のある地域だけに限定するつもりはありません。全国各地の社会保険労務士を歓迎します。
            </p>
            <p>
              場所にとらわれるのではなく、専門性や経験、それぞれの強みをつなぐ。地域を越えて専門家がつながることで、これまで以上に幅広い企業課題に応えられる法人を目指しています。
            </p>
          </div>
          <p className="text-xs text-charcoal/40">
            ※実際の勤務方法・出社の要否等は、担当業務や居住地域等を踏まえて個別に決定します。
          </p>
        </Container>
      </section>

      <section className="bg-paper py-24 md:py-32">
        <Container className="flex flex-col gap-14">
          <FadeIn className="flex flex-col gap-6">
            <span className="eyebrow">Work Style</span>
            <h2 className="text-balance text-2xl font-medium leading-[1.5] text-navy md:text-3xl">
              働き方は、一つじゃない。
            </h2>
          </FadeIn>
          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            {workStyles.map((style, index) => (
              <FadeIn
                key={style.title}
                delay={Math.min(index * 0.1, 0.3)}
                className="flex flex-col gap-3 border-t border-gold/40 pt-6"
              >
                <h3 className="text-lg font-medium text-navy">{style.title}</h3>
                <p className="text-sm leading-loose text-charcoal/70 md:text-base">{style.body}</p>
              </FadeIn>
            ))}
          </div>
          <FadeIn delay={0.3} className="border-t border-charcoal/10 pt-10 text-base leading-loose text-charcoal/80 md:text-lg">
            <p>
              「長く一緒に働けること」を大切にしたいからこそ、一人ひとりに合った働き方を一緒に考えます。
            </p>
          </FadeIn>
        </Container>
      </section>

      <section className="relative overflow-hidden bg-navy py-24 text-paper md:py-32">
        <div className="pointer-events-none absolute -bottom-8 -left-10 text-gold/25">
          <HandDrawnBridge variant="cable-stayed" showAnnotation={false} className="h-40 w-72 md:h-52 md:w-[28rem]" />
        </div>
        <Container className="relative flex flex-col gap-16">
          <FadeIn className="flex flex-col gap-6">
            <span className="eyebrow">Independence Support</span>
            <h2 className="max-w-2xl text-balance text-3xl font-medium leading-[1.5] text-paper md:text-4xl">
              独立したい人も、大歓迎。
            </h2>
            <div className="flex max-w-2xl flex-col gap-6 text-base leading-loose text-paper/70 md:text-lg">
              <p>「せっかく採用するのに、独立を応援するの？」そう思われるかもしれません。</p>
              <p>私たちは、社会保険労務士として独立することも、一つの大切なキャリアだと考えています。</p>
              <p>
                法人で経験を積み、専門性を身につけ、いつか自分の力で挑戦したい。そんな想いを、引き止めるのではなく応援したい。
              </p>
              <p>
                そして独立した後も、仕事を相談したり、専門分野で協力したり、互いに支え合える仲間であり続けたいと考えています。
              </p>
            </div>
          </FadeIn>

          <FadeIn delay={0.15} className="flex flex-col gap-8 border-t border-paper/15 pt-14">
            <div className="flex flex-col gap-2">
              <h3 className="text-lg font-medium text-paper">独立応援制度</h3>
              <p className="text-sm leading-loose text-paper/60 md:text-base">
                独立を目指す社会保険労務士に対して、将来的に以下のような支援制度の整備を想定しています。
              </p>
            </div>
            <div className="grid grid-cols-1 gap-px bg-paper/10 sm:grid-cols-3">
              {independencePrograms.map((program) => (
                <div key={program.title} className="flex flex-col gap-3 bg-navy p-8">
                  <h4 className="text-base font-medium text-gold">{program.title}</h4>
                  <p className="text-sm leading-loose text-paper/70">{program.body}</p>
                </div>
              ))}
            </div>
            <p className="text-xs text-paper/40">
              ※各制度については、適用条件・金額・審査基準・顧客同意その他必要なルールを別途定めます。
            </p>
          </FadeIn>
        </Container>
      </section>

      <section className="relative overflow-hidden bg-mist py-24 md:py-32">
        <div className="pointer-events-none absolute -right-10 bottom-0 text-navy/[0.14]">
          <HandDrawnBridge variant="arch" showAnnotation={false} className="h-36 w-72 md:h-48 md:w-[26rem]" />
        </div>
        <Container className="relative mx-auto flex max-w-3xl flex-col gap-8">
          <span className="eyebrow">Career</span>
          <h2 className="text-balance whitespace-pre-line text-2xl font-medium leading-[1.5] text-navy md:text-3xl">
            {"残ることも、独立することも。\nその先も、仲間でいたい。"}
          </h2>
          <div className="flex flex-col gap-6 text-base leading-loose text-charcoal/80 md:text-lg">
            <p>私たちが求めているのは、「ずっと辞めない人」だけではありません。</p>
            <p>
              一緒に働いている時間を大切にし、互いに成長できる人。そして、キャリアが変わった後も、何らかの形でつながっていける人。
            </p>
            <ul className="flex flex-col gap-2 border-y border-charcoal/10 py-6 text-lg font-medium text-navy">
              {careerPaths.map((path) => (
                <li key={path}>{path}</li>
              ))}
            </ul>
            <p>
              どの道も、社会保険労務士としての大切なキャリアです。私たちは、その選択を応援できる法人でありたいと考えています。
            </p>
          </div>
        </Container>
      </section>

      <section className="bg-paper py-24 md:py-32">
        <Container className="flex flex-col gap-12">
          <FadeIn className="flex flex-col gap-3">
            <span className="eyebrow">Who We Are Looking For</span>
            <h2 className="text-2xl font-medium text-navy md:text-3xl">こんな社労士と働きたい。</h2>
          </FadeIn>
          <ul className="grid grid-cols-1 gap-x-8 gap-y-4 border-t border-charcoal/10 pt-10 text-base leading-relaxed text-charcoal/80 sm:grid-cols-2 md:text-lg">
            {candidateProfile.map((item) => (
              <li key={item} className="flex gap-3">
                <span aria-hidden="true" className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gold" />
                {item}
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section className="relative overflow-hidden bg-navy py-24 text-paper md:py-32">
        <div className="pointer-events-none absolute inset-x-0 bottom-0 text-gold/70">
          <HandDrawnBridge variant="suspension" className="h-32 w-full md:h-40" />
        </div>
        <Container className="relative mx-auto flex max-w-3xl flex-col gap-8">
          <span className="eyebrow">Message</span>
          <h2 className="text-balance whitespace-pre-line text-2xl font-medium leading-[1.5] text-paper md:text-3xl">
            {"ともに働く。ともに成長する。\nその先も、つながっていく。"}
          </h2>
          <div className="flex flex-col gap-6 text-base leading-loose text-paper/70 md:text-lg">
            <p>社会保険労務士という資格を、どのように活かすか。その答えも、一つではありません。</p>
            <p className="whitespace-pre-line text-paper">
              {"法人の中で活躍することも。\n家庭と両立することも。\n専門性を極めることも。\nいつか独立することも。"}
            </p>
            <p>私たちは、一人ひとりが描くキャリアに向き合い、それぞれの可能性を応援します。</p>
            <p>
              そして、働く場所や所属が変わったとしても、互いの専門性を尊重し、協力できる関係をつくっていきたい。
            </p>
            <p className="text-xl font-medium leading-[1.8] text-paper md:text-2xl">
              人と企業の可能性を、社会の力へ。
            </p>
            <p>そのためには、まず私たち自身が、一人ひとりの可能性を大切にする組織でありたい。</p>
            <p className="whitespace-pre-line text-xl font-medium leading-[1.8] text-paper md:text-2xl">
              {"社会保険労務士としての、あなたらしいキャリアを。\nホワイトブリッジパートナーズで、一緒につくっていきませんか。"}
            </p>
          </div>
        </Container>
      </section>

      <section className="bg-mist py-20 md:py-28">
        <Container className="flex flex-col items-center gap-6 text-center">
          <span className="eyebrow">Entry</span>
          <h2 className="text-2xl font-medium text-navy md:text-3xl">まずは、話すところから。</h2>
          <p className="max-w-xl text-base leading-loose text-charcoal/70 md:text-lg">
            すぐに転職を考えている方だけでなく、「少し興味がある」「将来の選択肢として話を聞いてみたい」という方も歓迎します。
          </p>
          <Button href="/contact" variant="primary">
            社会保険労務士採用について話を聞く
          </Button>
        </Container>
      </section>
    </>
  );
}
