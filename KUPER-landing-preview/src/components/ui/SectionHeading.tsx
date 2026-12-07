interface SectionHeadingProps {
  headingId?: string;
  kicker: string;
  titleLine1: string;
  titleLine2: string;
  description: string;
  align?: 'left' | 'center';
  className?: string;
}

export function SectionHeading({
  headingId,
  kicker,
  titleLine1,
  titleLine2,
  description,
  align = 'left',
  className = '',
}: SectionHeadingProps) {
  const isCentered = align === 'center';

  return (
    <div className={`${isCentered ? 'text-center mx-auto' : ''} ${className}`}>
      <div
        className={`inline-flex items-center gap-3 mb-3 ${
          isCentered ? 'justify-center' : ''
        }`}
      >
        <span className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.2em] text-[#006D79]">
          {kicker}
        </span>
        <span className="h-px w-10 bg-[#008B99]/50" aria-hidden="true" />
      </div>

      <h2 id={headingId} className="heading-section font-normal text-[#0D3442]">
        <span className="block">{titleLine1}</span>
        <span className="block italic text-[#008B99] font-normal mt-0.5">
          {titleLine2}
        </span>
      </h2>

      <p
        className={`mt-4 text-[15px] sm:text-[17px] leading-relaxed text-[#596C73] max-w-xl ${
          isCentered ? 'mx-auto' : ''
        }`}
      >
        {description}
      </p>
    </div>
  );
}
