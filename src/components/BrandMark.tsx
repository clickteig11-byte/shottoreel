interface BrandMarkProps {
  size?: number;
  variant?: 'light' | 'dark';
}

/**
 * ShotToReel Logo 09A — Crisp Geometric Triple Reel Step
 */
export function BrandMark({ size = 28, variant = 'light' }: BrandMarkProps) {
  const backFill = variant === 'dark' ? '#475569' : '#94A3B8';
  const midFill = variant === 'dark' ? '#FFFFFF' : '#0B1120';

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 38 38"
      fill="none"
      aria-hidden="true"
      style={{ flexShrink: 0, display: 'block' }}
    >
      <rect x="2" y="10" width="9" height="18" rx="2.5" fill={backFill} />
      <rect x="8.5" y="7" width="11.5" height="24" rx="3" fill={midFill} />
      <rect x="16" y="4" width="19" height="30" rx="4" fill="#1D5BFF" />
      <path d="M21.8 12.6h3.6L30.4 19l-5 6.4h-3.6l5-6.4-5-6.4Z" fill="#FFFFFF" />
    </svg>
  );
}
