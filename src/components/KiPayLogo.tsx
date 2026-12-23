interface KiPayLogoProps {
  dark?: boolean;
  size?: 'sm' | 'md' | 'lg';
}

export function KiPayLogo({ dark = false, size = 'md' }: KiPayLogoProps) {
  const boxSize = size === 'sm' ? 'h-8 w-8' : size === 'lg' ? 'h-10 w-10' : 'h-9 w-9';
  const textSize = size === 'sm' ? 'text-lg' : size === 'lg' ? 'text-2xl' : 'text-xl';

  return (
    <span className="inline-flex items-center gap-2.5 select-none">
      <span
        className={`${boxSize} relative inline-flex items-center justify-center rounded-xl transition-transform duration-200 ${
          dark ? 'bg-[#FAF9F6] text-[#0C0F14]' : 'bg-[#0C0F14] text-[#FAF9F6]'
        }`}
      >
        <svg viewBox="0 0 32 32" className="h-5 w-5" fill="none" aria-hidden="true">
          <path
            d="M8 6.5H13.2V14.8L20.4 6.5H25.8L17.8 15.3L26.2 25.5H20.4L13.2 16.7V25.5H8V6.5Z"
            fill="currentColor"
          />
        </svg>
        <span
          className="absolute -top-0.5 -right-0.5 h-2.5 w-2.5 rounded-full bg-[#FF542E] ring-2 ring-[#FAF9F6]"
          style={dark ? { boxShadow: '0 0 0 2px #0C0F14' } : undefined}
        />
      </span>
      <span
        className={`${textSize} font-extrabold tracking-tight ${
          dark ? 'text-[#FAF9F6]' : 'text-[#0C0F14]'
        }`}
      >
        Ki<span className="text-[#FF542E]">Pay</span>
      </span>
    </span>
  );
}
