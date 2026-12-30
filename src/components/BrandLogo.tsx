import { SITE_CONFIG } from '../config/site';

interface BrandLogoProps {
  variant?: 'light' | 'dark';
}

export default function BrandLogo({ variant = 'light' }: BrandLogoProps) {
  const isLight = variant === 'light';
  return (
    <a href="#top" className="inline-flex items-center gap-3 group shrink-0">
      <svg
        width="38"
        height="38"
        viewBox="0 0 64 64"
        fill="none"
        aria-hidden="true"
        className="shrink-0 transition-transform duration-300 group-hover:scale-105"
      >
        <rect
          width="64"
          height="64"
          rx="14"
          fill={isLight ? '#131E35' : '#0B1221'}
          stroke="#C8A055"
          strokeWidth="2"
        />
        <circle cx="32" cy="32" r="20" stroke="#C8A055" strokeWidth="1.8" strokeOpacity="0.85" />
        <path
          d="M32 14L36.2 27.8L50 32L36.2 36.2L32 50L27.8 36.2L14 32L27.8 27.8L32 14Z"
          fill="#C8A055"
        />
        <circle cx="32" cy="32" r="3.8" fill={isLight ? '#131E35' : '#0B1221'} />
      </svg>
      <div className="flex flex-col leading-none">
        <span
          className={`font-serif-display text-xl font-bold tracking-[0.16em] ${
            isLight ? 'text-white' : 'text-navy'
          }`}
        >
          {SITE_CONFIG.brandName}
        </span>
        <span
          className={`text-[9px] uppercase tracking-[0.18em] mt-1 font-medium ${
            isLight ? 'text-gold-light/80' : 'text-navy/60'
          }`}
        >
          {SITE_CONFIG.tagline}
        </span>
      </div>
    </a>
  );
}
