type JapanMapLegendProps = {
  className?: string;
};

export function JapanMapLegend({ className = "" }: JapanMapLegendProps) {
  return (
    <div className={`flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs text-charcoal/60 ${className}`}>
      <span className="flex items-center gap-2">
        <span aria-hidden="true" className="h-2.5 w-2.5 rounded-full border border-navy bg-gold" />
        拠点
      </span>
      <span className="flex items-center gap-2">
        <span aria-hidden="true" className="h-2.5 w-2.5 rounded-sm bg-gold/40" />
        取引先エリア
      </span>
    </div>
  );
}
