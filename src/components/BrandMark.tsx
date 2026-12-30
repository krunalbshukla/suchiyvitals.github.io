interface BrandMarkProps {
  className?: string;
  size?: number;
  variant?: 'gold' | 'dark';
}

export function BrandMark({
  className = '',
  size = 36,
  variant = 'gold',
}: BrandMarkProps) {
  const strokePrimary = variant === 'gold' ? '#e7aa4c' : '#142213';
  const strokeSecondary = variant === 'gold' ? '#c97b18' : '#2f5436';
  const height = Math.round((size * 110) / 90);

  return (
    <svg
      width={size}
      height={height}
      viewBox="0 0 90 110"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M54,18 C50,8 28,6 20,20 C14,30 22,42 36,47 C48,52 58,64 52,76 C46,88 28,88 18,78"
        stroke={strokePrimary}
        strokeWidth="5.5"
        strokeLinecap="round"
      />
      <path
        d="M18,78 C22,84 36,82 46,70 C48,66 44,44 42,20 C52,48 57,68 60,82 C66,68 74,40 84,14"
        stroke={strokeSecondary}
        strokeWidth="5.5"
        strokeLinecap="round"
      />
    </svg>
  );
}
