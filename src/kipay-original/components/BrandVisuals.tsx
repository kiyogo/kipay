import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useI18n } from '../lib/i18n';
import { VIETNAM_ALL_BANKS } from '../lib/vietnam-banks';
import { CloseIcon, KiyopayLogo, MailIcon, PhoneIcon, VndAmount } from './Icons';

export function cleanDisplayName(raw: string): string {
  return raw
    .replace(/\s*\(Sandbox\)/gi, '')
    .replace(/\s*\(TheSieuRe\)/gi, '')
    .replace(/\s*\(Tokenized SDK Preview\)/gi, '')
    .replace(/\s*—\s*Mô phỏng Sandbox/gi, '')
    .replace(/\s*—\s*Sandbox Preview/gi, '')
    .replace(/\s*\(Mock\)/gi, '')
    .replace(/\s*\(1 tháng\)/gi, '')
    .replace(/\s*\(K[A-Z]{2}-[A-Z0-9-]+\)/gi, '')
    .trim();
}

export function formatReferenceCode(raw: string): string {
  const trimmed = raw.trim();
  if (!trimmed) return '';
  if (/^KP-[A-Z0-9]+$/i.test(trimmed)) return trimmed.toUpperCase();
  const stripped = trimmed
    .replace(/^(pay|cs|ref)_(sbx|live)_/i, '')
    .replace(/^TXN-/i, '')
    .replace(/[^A-Za-z0-9]/g, '')
    .toUpperCase();
  return `KP-${stripped.slice(0, 16)}`;
}

export function VietQrBadge({ height = 38 }: { height?: number }) {
  return (
    <img
      src="/logos/vietqr.png"
      alt="VietQR"
      style={{ height, width: 'auto', display: 'block', objectFit: 'contain' }}
    />
  );
}

export function CardNetworkMarks({ height = 28 }: { height?: number }) {
  return (
    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 14 }}>
      <img src="/logos/visa.svg" alt="Visa" style={{ height: height * 0.72, width: 'auto', display: 'block' }} />
      <img src="/logos/mastercard.svg" alt="Mastercard" style={{ height, width: 'auto', display: 'block' }} />
      <img src="/logos/jcb.svg" alt="JCB" style={{ height, width: 'auto', display: 'block' }} />
    </span>
  );
}

export function MethodLogo({ code, size = 52 }: { code: string; size?: number }) {
  if (code === 'sandbox_card_preview' || code === 'international_card') {
    return (
      <span
        className="kp-method-logo-slot"
        style={{
          height: size,
          flexDirection: 'column',
          gap: 5,
        }}
      >
        <img
          src="/logos/visa.svg"
          alt="Visa"
          style={{ height: 17, width: 'auto', objectFit: 'contain', display: 'block' }}
        />
        <span style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: 8 }}>
          <img
            src="/logos/mastercard.svg"
            alt="Mastercard"
            style={{ height: 22, width: 'auto', objectFit: 'contain', display: 'block' }}
          />
          <img
            src="/logos/jcb.svg"
            alt="JCB"
            style={{ height: 19, width: 'auto', objectFit: 'contain', display: 'block' }}
          />
        </span>
      </span>
    );
  }

  const logoMap: Record<string, { src: string; alt: string; wide?: boolean; scale?: number }> = {
    bank_transfer_vietqr: { src: '/logos/vietqr.png', alt: 'VietQR', wide: true, scale: 0.88 },
    scratch_card: { src: '/logos/scratch-card.svg', alt: 'Thẻ cào điện thoại', wide: true, scale: 0.88 },
    kipay_wallet: { src: '/logos/kipay-wallet.svg?v=2', alt: 'Ví KIPAY', wide: true, scale: 0.78 },
    domestic_atm_napas: { src: '/logos/napas.png', alt: 'NAPAS', wide: true, scale: 0.72 },
    internet_banking: { src: '/logos/VCB.png', alt: 'Internet Banking', wide: true, scale: 0.84 },
    ewallet_zalopay: { src: '/logos/zalopay.png', alt: 'ZaloPay', scale: 0.88 },
    ewallet_momo: { src: '/logos/momo.png', alt: 'MoMo', scale: 0.88 },
    ewallet_vnpay: { src: '/logos/vnpay.png', alt: 'VNPAY', scale: 0.88 },
    apple_pay: { src: '/logos/applepay.svg', alt: 'Apple Pay', wide: true, scale: 0.82 },
    google_pay: { src: '/logos/googlepay.svg', alt: 'Google Pay', wide: true, scale: 0.82 },
  };

  const entry = logoMap[code] ?? logoMap.bank_transfer_vietqr!;

  return (
    <span
      className="kp-method-logo-slot"
      style={{
        height: size,
      }}
    >
      <img
        src={entry.src}
        alt={entry.alt}
        style={{
          maxWidth: '100%',
          maxHeight: Math.round(size * (entry.scale ?? 0.86)),
          objectFit: 'contain',
          display: 'block',
          borderRadius: entry.wide ? 0 : 11,
        }}
      />
    </span>
  );
}

export function BankLogoChip({ code, name, logo }: { code: string; name: string; logo?: string }) {
  return (
    <img
      src={logo ?? `/logos/banks/${code}.png`}
      alt={name}
      title={name}
      style={{
        height: 26,
        maxWidth: 108,
        width: 'auto',
        objectFit: 'contain',
        display: 'block',
        background: 'transparent',
      }}
    />
  );
}

/**
 * Clean Frameless Transparent Bank Logo Row + Interactive Searchable Modal for All 42+ Vietnamese Banks
 */
export function BankCircleRow({ visibleCount = 8 }: { banks?: Array<{ code: string; shortName: string }>; visibleCount?: number }) {
  const { t } = useI18n();
  const [modalOpen, setModalOpen] = useState(false);

  const shown = VIETNAM_ALL_BANKS.slice(0, visibleCount);
  const remaining = Math.max(0, VIETNAM_ALL_BANKS.length - shown.length);

  useEffect(() => {
    if (!modalOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setModalOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [modalOpen]);

  return (
    <>
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          flexWrap: 'wrap',
          gap: '16px 22px',
          maxWidth: visibleCount > 10 ? 1080 : 540,
          margin: '0 auto',
        }}
      >
        {shown.map((b) => (
          <button
            key={b.code}
            type="button"
            title={b.fullName}
            onClick={() => setModalOpen(true)}
            style={{
              background: 'transparent',
              border: 0,
              padding: '4px 2px',
              cursor: 'pointer',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <img
              src={b.logo}
              alt={b.shortName}
              style={{
                height: 22,
                maxWidth: 88,
                width: 'auto',
                objectFit: 'contain',
                display: 'block',
                background: 'transparent',
              }}
            />
          </button>
        ))}

        {remaining > 0 && (
          <button
            type="button"
            onClick={() => setModalOpen(true)}
            aria-label={t(`Xem thêm ${remaining} ngân hàng hỗ trợ`, `View ${remaining} more supported banks`)}
            style={{
              background: '#EDF4FF',
              color: '#1456C6',
              border: 0,
              borderRadius: 999,
              padding: '6px 13px',
              fontFamily: 'inherit',
              fontWeight: 700,
              fontSize: 13.5,
              cursor: 'pointer',
              transition: 'background-color 140ms ease',
            }}
          >
            +{remaining}
          </button>
        )}
      </div>

      {/* Clean Minimal 40-Bank Grid Modal (No Title, No Search Box) */}
      {modalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={t('Ngân hàng hỗ trợ VietQR', 'Supported VietQR Banks')}
          onClick={() => setModalOpen(false)}
          style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(11, 31, 58, 0.36)',
            zIndex: 100,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: 20,
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              position: 'relative',
              background: '#FFFFFF',
              borderRadius: 22,
              width: '100%',
              maxWidth: 740,
              maxHeight: '82vh',
              display: 'flex',
              flexDirection: 'column',
              overflow: 'hidden',
            }}
          >
            <button
              type="button"
              aria-label={t('Đóng', 'Close')}
              onClick={() => setModalOpen(false)}
              style={{
                position: 'absolute',
                top: 14,
                right: 14,
                zIndex: 3,
                background: '#F4F6FA',
                color: '#334155',
                border: 0,
                width: 34,
                height: 34,
                borderRadius: 10,
                cursor: 'pointer',
                display: 'grid',
                placeItems: 'center',
              }}
            >
              <CloseIcon size={17} />
            </button>

            <div className="kp-bank-modal-grid kp-hide-scrollbar">
              {VIETNAM_ALL_BANKS.map((bank) => (
                <div
                  key={bank.code}
                  title={bank.fullName}
                  style={{
                    background: '#F6F8FC',
                    borderRadius: 14,
                    padding: '16px 12px 12px',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: 10,
                    textAlign: 'center',
                  }}
                >
                  <img
                    src={bank.logo}
                    alt={bank.shortName}
                    style={{
                      height: 28,
                      maxWidth: 112,
                      width: 'auto',
                      objectFit: 'contain',
                      display: 'block',
                      background: 'transparent',
                    }}
                  />
                  <span style={{ fontSize: 12.5, fontWeight: 600, color: '#334155' }}>
                    {bank.shortName}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export function TelcoBadge({ telco, height = 24 }: { telco: string; height?: number }) {
  const key = telco.toUpperCase();
  const map: Record<string, { src: string; scale?: number }> = {
    VIETTEL: { src: '/logos/viettel.svg', scale: 0.9 },
    VINAPHONE: { src: '/logos/vinaphone.svg', scale: 0.92 },
    MOBIFONE: { src: '/logos/mobifone.svg', scale: 0.72 },
    VNMOBI: { src: '/logos/vnmobi.svg', scale: 1.18 },
    ZING: { src: '/logos/zing.svg', scale: 1.1 },
    GARENA: { src: '/logos/garena.svg', scale: 0.96 },
    VCOIN: { src: '/logos/vcoin.png', scale: 0.95 },
    SCOIN: { src: '/logos/scoin.png', scale: 1.08 },
  };
  const entry = map[key];
  if (entry) {
    const targetH = Math.round(height * (entry.scale ?? 1));
    return (
      <span
        style={{
          width: '100%',
          height: Math.max(height, 28),
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <img
          src={entry.src}
          alt={telco}
          style={{
            maxWidth: '100%',
            maxHeight: targetH,
            width: 'auto',
            height: 'auto',
            objectFit: 'contain',
            display: 'block',
          }}
        />
      </span>
    );
  }
  return (
    <span style={{ fontWeight: 800, fontSize: 14, color: '#0C2142', letterSpacing: '0.03em', lineHeight: 1 }}>
      {telco}
    </span>
  );
}

/**
 * Ultra-Simple Clean Gateway Footer
 */
export function GatewayFooter() {
  const { t } = useI18n();
  return (
    <footer className="kp-footer-bar">
      <div className="kp-container-narrow kp-footer-inner">
        <div className="kp-footer-left">
          <Link to="/">
            <KiyopayLogo height={32} />
          </Link>

          <a
            href="tel:19000000"
            style={{ display: 'inline-flex', alignItems: 'center', gap: 7, color: '#0C2142', fontWeight: 600, fontSize: 14 }}
          >
            <PhoneIcon size={15} />
            <span>1900 0000</span>
          </a>

          <a
            href="mailto:support@kiyo.vn"
            style={{ display: 'inline-flex', alignItems: 'center', gap: 7, color: '#1456C6', fontWeight: 600, fontSize: 14 }}
          >
            <MailIcon size={15} />
            <span>support@kiyo.vn</span>
          </a>
        </div>

        <div style={{ fontSize: 13, color: '#94A3B8', display: 'inline-flex', alignItems: 'center', gap: 12 }}>
          <span>© {new Date().getFullYear()} KIPAY</span>
          <span>{t('Hỗ trợ 24/7', '24/7 Support')}</span>
        </div>
      </div>
    </footer>
  );
}

export function HeroCheckoutIllustration() {
  const { t } = useI18n();
  return (
    <div className="kp-home-monolith">
      <div className="kp-home-monolith-head">
        <span className="kp-home-mono-pill">
          <span className="kp-dot kp-dot-green" />
          SANDBOX 24/7
        </span>
        <span className="mono kp-home-mono-endpoint">POST /v1/payments</span>
      </div>

      <div className="kp-home-qr-sheet">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 18 }}>
          <VietQrBadge height={30} />
          <img src="/logos/napas.png" alt="NAPAS 247" style={{ height: 20, objectFit: 'contain' }} />
        </div>

        <div className="kp-home-qr-row">
          <div className="kp-qr-frame" style={{ width: 146, height: 146, padding: 11 }}>
            <span className="kp-qr-corner tl" />
            <span className="kp-qr-corner tr" />
            <span className="kp-qr-corner bl" />
            <span className="kp-qr-corner br" />
            <svg viewBox="0 0 156 156" width="124" height="124" fill="none" aria-hidden="true">
              <rect x="6" y="6" width="42" height="42" rx="7" stroke="#0C2142" strokeWidth="6" />
              <rect x="18" y="18" width="18" height="18" rx="3" fill="#1456C6" />
              <rect x="108" y="6" width="42" height="42" rx="7" stroke="#0C2142" strokeWidth="6" />
              <rect x="120" y="18" width="18" height="18" rx="3" fill="#0C2142" />
              <rect x="6" y="108" width="42" height="42" rx="7" stroke="#0C2142" strokeWidth="6" />
              <rect x="18" y="120" width="18" height="18" rx="3" fill="#0C2142" />
              <rect x="66" y="10" width="12" height="12" rx="2.5" fill="#0C2142" />
              <rect x="66" y="34" width="12" height="20" rx="2.5" fill="#1456C6" />
              <rect x="10" y="66" width="24" height="12" rx="2.5" fill="#0C2142" />
              <rect x="44" y="66" width="14" height="14" rx="2.5" fill="#1456C6" />
              <rect x="66" y="66" width="24" height="24" rx="6" fill="#0C2142" />
              <rect x="100" y="66" width="16" height="12" rx="2.5" fill="#0C2142" />
              <rect x="124" y="66" width="24" height="12" rx="2.5" fill="#1456C6" />
              <rect x="66" y="102" width="14" height="24" rx="2.5" fill="#0C2142" />
              <rect x="92" y="98" width="20" height="16" rx="2.5" fill="#1456C6" />
              <rect x="120" y="98" width="26" height="16" rx="2.5" fill="#0C2142" />
              <rect x="92" y="124" width="26" height="22" rx="3" fill="#0C2142" />
              <rect x="126" y="124" width="20" height="22" rx="3" fill="#1456C6" />
            </svg>
          </div>

          <div className="kp-home-qr-meta">
            <div style={{ fontSize: 13, fontWeight: 700, color: '#64748B' }}>KiShop</div>
            <div className="tabular" style={{ fontSize: 30, fontWeight: 800, color: '#0C2142', lineHeight: 1.15, margin: '4px 0 12px' }}>
              <VndAmount value={250000} />
            </div>
            <span className="kp-tag kp-tag-success">{t('Khớp lệnh tự động', 'Instant match')}</span>
          </div>
        </div>
      </div>

      <div className="kp-home-monolith-rail">
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: 12, flexWrap: 'wrap' }}>
          <img src="/logos/visa-white.svg" alt="Visa" style={{ height: 15 }} />
          <img src="/logos/mastercard.svg" alt="Mastercard" style={{ height: 21 }} />
          <img src="/logos/jcb.svg" alt="JCB" style={{ height: 20 }} />
          <img src="/logos/momo.png" alt="MoMo" style={{ height: 22, borderRadius: 6 }} />
          <img src="/logos/zalopay.png" alt="ZaloPay" style={{ height: 22, borderRadius: 6 }} />
        </div>
        <span style={{ fontSize: 12, fontWeight: 600, color: 'rgba(255,255,255,0.72)' }}>
          {t('VietQR · Thẻ · Ví', 'VietQR · Cards · Wallets')}
        </span>
      </div>
    </div>
  );
}

export function PaymentFlowGraphic() {
  const steps = [
    { label: 'API v1', sub: 'Khởi tạo đơn', color: '#0C2142' },
    { label: 'Checkout', sub: 'VietQR · Thẻ', color: '#1456C6' },
    { label: 'Xác nhận', sub: 'Tự động 24/7', color: '#0A6847' },
    { label: 'Webhook', sub: 'Cập nhật ngay', color: '#0C2142' },
  ];
  return (
    <div className="kp-grid-4">
      {steps.map((s, i) => (
        <div
          key={s.label}
          style={{
            background: '#F5F8FC',
            borderRadius: 16,
            padding: '20px 18px',
            display: 'flex',
            alignItems: 'center',
            gap: 14,
          }}
        >
          <div
            style={{
              width: 42,
              height: 42,
              borderRadius: 12,
              background: s.color,
              color: '#FFFFFF',
              display: 'grid',
              placeItems: 'center',
              fontWeight: 800,
              fontSize: 16,
              flexShrink: 0,
            }}
          >
            {i + 1}
          </div>
          <div>
            <div style={{ fontWeight: 700, color: '#0C2142', fontSize: 16 }}>{s.label}</div>
            <div style={{ fontSize: 13.5, color: '#64748B' }}>{s.sub}</div>
          </div>
        </div>
      ))}
    </div>
  );
}

export function MiniAreaChart({ values }: { values: number[] }) {
  const pts = values.length >= 2 ? values : [12, 24, 18, 36, 30, 48, 42];
  const max = Math.max(1, ...pts);
  const w = 260;
  const h = 76;
  const coords = pts.map((v, i) => {
    const x = (i / (pts.length - 1)) * w;
    const y = h - 8 - (v / max) * (h - 16);
    return `${x.toFixed(1)},${y.toFixed(1)}`;
  });
  const linePath = `M ${coords.join(' L ')}`;
  const areaPath = `${linePath} L ${w},${h} L 0,${h} Z`;

  return (
    <svg viewBox={`0 0 ${w} ${h}`} width="100%" height={h} preserveAspectRatio="none" aria-hidden="true">
      <defs>
        <linearGradient id="kpBlueFade" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#1456C6" stopOpacity="0.16" />
          <stop offset="100%" stopColor="#1456C6" stopOpacity="0.0" />
        </linearGradient>
      </defs>
      <path d={areaPath} fill="url(#kpBlueFade)" />
      <path d={linePath} fill="none" stroke="#1456C6" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
