import { FadeIn } from "@/components/motion/FadeIn";

type SectionHeadingProps = {
  eyebrow?: string;
  title: string;
  lead?: string;
  align?: "left" | "center";
};

export function SectionHeading({
  eyebrow,
  title,
  lead,
  align = "left",
}: SectionHeadingProps) {
  const alignment = align === "center" ? "items-center text-center" : "items-start text-left";

  return (
    <FadeIn className={`flex flex-col gap-6 ${alignment}`}>
      {eyebrow ? <span className="eyebrow">{eyebrow}</span> : null}
      <h2 className="text-balance whitespace-pre-line text-3xl font-medium leading-[1.5] tracking-[0.02em] text-navy md:text-4xl lg:text-5xl">
        {title}
      </h2>
      {lead ? (
        <p className="max-w-2xl text-balance whitespace-pre-line text-base leading-loose text-charcoal/80 md:text-lg">
          {lead}
        </p>
      ) : null}
    </FadeIn>
  );
}
