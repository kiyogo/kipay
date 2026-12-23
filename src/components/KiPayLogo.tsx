export function KiPayLogo({
  dark = false,
  size = 'md',
}: {
  dark?: boolean;
  size?: 'sm' | 'md' | 'lg';
}) {
  const heightCls = size === 'lg' ? 'h-10' : size === 'sm' ? 'h-6' : 'h-8';
  return (
    <img
      src={dark ? '/logos/kipay-logo-dark.svg' : '/logos/kipay-logo.svg'}
      alt="KiPay"
      width={108}
      height={32}
      className={`${heightCls} w-auto select-none`}
    />
  );
}
