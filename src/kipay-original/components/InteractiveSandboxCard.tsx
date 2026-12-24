import React, { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { useI18n } from '../lib/i18n';
import { AlertIcon } from './Icons';

interface InteractiveSandboxCardProps {
  amountLabel: React.ReactNode;
  submitting: boolean;
  onSubmitToken: (payload: {
    brand: 'VISA' | 'MASTERCARD' | 'JCB' | 'AMEX';
    last4: string;
    holderName: string;
    expiry: string;
    outcome: 'succeed' | 'fail_3ds' | 'declined';
  }) => Promise<void>;
}

type FocusTarget = 'number' | 'holder' | 'expiry' | 'cvv' | null;
type DetectedCardNetwork =
  | 'VISA'
  | 'MASTERCARD'
  | 'NAPAS'
  | 'JCB'
  | 'AMEX'
  | 'UNIONPAY'
  | 'DISCOVER'
  | 'DINERS';

const CARD_THEME_POOL: readonly string[] = [
  '/logos/card-themes/card-01.jpg',
  '/logos/card-themes/card-02.jpg',
  '/logos/card-themes/card-03.jpg',
  '/logos/card-themes/card-04.jpg',
  '/logos/card-themes/card-05.jpg',
];

function detectCardNetwork(digits: string): DetectedCardNetwork {
  if (/^9704/.test(digits)) return 'NAPAS';
  if (/^(5[1-5]|2[2-7])/.test(digits)) return 'MASTERCARD';
  if (/^35/.test(digits)) return 'JCB';
  if (/^3[47]/.test(digits)) return 'AMEX';
  if (/^62/.test(digits)) return 'UNIONPAY';
  if (/^(6011|65|64[4-9])/.test(digits)) return 'DISCOVER';
  if (/^(30[0-5]|36|38|39)/.test(digits)) return 'DINERS';
  return 'VISA';
}

function toApiBrand(network: DetectedCardNetwork): 'VISA' | 'MASTERCARD' | 'JCB' | 'AMEX' {
  if (network === 'MASTERCARD' || network === 'JCB' || network === 'AMEX') return network;
  return 'VISA';
}

function formatCardGroups(rawDigits: string): string {
  return rawDigits.replace(/(\d{4})(?=\d)/g, '$1 ');
}

function formatExpiryInput(raw: string): string {
  const digits = raw.replace(/\D/g, '').slice(0, 4);
  if (digits.length <= 2) return digits;
  return `${digits.slice(0, 2)}/${digits.slice(2)}`;
}

function RealisticEmvChip() {
  return (
    <img
      src="/logos/card-chip.svg?v=2"
      alt=""
      aria-hidden="true"
      style={{ width: 52, height: 38, display: 'block', objectFit: 'contain' }}
    />
  );
}

/**
 * 100% Official Card Network Logos (All 8 Major Networks)
 */
function OfficialCardNetworkLogo({
  network,
  animate = false,
}: {
  network: DetectedCardNetwork;
  animate?: boolean;
}) {
  const logoMap: Record<DetectedCardNetwork, { src: string; alt: string; height: number; pill?: boolean }> = {
    VISA: { src: '/logos/visa-white.svg', alt: 'VISA', height: 24 },
    MASTERCARD: { src: '/logos/mastercard-card.svg', alt: 'Mastercard', height: 38 },
    JCB: { src: '/logos/jcb.svg', alt: 'JCB', height: 32 },
    AMEX: { src: '/logos/amex.svg', alt: 'American Express', height: 34 },
    UNIONPAY: { src: '/logos/unionpay.svg', alt: 'UnionPay', height: 30 },
    DISCOVER: { src: '/logos/discover.svg', alt: 'Discover', height: 24, pill: true },
    DINERS: { src: '/logos/diners.svg', alt: 'Diners Club', height: 26, pill: true },
    NAPAS: { src: '/logos/napas.png', alt: 'NAPAS', height: 22, pill: true },
  };

  const entry = logoMap[network];

  if (entry.pill) {
    return (
      <span
        className={animate ? 'kp-cc-char-in' : undefined}
        style={{
          background: 'rgba(255, 255, 255, 0.94)',
          borderRadius: 7,
          padding: '5px 9px',
          display: 'inline-flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <img
          src={entry.src}
          alt={entry.alt}
          style={{ height: entry.height, width: 'auto', maxWidth: 96, objectFit: 'contain', display: 'block' }}
        />
      </span>
    );
  }

  return (
    <img
      src={entry.src}
      alt={entry.alt}
      className={animate ? 'kp-cc-char-in' : undefined}
      style={{
        height: entry.height,
        width: 'auto',
        maxWidth: 88,
        objectFit: 'contain',
        display: 'block',
        borderRadius: network === 'AMEX' ? 5 : 0,
      }}
    />
  );
}

export function InteractiveSandboxCard({
  amountLabel,
  submitting,
  onSubmitToken,
}: InteractiveSandboxCardProps) {
  const { t } = useI18n();

  // Randomize luxury card theme on every mount
  const [cardThemeUrl] = useState<string>(
    () => CARD_THEME_POOL[Math.floor(Math.random() * CARD_THEME_POOL.length)]!,
  );

  const [rawDigits, setRawDigits] = useState('');
  const [holderName, setHolderName] = useState('');
  const [expiryDigits, setExpiryDigits] = useState('');
  const [cvv, setCvv] = useState('');
  const [focusTarget, setFocusTarget] = useState<FocusTarget>(null);
  const [fieldErrors, setFieldErrors] = useState<{
    number?: string;
    holder?: string;
    expiry?: string;
    cvv?: string;
  }>({});

  // Refs on card face for the sliding glass focus box
  const stageRef = useRef<HTMLDivElement | null>(null);
  const numberBoxRef = useRef<HTMLButtonElement | null>(null);
  const holderBoxRef = useRef<HTMLDivElement | null>(null);
  const expiryBoxRef = useRef<HTMLDivElement | null>(null);

  // Refs on form inputs
  const numberInputRef = useRef<HTMLInputElement | null>(null);
  const holderInputRef = useRef<HTMLInputElement | null>(null);
  const expiryInputRef = useRef<HTMLInputElement | null>(null);
  const cvvInputRef = useRef<HTMLInputElement | null>(null);
  const submitBtnRef = useRef<HTMLButtonElement | null>(null);

  const [focusRect, setFocusRect] = useState<{ x: number; y: number; w: number; h: number } | null>(null);
  const wasFocusVisibleRef = useRef(false);
  const [animateGlide, setAnimateGlide] = useState(false);

  const network = useMemo(() => detectCardNetwork(rawDigits), [rawDigits]);
  const initialNetworkRef = useRef(network);
  const hasNetworkSwitchedRef = useRef(false);
  if (network !== initialNetworkRef.current) {
    hasNetworkSwitchedRef.current = true;
  }
  const isFlipped = focusTarget === 'cvv';
  const showFocusBox = focusTarget === 'number' || focusTarget === 'holder' || focusTarget === 'expiry';
  const formattedNumber = useMemo(() => formatCardGroups(rawDigits), [rawDigits]);
  const formattedExpiry = useMemo(() => formatExpiryInput(expiryDigits), [expiryDigits]);

  const expChars = [
    expiryDigits[0] ?? '0',
    expiryDigits[1] ?? '0',
    expiryDigits[2] ?? '0',
    expiryDigits[3] ?? '0',
  ];

  const updateFocusBox = () => {
    const targetEl =
      focusTarget === 'number'
        ? numberBoxRef.current
        : focusTarget === 'holder'
          ? holderBoxRef.current
          : focusTarget === 'expiry'
            ? expiryBoxRef.current
            : null;

    if (!targetEl) return;

    setFocusRect({
      x: targetEl.offsetLeft,
      y: targetEl.offsetTop,
      w: targetEl.offsetWidth,
      h: targetEl.offsetHeight,
    });
  };

  useLayoutEffect(() => {
    const isNowVisible = focusTarget === 'number' || focusTarget === 'holder' || focusTarget === 'expiry';
    // Only glide transform/size when moving between two already-visible fields; snap instantly on first focus
    setAnimateGlide(isNowVisible && wasFocusVisibleRef.current);
    wasFocusVisibleRef.current = isNowVisible;
    updateFocusBox();
  }, [focusTarget]);

  useEffect(() => {
    const onResize = () => updateFocusBox();
    window.addEventListener('resize', onResize);
    const stageEl = stageRef.current;
    let ro: ResizeObserver | null = null;
    if (stageEl && typeof ResizeObserver !== 'undefined') {
      ro = new ResizeObserver(onResize);
      ro.observe(stageEl);
    }
    return () => {
      window.removeEventListener('resize', onResize);
      ro?.disconnect();
    };
  }, [focusTarget]);

  const isFormInput = (el: EventTarget | null): boolean =>
    el === numberInputRef.current ||
    el === holderInputRef.current ||
    el === expiryInputRef.current ||
    el === cvvInputRef.current;

  const handleFieldBlur = (field: FocusTarget) => (e: React.FocusEvent<HTMLInputElement>) => {
    // If focus is moving directly to another card form input, keep focusTarget live so the white box glides smoothly!
    if (isFormInput(e.relatedTarget)) return;
    setFocusTarget((curr) => (curr === field ? null : curr));
  };

  // Clicking anywhere outside the card inputs/labels/field boxes ALWAYS blurs and hides the focus frame.
  // Also clicking into any input, tooltip, or anywhere except Submit immediately dismisses active validation popovers.
  useEffect(() => {
    const onPointerDown = (e: PointerEvent) => {
      const target = e.target as Node | null;
      if (!target) return;

      if (!submitBtnRef.current?.contains(target)) {
        setFieldErrors((prev) => (Object.keys(prev).length > 0 ? {} : prev));
      }

      if (target instanceof Element && target.closest('[data-kp-cc-keep="true"]')) return;

      const active = document.activeElement as HTMLElement | null;
      if (active && isFormInput(active)) {
        active.blur();
      }
      setFocusTarget(null);
    };
    document.addEventListener('pointerdown', onPointerDown, true);
    return () => document.removeEventListener('pointerdown', onPointerDown, true);
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (rawDigits.length < 12) {
      setFieldErrors({ number: t('Vui lòng nhập đầy đủ số thẻ', 'Please enter a valid card number') });
      numberInputRef.current?.focus();
      return;
    }

    const mm = Number(expiryDigits.slice(0, 2));
    if (expiryDigits.length < 4 || mm < 1 || mm > 12) {
      setFieldErrors({ expiry: t('Vui lòng nhập ngày hết hạn hợp lệ', 'Please enter a valid expiry') });
      expiryInputRef.current?.focus();
      return;
    }

    const minCvv = network === 'AMEX' ? 4 : 3;
    if (cvv.trim().length < minCvv) {
      setFieldErrors({ cvv: t('Vui lòng nhập mã CVV', 'Please enter CVV') });
      cvvInputRef.current?.focus();
      return;
    }

    if (holderName.trim().length < 2) {
      setFieldErrors({ holder: t('Vui lòng nhập tên chủ thẻ', 'Please enter the cardholder name') });
      holderInputRef.current?.focus();
      return;
    }

    setFieldErrors({});
    await onSubmitToken({
      brand: toApiBrand(network),
      last4: rawDigits.slice(-4).padStart(4, '0'),
      holderName: holderName.trim().toUpperCase(),
      expiry: `${expiryDigits.slice(0, 2)}/${expiryDigits.slice(2, 4)}`,
      outcome: 'succeed',
    });
  };

  const numberGroups = [0, 1, 2, 3];

  return (
    <div className="kp-cc-wrap">
      {/* 3D Interactive Card Stage (5 Random Luxury Textures, Zero Dark Shadows) */}
      <div ref={stageRef} className="kp-cc-stage">
        <div className={`kp-cc-item ${isFlipped ? 'is-flipped' : ''}`}>
          {/* FRONT FACE */}
          <div className="kp-cc-side">
            <img src={cardThemeUrl} alt="" className="kp-cc-cover" />
            <div className="kp-cc-scrim" />

            {/* Sliding Morphing Glass Focus Frame — synchronized left/top/width/height (zero GPU/layout desync or edge overflow) */}
            {focusRect && (
              <div
                className={`kp-cc-focus ${showFocusBox ? 'is-active' : ''}`}
                style={{
                  left: `${focusRect.x}px`,
                  top: `${focusRect.y}px`,
                  width: `${focusRect.w}px`,
                  height: `${focusRect.h}px`,
                  transition: animateGlide
                    ? 'left 0.3s cubic-bezier(0.22, 1, 0.36, 1), top 0.3s cubic-bezier(0.22, 1, 0.36, 1), width 0.3s cubic-bezier(0.22, 1, 0.36, 1), height 0.3s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.2s ease'
                    : 'opacity 0.2s ease',
                }}
              />
            )}

            <div className="kp-cc-front-content">
              {/* Top: Unified Metallic EMV Chip + Official Auto-Detected Card Network Logo */}
              <div className="kp-cc-top">
                <RealisticEmvChip />
                <div key={network} style={{ height: 38, display: 'flex', alignItems: 'center' }}>
                  <OfficialCardNetworkLogo network={network} animate={hasNetworkSwitchedRef.current} />
                </div>
              </div>

              {/* Center: Animated 16-Slot Number (only typed digits animate — zero jump on placeholders) */}
              <button
                ref={numberBoxRef}
                type="button"
                tabIndex={-1}
                data-kp-cc-keep="true"
                className="kp-cc-number-btn"
                onMouseDown={(e) => e.preventDefault()}
                onClick={() => numberInputRef.current?.focus()}
              >
                {numberGroups.map((groupIdx) => (
                  <span key={groupIdx} className="kp-cc-num-group">
                    {[0, 1, 2, 3].map((offset) => {
                      const pos = groupIdx * 4 + offset;
                      const typedDigit = rawDigits[pos];
                      const displayChar = typedDigit
                        ? pos >= 4 && pos <= 11
                          ? '*'
                          : typedDigit
                        : '#';
                      return (
                        <span key={pos} className="kp-cc-num-slot">
                          <span key={`${pos}-${displayChar}`} className={typedDigit ? 'kp-cc-char-in' : undefined}>
                            {displayChar}
                          </span>
                        </span>
                      );
                    })}
                  </span>
                ))}
              </button>

              {/* Bottom: Card Holder + Numeric 00/00 Expiry */}
              <div className="kp-cc-bottom">
                <div
                  ref={holderBoxRef}
                  data-kp-cc-keep="true"
                  className="kp-cc-info-box"
                  style={{ flex: 1 }}
                  onMouseDown={(e) => e.preventDefault()}
                  onClick={() => holderInputRef.current?.focus()}
                >
                  <div className="kp-cc-holder-label">{t('Chủ thẻ', 'Card Holder')}</div>
                  <div className="kp-cc-holder-name">
                    {holderName.trim().length > 0 ? (
                      holderName
                        .replace(/\s\s+/g, ' ')
                        .slice(0, 24)
                        .split('')
                        .map((ch, idx) => (
                          <span
                            key={`${idx}-${ch}`}
                            className="kp-cc-name-char"
                            style={{ whiteSpace: ch === ' ' ? 'pre' : undefined }}
                          >
                            {ch}
                          </span>
                        ))
                    ) : (
                      <span>{t('HỌ VÀ TÊN', 'FULL NAME')}</span>
                    )}
                  </div>
                </div>

                <div
                  ref={expiryBoxRef}
                  data-kp-cc-keep="true"
                  className="kp-cc-date-box"
                  onMouseDown={(e) => e.preventDefault()}
                  onClick={() => expiryInputRef.current?.focus()}
                >
                  <div className="kp-cc-holder-label">{t('Hết hạn', 'Expires')}</div>
                  <div className="kp-cc-date-val">
                    <span className="kp-cc-date-slot">
                      <span key={`e0-${expChars[0]}`} className={expiryDigits[0] ? 'kp-cc-char-in' : undefined}>{expChars[0]}</span>
                    </span>
                    <span className="kp-cc-date-slot">
                      <span key={`e1-${expChars[1]}`} className={expiryDigits[1] ? 'kp-cc-char-in' : undefined}>{expChars[1]}</span>
                    </span>
                    <span style={{ margin: '0 2px' }}>/</span>
                    <span className="kp-cc-date-slot">
                      <span key={`e2-${expChars[2]}`} className={expiryDigits[2] ? 'kp-cc-char-in' : undefined}>{expChars[2]}</span>
                    </span>
                    <span className="kp-cc-date-slot">
                      <span key={`e3-${expChars[3]}`} className={expiryDigits[3] ? 'kp-cc-char-in' : undefined}>{expChars[3]}</span>
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* BACK FACE (3D Flipped on CVV Focus) */}
          <div className="kp-cc-side kp-cc-side-back">
            <img src={cardThemeUrl} alt="" className="kp-cc-cover" style={{ transform: 'scaleX(-1)' }} />
            <div className="kp-cc-scrim" />

            <div className="kp-cc-back-content">
              <div className="kp-cc-band" />
              <div className="kp-cc-cvv-area">
                <div className="kp-cc-cvv-title">CVV</div>
                <div className="kp-cc-cvv-strip">
                  {cvv.split('').map((_, idx) => (
                    <span key={idx} className="kp-cc-char-in">
                      *
                    </span>
                  ))}
                </div>
              </div>
              <div style={{ padding: '0 22px', display: 'flex', justifyContent: 'flex-end', opacity: 0.85 }}>
                <OfficialCardNetworkLogo network={network} />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Clean Flat Form: Số thẻ -> Ngày hết hạn -> CVV -> Tên chủ thẻ (bottom) */}
      <form onSubmit={handleSubmit} noValidate autoComplete="off" style={{ display: 'grid', gap: 15 }}>
        <div style={{ position: 'relative' }}>
          <div
            className="kp-label"
            data-kp-cc-keep="true"
            style={{ display: 'block', marginBottom: 6, cursor: 'default' }}
            onMouseDown={(e) => {
              e.preventDefault();
              numberInputRef.current?.focus();
            }}
          >
            {t('Số thẻ', 'Card Number')}
          </div>
          <input
            id="kp-f1"
            name="kp_f1"
            type="text"
            data-kp-cc-keep="true"
            ref={numberInputRef}
            inputMode="numeric"
            placeholder="0000 0000 0000 0000"
            className={`kp-cc-input mono tabular ${fieldErrors.number ? 'is-error' : ''}`}
            value={formattedNumber}
            onFocus={() => setFocusTarget('number')}
            onBlur={handleFieldBlur('number')}
            onKeyDown={(e) => {
              const el = e.currentTarget;
              const hasSelection = (el.selectionStart ?? 0) !== (el.selectionEnd ?? 0);
              const atEnd = (el.selectionStart ?? 0) === el.value.length;
              if (e.key === 'Enter' && rawDigits.length >= 12) {
                e.preventDefault();
                expiryInputRef.current?.focus();
              } else if (!hasSelection && atEnd && rawDigits.length === 16 && /^\d$/.test(e.key) && !e.ctrlKey && !e.metaKey && !e.altKey) {
                e.preventDefault();
                setExpiryDigits((prev) => (prev + e.key).slice(0, 4));
                expiryInputRef.current?.focus();
              }
            }}
            onChange={(e) => {
              const prevLen = rawDigits.length;
              const digits = e.target.value.replace(/\D/g, '').slice(0, 16);
              setRawDigits(digits);
              if (fieldErrors.number) setFieldErrors((p) => ({ ...p, number: undefined }));
              if (digits.length === 16 && prevLen < 16) {
                expiryInputRef.current?.focus();
              }
            }}
            autoComplete="one-time-code"
            spellCheck={false}
            data-lpignore="true"
            data-1p-ignore="true"
            data-form-type="other"
          />
          {fieldErrors.number && (
            <div className="kp-field-error-tip" role="alert">
              <span className="kp-field-error-icon"><AlertIcon size={14} /></span>
              <span>{fieldErrors.number}</span>
            </div>
          )}
        </div>

        <div className="kp-cc-row">
          <div style={{ position: 'relative' }}>
            <div
              className="kp-label"
              data-kp-cc-keep="true"
              style={{ display: 'block', marginBottom: 6, cursor: 'default' }}
              onMouseDown={(e) => {
                e.preventDefault();
                expiryInputRef.current?.focus();
              }}
            >
              {t('Ngày hết hạn', 'Expiration Date')}
            </div>
            <input
              id="kp-f2"
              name="kp_f2"
              type="text"
              data-kp-cc-keep="true"
              ref={expiryInputRef}
              inputMode="numeric"
              placeholder="00/00"
              maxLength={5}
              className={`kp-cc-input mono tabular ${fieldErrors.expiry ? 'is-error' : ''}`}
              value={formattedExpiry}
              onFocus={() => setFocusTarget('expiry')}
              onBlur={handleFieldBlur('expiry')}
              onKeyDown={(e) => {
                const el = e.currentTarget;
                const hasSelection = (el.selectionStart ?? 0) !== (el.selectionEnd ?? 0);
                const atEnd = (el.selectionStart ?? 0) === el.value.length;
                if (e.key === 'Backspace' && expiryDigits.length === 0) {
                  e.preventDefault();
                  numberInputRef.current?.focus();
                } else if (e.key === 'Enter' && expiryDigits.length === 4) {
                  e.preventDefault();
                  cvvInputRef.current?.focus();
                } else if (!hasSelection && atEnd && expiryDigits.length === 4 && /^\d$/.test(e.key) && !e.ctrlKey && !e.metaKey && !e.altKey) {
                  e.preventDefault();
                  const maxCvv = network === 'AMEX' ? 4 : 3;
                  setCvv((prev) => (prev + e.key).slice(0, maxCvv));
                  cvvInputRef.current?.focus();
                }
              }}
              onChange={(e) => {
                const prevLen = expiryDigits.length;
                const digits = e.target.value.replace(/\D/g, '').slice(0, 4);
                setExpiryDigits(digits);
                if (fieldErrors.expiry) setFieldErrors((p) => ({ ...p, expiry: undefined }));
                if (digits.length === 4 && prevLen < 4) {
                  cvvInputRef.current?.focus();
                }
              }}
              autoComplete="one-time-code"
              spellCheck={false}
              data-lpignore="true"
              data-1p-ignore="true"
              data-form-type="other"
            />
            {fieldErrors.expiry && (
              <div className="kp-field-error-tip" role="alert">
                <span className="kp-field-error-icon"><AlertIcon size={14} /></span>
                <span>{fieldErrors.expiry}</span>
              </div>
            )}
          </div>

          <div style={{ position: 'relative' }}>
            <div
              className="kp-label"
              data-kp-cc-keep="true"
              style={{ display: 'block', marginBottom: 6, cursor: 'default' }}
              onMouseDown={(e) => {
                e.preventDefault();
                cvvInputRef.current?.focus();
              }}
            >
              CVV
            </div>
            <input
              id="kp-f3"
              name="kp_f3"
              type="text"
              data-kp-cc-keep="true"
              ref={cvvInputRef}
              inputMode="numeric"
              placeholder={network === 'AMEX' ? '0000' : '000'}
              maxLength={network === 'AMEX' ? 4 : 3}
              className={`kp-cc-input mono tabular ${fieldErrors.cvv ? 'is-error' : ''}`}
              value={cvv}
              onFocus={() => setFocusTarget('cvv')}
              onBlur={handleFieldBlur('cvv')}
              onKeyDown={(e) => {
                const el = e.currentTarget;
                const hasSelection = (el.selectionStart ?? 0) !== (el.selectionEnd ?? 0);
                const atEnd = (el.selectionStart ?? 0) === el.value.length;
                const targetLen = network === 'AMEX' ? 4 : 3;
                if (e.key === 'Backspace' && cvv.length === 0) {
                  e.preventDefault();
                  expiryInputRef.current?.focus();
                } else if (e.key === 'Enter' && cvv.length >= 3) {
                  e.preventDefault();
                  holderInputRef.current?.focus();
                } else if (!hasSelection && atEnd && cvv.length >= targetLen && e.key.length === 1 && !e.ctrlKey && !e.metaKey && !e.altKey && !/\d/.test(e.key)) {
                  e.preventDefault();
                  setHolderName((prev) => (prev + e.key).slice(0, 32));
                  holderInputRef.current?.focus();
                }
              }}
              onChange={(e) => {
                const targetLen = network === 'AMEX' ? 4 : 3;
                const prevLen = cvv.length;
                const digits = e.target.value.replace(/\D/g, '').slice(0, targetLen);
                setCvv(digits);
                if (fieldErrors.cvv) setFieldErrors((p) => ({ ...p, cvv: undefined }));
                if (digits.length === targetLen && prevLen < targetLen) {
                  holderInputRef.current?.focus();
                }
              }}
              autoComplete="one-time-code"
              spellCheck={false}
              data-lpignore="true"
              data-1p-ignore="true"
              data-form-type="other"
            />
            {fieldErrors.cvv && (
              <div className="kp-field-error-tip" role="alert">
                <span className="kp-field-error-icon"><AlertIcon size={14} /></span>
                <span>{fieldErrors.cvv}</span>
              </div>
            )}
          </div>
        </div>

        <div style={{ position: 'relative' }}>
          <div
            className="kp-label"
            data-kp-cc-keep="true"
            style={{ display: 'block', marginBottom: 6, cursor: 'default' }}
            onMouseDown={(e) => {
              e.preventDefault();
              holderInputRef.current?.focus();
            }}
          >
            {t('Tên chủ thẻ', 'Card Holders')}
          </div>
          <input
            id="kp-f4"
            name="kp_f4"
            type="text"
            data-kp-cc-keep="true"
            ref={holderInputRef}
            placeholder="NGUYEN VAN A"
            className={`kp-cc-input ${fieldErrors.holder ? 'is-error' : ''}`}
            value={holderName}
            onFocus={() => setFocusTarget('holder')}
            onBlur={handleFieldBlur('holder')}
            onKeyDown={(e) => {
              if (e.key === 'Backspace' && holderName.length === 0) {
                e.preventDefault();
                cvvInputRef.current?.focus();
              }
            }}
            onChange={(e) => {
              setHolderName(e.target.value.replace(/\d/g, '').slice(0, 32));
              if (fieldErrors.holder) setFieldErrors((p) => ({ ...p, holder: undefined }));
            }}
            autoComplete="one-time-code"
            spellCheck={false}
            data-lpignore="true"
            data-1p-ignore="true"
            data-form-type="other"
          />
          {fieldErrors.holder && (
            <div className="kp-field-error-tip" role="alert">
              <span className="kp-field-error-icon"><AlertIcon size={14} /></span>
              <span>{fieldErrors.holder}</span>
            </div>
          )}
        </div>

        <button ref={submitBtnRef} type="submit" className="kp-cc-submit" disabled={submitting}>
          {submitting ? (
            t('Đang xử lý...', 'Processing...')
          ) : (
            <>
              <span>{t('Thanh toán', 'Submit')}</span>
              {amountLabel}
            </>
          )}
        </button>
      </form>
    </div>
  );
}
