import { useEffect, useRef, useState } from 'react';
import { useI18n } from '../lib/i18n';
import { ChevronDownIcon } from './Icons';

export function FlagVN({ width = 26 }: { width?: number }) {
  const height = Math.round(width * 0.68);
  return (
    <svg width={width} height={height} viewBox="0 0 36 24" fill="none" style={{ borderRadius: 3, display: 'block', flexShrink: 0 }} aria-hidden="true">
      <rect width="36" height="24" rx="2.5" fill="#DA251D" />
      <path
        d="M18 5.2L19.6 10.1H24.8L20.6 13.1L22.2 18L18 15L13.8 18L15.4 13.1L11.2 10.1H16.4L18 5.2Z"
        fill="#FFCD00"
      />
    </svg>
  );
}

export function FlagGB({ width = 26 }: { width?: number }) {
  const height = Math.round(width * 0.68);
  return (
    <svg width={width} height={height} viewBox="0 0 36 24" fill="none" style={{ borderRadius: 3, display: 'block', flexShrink: 0 }} aria-hidden="true">
      <clipPath id="gbClip">
        <rect width="36" height="24" rx="2.5" />
      </clipPath>
      <g clipPath="url(#gbClip)">
        <rect width="36" height="24" fill="#012169" />
        <path d="M0 0L36 24M36 0L0 24" stroke="#FFFFFF" strokeWidth="4.6" />
        <path d="M0 0L36 24M36 0L0 24" stroke="#C8102E" strokeWidth="2.2" />
        <path d="M18 0V24M0 12H36" stroke="#FFFFFF" strokeWidth="6.4" />
        <path d="M18 0V24M0 12H36" stroke="#C8102E" strokeWidth="3.6" />
      </g>
    </svg>
  );
}

export function LanguageSwitcher() {
  const { lang, setLang } = useI18n();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onDocClick = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener('mousedown', onDocClick);
    return () => document.removeEventListener('mousedown', onDocClick);
  }, []);

  return (
    <div ref={ref} style={{ position: 'relative' }}>
      <button
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label="Chọn ngôn ngữ"
        onClick={() => setOpen((v) => !v)}
        className="kp-lang-btn"
      >
        {lang === 'vi' ? <FlagVN width={26} /> : <FlagGB width={26} />}
        <span style={{ color: '#64748B', display: 'inline-flex', alignItems: 'center' }}>
          <ChevronDownIcon size={14} />
        </span>
      </button>

      {open && (
        <div
          role="listbox"
          style={{
            position: 'absolute',
            right: 0,
            top: 'calc(100% + 8px)',
            background: '#FFFFFF',
            border: '1px solid #e2e8f0',
            borderRadius: 12,
            padding: 6,
            minWidth: 164,
            zIndex: 60,
            display: 'grid',
            gap: 4,
          }}
        >
          <button
            type="button"
            role="option"
            aria-selected={lang === 'vi'}
            onClick={() => { setLang('vi'); setOpen(false); }}
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: 12,
              padding: '9px 12px',
              borderRadius: 8,
              border: 0,
              cursor: 'pointer',
              background: lang === 'vi' ? '#EDF4FF' : 'transparent',
              color: '#0C2142',
              fontFamily: 'inherit',
              fontSize: 14,
              fontWeight: lang === 'vi' ? 700 : 500,
            }}
          >
            <span>Tiếng Việt</span>
            <FlagVN width={24} />
          </button>
          <button
            type="button"
            role="option"
            aria-selected={lang === 'en'}
            onClick={() => { setLang('en'); setOpen(false); }}
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: 12,
              padding: '9px 12px',
              borderRadius: 8,
              border: 0,
              cursor: 'pointer',
              background: lang === 'en' ? '#EDF4FF' : 'transparent',
              color: '#0C2142',
              fontFamily: 'inherit',
              fontSize: 14,
              fontWeight: lang === 'en' ? 700 : 500,
            }}
          >
            <span>English</span>
            <FlagGB width={24} />
          </button>
        </div>
      )}
    </div>
  );
}
