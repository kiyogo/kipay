export function KiPayLogo({
  dark = false,
  size = 'md',
}: {
  dark?: boolean;
  size?: 'md' | 'lg';
}) {
  const iconPx = size === 'lg' ? 38 : 28;
  const textCls = size === 'lg' ? 'text-[28px]' : 'text-[21px]';

  return (
    <span className="inline-flex items-center gap-2.5 select-none">
      <svg
        width={iconPx}
        height={iconPx}
        viewBox="0 0 28 28"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <path d="M5 4.5H9.5V23.5H5V4.5Z" fill={dark ? '#FFFFFF' : '#111318'} />
        <path
          d="M11.5 14L20.2 4.5H25.2L16.3 14L25.5 23.5H20.3L11.5 14Z"
          fill={dark ? '#FFFFFF' : '#111318'}
        />
        <rect x="20" y="4.5" width="4.2" height="4.2" rx="1" fill="#E53924" />
      </svg>
      <span
        className={`${textCls} font-bold tracking-[-0.04em] ${
          dark ? 'text-white' : 'text-[#111318]'
        }`}
      >
        Ki<span className="text-[#E53924]">Pay</span>
      </span>
    </span>
  );
}
