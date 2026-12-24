
interface IconProps {
  size?: number;
  className?: string;
}

/**
 * KIPAY Custom Unified SVG Icon System
 * - 100% custom-crafted geometric paths on a consistent 24x24 optical grid
 * - Uniform 1.9 stroke weight, rounded caps & joins, cohesive visual rhythm
 */
const SVG_BASE = {
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.9,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
};

export function KiyopayLogo({ compact = false, height = 38 }: { compact?: boolean; height?: number }) {
  return (
    <img
      src={compact ? '/logos/kipay-mark.svg?v=5' : '/logos/kipay-logo.svg?v=5'}
      alt="kipay"
      style={{ height, width: 'auto', display: 'block' }}
    />
  );
}

export function CloseIcon({ size = 16, className }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" className={className} {...SVG_BASE} aria-hidden="true">
      <path d="M6.5 6.5L17.5 17.5" />
      <path d="M17.5 6.5L6.5 17.5" />
    </svg>
  );
}

export function ArrowLeftIcon({ size = 16, className }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" className={className} {...SVG_BASE} aria-hidden="true">
      <path d="M19 12H5.5" />
      <path d="M11 6.5L5.5 12L11 17.5" />
    </svg>
  );
}

export function ChevronRightIcon({ size = 18, className }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" className={className} {...SVG_BASE} aria-hidden="true">
      <path d="M9.5 6.5L15 12L9.5 17.5" />
    </svg>
  );
}

export function ChevronDownIcon({ size = 14, className }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" className={className} {...SVG_BASE} strokeWidth={2.1} aria-hidden="true">
      <path d="M6.5 9.5L12 15L17.5 9.5" />
    </svg>
  );
}

export function RefreshIcon({ size = 16, className }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" className={className} {...SVG_BASE} aria-hidden="true">
      <path d="M20 5.5V10.5H15" />
      <path d="M19.5 14.5A7.8 7.8 0 1 1 18.2 7.8L20 10.5" />
    </svg>
  );
}

export function CopyIcon({ size = 16, className }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" className={className} {...SVG_BASE} aria-hidden="true">
      <rect x="9" y="9" width="11.5" height="11.5" rx="2.6" />
      <path d="M6 15H5.5A2.5 2.5 0 0 1 3 12.5V5.5A2.5 2.5 0 0 1 5.5 3H12.5A2.5 2.5 0 0 1 15 5.5V6" />
    </svg>
  );
}

export function CheckIcon({ size = 16, className }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" className={className} {...SVG_BASE} strokeWidth={2.2} aria-hidden="true">
      <path d="M5 12.5L9.8 17.2L19 7" />
    </svg>
  );
}

export function DownloadIcon({ size = 16, className }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" className={className} {...SVG_BASE} aria-hidden="true">
      <path d="M12 4.5V14.5" />
      <path d="M7.5 10.5L12 15L16.5 10.5" />
      <path d="M4.5 16.5V18A2.5 2.5 0 0 0 7 20.5H17A2.5 2.5 0 0 0 19.5 18V16.5" />
    </svg>
  );
}

export function PhoneIcon({ size = 17, className }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" className={className} {...SVG_BASE} aria-hidden="true">
      <path d="M20.5 16.4V19.2A2.2 2.2 0 0 1 18.1 21.4C10.9 20.8 4.8 14.8 4.2 7.5A2.2 2.2 0 0 1 6.4 5.1H9.2A1.8 1.8 0 0 1 11 6.6L11.6 9.3A1.8 1.8 0 0 1 11.1 11L9.6 12.5A12.5 12.5 0 0 0 13.1 16L14.6 14.5A1.8 1.8 0 0 1 16.3 14L19 14.6A1.8 1.8 0 0 1 20.5 16.4Z" />
    </svg>
  );
}

export function MailIcon({ size = 17, className }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" className={className} {...SVG_BASE} aria-hidden="true">
      <rect x="3" y="5" width="18" height="14" rx="2.8" />
      <path d="M4.2 7.2L11.1 12.3A1.6 1.6 0 0 0 12.9 12.3L19.8 7.2" />
    </svg>
  );
}

export function LockIcon({ size = 16, className }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" className={className} {...SVG_BASE} aria-hidden="true">
      <rect x="4.5" y="10.5" width="15" height="10" rx="2.8" />
      <path d="M8.2 10.5V7.8A3.8 3.8 0 0 1 15.8 7.8V10.5" />
    </svg>
  );
}

export function AlertIcon({ size = 17, className }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" className={className} {...SVG_BASE} aria-hidden="true">
      <circle cx="12" cy="12" r="8.8" />
      <path d="M12 8.2V12.4" />
      <circle cx="12" cy="15.8" r="0.6" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function ClockIcon({ size = 16, className }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" className={className} {...SVG_BASE} aria-hidden="true">
      <circle cx="12" cy="12" r="8.8" />
      <path d="M12 7.5V12L15 13.8" />
    </svg>
  );
}

export function QrIcon({ size = 18, className }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" className={className} {...SVG_BASE} aria-hidden="true">
      <rect x="3.5" y="3.5" width="6.5" height="6.5" rx="1.6" />
      <rect x="14" y="3.5" width="6.5" height="6.5" rx="1.6" />
      <rect x="3.5" y="14" width="6.5" height="6.5" rx="1.6" />
      <path d="M14 14H17V17H14Z" />
      <path d="M17.5 17.5H20.5V20.5H17.5Z" />
      <path d="M14 20.5H14.5M20.5 14H20" />
    </svg>
  );
}

export function CardIcon({ size = 18, className }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" className={className} {...SVG_BASE} aria-hidden="true">
      <rect x="3" y="5.5" width="18" height="13" rx="2.8" />
      <path d="M3 10H21" />
      <path d="M7 14.8H11" />
    </svg>
  );
}

export function ScratchCardIcon({ size = 18, className }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" className={className} {...SVG_BASE} aria-hidden="true">
      <rect x="3" y="5.5" width="18" height="13" rx="2.8" />
      <path d="M7.5 9.8H16.5" />
      <path d="M7.5 13.5H13.5" />
    </svg>
  );
}

export function BankIcon({ size = 18, className }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" className={className} {...SVG_BASE} aria-hidden="true">
      <path d="M3.5 9.5L12 4L20.5 9.5" />
      <path d="M4 9.5H20" />
      <path d="M6 10V17.5M10 10V17.5M14 10V17.5M18 10V17.5" />
      <path d="M3 20H21" />
    </svg>
  );
}

export function ShieldIcon({ size = 18, className }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" className={className} {...SVG_BASE} aria-hidden="true">
      <path d="M12 3.5L19 6.2V11.2C19 15.6 16.1 19 12 20.6C7.9 19 5 15.6 5 11.2V6.2L12 3.5Z" />
      <path d="M9.2 12L11.2 14L15 10" />
    </svg>
  );
}

export function SearchIcon({ size = 16, className }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" className={className} {...SVG_BASE} aria-hidden="true">
      <circle cx="11" cy="11" r="6.8" />
      <path d="M16 16L20.2 20.2" />
    </svg>
  );
}

export function TerminalIcon({ size = 16, className }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" className={className} {...SVG_BASE} aria-hidden="true">
      <path d="M4.5 6.5L10 12L4.5 17.5" />
      <path d="M12 18H19.5" />
    </svg>
  );
}

export function ActivityIcon({ size = 16, className }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" className={className} {...SVG_BASE} aria-hidden="true">
      <path d="M3 12H6.5L9.5 4.5L14.5 19.5L17.5 12H21" />
    </svg>
  );
}

export function WalletIcon({ size = 20, className }: IconProps) {
  return (
    <img
      src="/logos/kipay-wallet.svg?v=2"
      alt=""
      aria-hidden="true"
      className={className}
      style={{ height: size, width: 'auto', display: 'block', flexShrink: 0 }}
    />
  );
}

/**
 * Custom Typographic Filled SVG Vietnamese Dong Symbol (đ — ZERO underline, matches Be Vietnam Pro weight)
 */
export function VndSymbol({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 120 144"
      fill="currentColor"
      aria-label="đ"
      className={className}
      style={{
        height: '0.86em',
        width: 'auto',
        display: 'inline-block',
        verticalAlign: '-0.06em',
        flexShrink: 0,
      }}
    >
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M77 14H99V30H115V46H99V132H78V119C71 129 61 134 48 134C24 134 8 116 8 92C8 68 24 50 48 50C61 50 71 55 77 64V46H61V30H77V14ZM53 68C39 68 30 78 30 92C30 106 39 116 53 116C67 116 77 106 77 92C77 78 67 68 53 68Z"
      />
    </svg>
  );
}

export function VndAmount({
  value,
  prefix = '',
}: {
  value: number | string | null | undefined;
  prefix?: string;
}) {
  const num = Number(value ?? 0);
  const formatted = new Intl.NumberFormat('vi-VN').format(Number.isFinite(num) ? Math.trunc(num) : 0);
  return (
    <span style={{ display: 'inline-flex', alignItems: 'baseline', gap: '0.18em', whiteSpace: 'nowrap' }}>
      <span>
        {prefix}
        {formatted}
      </span>
      <VndSymbol />
    </span>
  );
}
