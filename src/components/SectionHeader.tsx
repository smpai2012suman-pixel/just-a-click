interface SectionHeaderProps {
  kicker: string;
  heading: string;
  subtitle?: string;
  align?: 'left' | 'center';
}

export function SectionHeader({
  kicker,
  heading,
  subtitle,
  align = 'left',
}: SectionHeaderProps) {
  const centered = align === 'center';

  return (
    <div className={centered ? 'mx-auto max-w-3xl text-center' : 'max-w-3xl'}>
      <div
        className={`flex items-center gap-3 mb-4 ${
          centered ? 'justify-center' : ''
        }`}
      >
        <span className="h-px w-8 bg-[#D6B77A]" aria-hidden="true" />
        <span className="text-xs font-medium tracking-[0.22em] text-[#D6B77A] uppercase">
          {kicker}
        </span>
        {centered && <span className="h-px w-8 bg-[#D6B77A]" aria-hidden="true" />}
      </div>

      <h2 className="font-serif-luxury text-3xl font-medium leading-tight text-[#F8F5EF] sm:text-4xl lg:text-[2.75rem]">
        {heading}
      </h2>

      {subtitle && (
        <p
          className={`mt-4 text-sm sm:text-base leading-relaxed text-[#B9B2A5] ${
            centered ? 'mx-auto max-w-2xl' : 'max-w-2xl'
          }`}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
