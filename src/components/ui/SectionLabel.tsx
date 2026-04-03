interface SectionLabelProps {
  number: string;
  text: string;
}

export default function SectionLabel({ number, text }: SectionLabelProps) {
  return (
    <div className="flex items-center gap-3 mb-6">
      <span className="font-mono text-[10px] text-gold/60 tracking-[0.25em]">
        {number}
      </span>
      <div className="h-px w-8 bg-gold/30" />
      <span className="label-pill">{text}</span>
    </div>
  );
}
