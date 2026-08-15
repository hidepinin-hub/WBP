import { ClipboardCheck, Handshake, HeartHandshake } from "lucide-react";
import { FadeIn } from "@/components/motion/FadeIn";
import { serviceStructurePillars, serviceStructureRoot } from "@/data/service-structure";

const icons = {
  clipboard: ClipboardCheck,
  handshake: Handshake,
  heart: HeartHandshake,
} as const;

export function ServiceStructure() {
  return (
    <div className="flex flex-col gap-8">
      <div className="hidden justify-center text-gold md:flex">
        <svg width="100%" height="28" viewBox="0 0 720 28" className="w-full max-w-3xl" aria-hidden="true">
          <line x1="360" y1="0" x2="360" y2="14" stroke="currentColor" strokeWidth="1" />
          <line x1="120" y1="14" x2="600" y2="14" stroke="currentColor" strokeWidth="1" />
          <line x1="120" y1="14" x2="120" y2="28" stroke="currentColor" strokeWidth="1" />
          <line x1="360" y1="14" x2="360" y2="28" stroke="currentColor" strokeWidth="1" />
          <line x1="600" y1="14" x2="600" y2="28" stroke="currentColor" strokeWidth="1" />
        </svg>
      </div>

      <div className="grid grid-cols-1 gap-8 md:grid-cols-3 md:items-start">
        {serviceStructurePillars.map((pillar, index) => {
          const Icon = icons[pillar.icon];
          return (
            <FadeIn
              key={pillar.title}
              delay={Math.min(index * 0.1, 0.3)}
              className="flex flex-col border border-charcoal/10 bg-paper shadow-sm"
            >
              <div className="relative flex flex-col gap-4 border-t-4 border-gold bg-navy px-6 py-8 text-paper">
                <div className="flex items-center justify-between">
                  <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full border border-gold/60 bg-navy-light">
                    <Icon className="h-6 w-6 text-gold" aria-hidden="true" />
                  </span>
                  <span className="font-serif-en text-2xl tracking-wide2 text-gold/40">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>
                <div className="flex flex-col gap-2">
                  <span className="font-serif-en text-sm font-semibold tracking-wide3 text-gold uppercase md:text-base">
                    {pillar.titleEn}
                  </span>
                  <h3 className="text-xl font-semibold leading-snug text-paper md:text-2xl">
                    {pillar.title}
                  </h3>
                </div>
              </div>
              <div className="flex flex-col divide-y divide-charcoal/10">
                {pillar.items.map((item) => (
                  <div key={item.name} className="flex flex-col gap-1.5 px-6 py-5">
                    <h4 className="text-sm font-semibold text-navy">{item.name}</h4>
                    <p className="text-xs leading-relaxed text-charcoal/60">{item.description}</p>
                  </div>
                ))}
              </div>
            </FadeIn>
          );
        })}
      </div>

      <div className="hidden justify-center text-gold md:flex">
        <svg width="1" height="28" viewBox="0 0 1 28" aria-hidden="true">
          <line x1="0.5" y1="0" x2="0.5" y2="28" stroke="currentColor" strokeWidth="1" />
        </svg>
      </div>

      <FadeIn className="border border-gold/30 bg-mist px-8 py-10 text-center">
        <p className="text-lg font-medium text-navy md:text-xl">{serviceStructureRoot.title}</p>
        <p className="mt-3 text-sm text-charcoal/60 md:text-base">{serviceStructureRoot.lead}</p>
      </FadeIn>
    </div>
  );
}
