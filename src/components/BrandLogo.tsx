interface BrandLogoProps {
  tone?: 'light' | 'dark';
  compact?: boolean;
}

export function BrandLogo({ tone = 'light', compact = false }: BrandLogoProps) {
  const textColor = tone === 'light' ? 'text-white' : 'text-[#0A0A0A]';
  const strokeColor = tone === 'light' ? '#C6A15B' : '#8B6A2C';

  return (
    <span className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0">
      <svg
        width={compact ? 24 : 28}
        height={compact ? 24 : 28}
        viewBox="0 0 32 32"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <path
          d="M16 2.5L29.5 16L16 29.5L2.5 16L16 2.5Z"
          stroke={strokeColor}
          strokeWidth="1.25"
        />
        <path
          d="M16 8L21.5 22.5M16 8L10.5 22.5M12.5 18H19.5"
          stroke={strokeColor}
          strokeWidth="1.4"
          strokeLinecap="square"
        />
        <circle cx="16" cy="11.5" r="1" fill={strokeColor} />
      </svg>
      <span
        className={`font-display text-lg sm:text-xl font-semibold tracking-[0.14em] ${textColor} whitespace-nowrap shrink-0`}
      >
        ARSHATH TAILOR
      </span>
    </span>
  );
}
