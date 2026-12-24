import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  BankCircleRow,
  cleanDisplayName,
  formatReferenceCode,
  GatewayFooter,
  MethodLogo,
  TelcoBadge,
} from '../components/BrandVisuals';
import {
  AlertIcon,
  ArrowLeftIcon,
  CheckIcon,
  ChevronRightIcon,
  ClockIcon,
  CloseIcon,
  CopyIcon,
  KiyopayLogo,
  LockIcon,
  RefreshIcon,
  VndAmount,
  WalletIcon,
} from '../components/Icons';
import { InteractiveSandboxCard } from '../components/InteractiveSandboxCard';
import { LanguageSwitcher } from '../components/LanguageSwitcher';
import { PrintableReceipt } from '../components/PrintableReceipt';
import { QrCodeSvg } from '../components/QrCodeSvg';
import { StatusBadge } from '../components/StatusBadge';
import { apiRequest, formatDateTime, resetDemoSession } from '../lib/api';
import { useI18n } from '../lib/i18n';
import { VIETNAM_ALL_BANKS } from '../lib/vietnam-banks';

interface CheckoutSessionData {
  sessionToken: string;
  paymentId: string;
  environment: 'sandbox' | 'production';
  merchant: { name: string; logoUrl?: string | null; brandColor?: string | null };
  order: {
    orderId: string;
    description: string;
    amountVnd: number;
    customerPayableVnd: number;
    receivedAmountVnd: number;
    transferContent: string;
  };
  status: string;
  selectedMethod: string | null;
  instructions: {
    kind: string;
    vietqr?: {
      bankCode: string;
      bankName: string;
      accountNumber: string;
      accountName: string;
      amountVnd: number;
      transferContent: string;
      emvQrPayload: string;
    };
    scratchCard?: {
      telco: string;
      serialMasked: string;
      declaredAmountVnd: number;
    };
  } | null;
  methods: Array<{
    code: string;
    nameVi: string;
    nameEn: string;
    selectable: boolean;
  }>;
  banks: Array<{ code: string; shortName: string }>;
  returnUrl: string | null;
  expiresAt: string;
  paidAt: string | null;
  createdAt?: string | null;
  scratchProgress?: {
    paidFaceVnd: number;
    paidNetVnd: number;
    remainingVnd: number;
    surplusToWalletVnd: number;
    maxCardsPerOrder: number;
    cards: Array<{
      id: string;
      referenceNo: string;
      telco: string;
      serialMasked: string;
      faceValueVnd: number;
      receivedVnd: number;
      status: string;
      createdAt: string;
    }>;
  };
  wallet?: {
    ownerKey: string;
    ownerName: string;
    balanceVnd: number;
    recentTransactions: Array<{
      id: string;
      txType: string;
      amountVnd: number;
      balanceAfterVnd: number;
      description: string;
      referenceNo: string;
      createdAt: string;
    }>;
  };
  receipt: { referenceNo: string; receivedAmountVnd: number; paidAt: string } | null;
}

interface ScratchFeeItem {
  telco: string;
  valueVnd: number;
  estimatedReceiveVnd: number;
}

const DEFAULT_VIETTEL_RATES: readonly (readonly [number, number])[] = [
  [10000, 7850],
  [20000, 15700],
  [30000, 23550],
  [50000, 42000],
  [100000, 84000],
  [200000, 168000],
  [300000, 252000],
  [500000, 407500],
  [1000000, 815000],
];

const CLEAN_METHOD_NAMES: Record<string, { vi: string; en: string }> = {
  bank_transfer_vietqr: { vi: 'Chuyển khoản VietQR', en: 'VietQR Bank Transfer' },
  scratch_card: { vi: 'Thẻ cào điện thoại', en: 'Prepaid Scratch Card' },
  sandbox_card_preview: { vi: 'Thẻ Visa / Mastercard / JCB', en: 'Visa / Mastercard / JCB' },
  kipay_wallet: { vi: 'Ví KIPAY', en: 'KIPAY Wallet' },
  domestic_atm_napas: { vi: 'Thẻ ATM nội địa NAPAS', en: 'Domestic ATM / NAPAS' },
  internet_banking: { vi: 'Internet Banking', en: 'Internet Banking' },
  international_card: { vi: 'Thẻ quốc tế', en: 'International Card' },
  ewallet_zalopay: { vi: 'Ví ZaloPay', en: 'ZaloPay' },
  ewallet_momo: { vi: 'Ví MoMo', en: 'MoMo' },
  ewallet_vnpay: { vi: 'VNPAY-QR', en: 'VNPAY-QR' },
  apple_pay: { vi: 'Apple Pay', en: 'Apple Pay' },
  google_pay: { vi: 'Google Pay', en: 'Google Pay' },
};

const VIETNAM_BANNER_SCENES: readonly string[] = Array.from(
  { length: 20 },
  (_, idx) => `/logos/vietnam-scenes/vn-${String(idx + 1).padStart(2, '0')}.jpg?v=2`,
);

function createShuffledSceneDeck(excludeFirst?: number): number[] {
  const deck = Array.from({ length: VIETNAM_BANNER_SCENES.length }, (_, i) => i);
  for (let i = deck.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [deck[i], deck[j]] = [deck[j]!, deck[i]!];
  }
  if (excludeFirst !== undefined && deck.length > 1 && deck[0] === excludeFirst) {
    const swapWith = 1 + Math.floor(Math.random() * (deck.length - 1));
    [deck[0], deck[swapWith]] = [deck[swapWith]!, deck[0]!];
  }
  return deck;
}

function MerchantLogoTile({
  name,
  logoUrl,
  brandColor,
}: {
  name: string;
  logoUrl?: string | null;
  brandColor?: string | null;
}) {
  const [imgFailed, setImgFailed] = useState(false);

  useEffect(() => {
    setImgFailed(false);
  }, [logoUrl]);

  const initials = name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase() ?? '')
    .join('') || 'S';

  return (
    <div
      style={{
        width: 46,
        height: 46,
        borderRadius: 13,
        background: logoUrl && !imgFailed ? '#FFFFFF' : brandColor || '#1456C6',
        padding: logoUrl && !imgFailed ? 4 : 0,
        display: 'grid',
        placeItems: 'center',
        flexShrink: 0,
        overflow: 'hidden',
      }}
    >
      {logoUrl && !imgFailed ? (
        <img
          src={logoUrl}
          alt={name}
          onError={() => setImgFailed(true)}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'contain',
            display: 'block',
          }}
        />
      ) : (
        <span
          style={{
            color: '#FFFFFF',
            fontWeight: 800,
            fontSize: 18,
            letterSpacing: '-0.02em',
            lineHeight: 1,
          }}
        >
          {initials}
        </span>
      )}
    </div>
  );
}

function VietnamBannerSlideshow() {
  const queueRef = React.useRef<number[]>(createShuffledSceneDeck());
  const stepRef = React.useRef<number>(0);
  const activeSlotRef = React.useRef<0 | 1>(0);

  const [slots, setSlots] = useState<[number, number]>(() => [
    queueRef.current[0]!,
    queueRef.current[1]!,
  ]);
  const [activeSlot, setActiveSlot] = useState<0 | 1>(0);

  useEffect(() => {
    let disposed = false;
    let swapTimer = 0;
    let preloadTimer = 0;

    const scheduleSwap = () => {
      if (disposed) return;
      const delayMs = 5000 + Math.floor(Math.random() * 10001);

      swapTimer = window.setTimeout(() => {
        if (disposed) return;

        // Advance to the next photo (already mounted & decoded in the hidden slot)
        stepRef.current += 1;
        if (stepRef.current + 1 >= queueRef.current.length) {
          const lastInCycle = queueRef.current[queueRef.current.length - 1]!;
          queueRef.current = [...queueRef.current, ...createShuffledSceneDeck(lastInCycle)];
        }

        const oldSlot: 0 | 1 = activeSlotRef.current;
        const nextActive: 0 | 1 = oldSlot === 0 ? 1 : 0;
        activeSlotRef.current = nextActive;
        setActiveSlot(nextActive);

        // After the 1.6s crossfade completes, pre-buffer the following photo into the now-hidden oldSlot
        const upcomingIdx = queueRef.current[stepRef.current + 1]!;
        preloadTimer = window.setTimeout(() => {
          if (disposed) return;
          setSlots((prev) => (oldSlot === 0 ? [upcomingIdx, prev[1]] : [prev[0], upcomingIdx]));
        }, 1800);

        scheduleSwap();
      }, delayMs);
    };

    scheduleSwap();

    return () => {
      disposed = true;
      window.clearTimeout(swapTimer);
      window.clearTimeout(preloadTimer);
    };
  }, []);

  return (
    <>
      {[0, 1].map((slot) => {
        const isActive = activeSlot === slot;
        const photoIdx = slots[slot as 0 | 1];
        return (
          <img
            key={slot}
            src={VIETNAM_BANNER_SCENES[photoIdx]}
            alt=""
            aria-hidden="true"
            style={{
              position: 'absolute',
              top: -2,
              left: -2,
              width: 'calc(100% + 4px)',
              height: 'calc(100% + 4px)',
              objectFit: 'cover',
              objectPosition: 'center',
              opacity: isActive ? 1 : 0,
              filter: 'brightness(1.06) saturate(1.06)',
              transition: 'opacity 1.4s ease-in-out',
              willChange: 'opacity',
              zIndex: isActive ? 1 : 0,
              pointerEvents: 'none',
            }}
          />
        );
      })}
    </>
  );
}

export function CheckoutPage({ demoToken }: { demoToken?: string } = {}) {
  const params = useParams<{ sessionToken: string }>();
  const sessionToken = demoToken || params.sessionToken;
  const { lang, t } = useI18n();

  const [session, setSession] = useState<CheckoutSessionData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const [step, setStep] = useState<'select' | 'pay'>('select');
  const [chosenMethod, setChosenMethod] = useState('bank_transfer_vietqr');
  const [copiedField, setCopiedField] = useState('');
  const [remainingSec, setRemainingSec] = useState(0);
  const [checkState, setCheckState] = useState<'idle' | 'checking' | 'not_yet'>('idle');
  const checkResetTimerRef = React.useRef<number | null>(null);

  const [cardFees, setCardFees] = useState<ScratchFeeItem[]>([]);
  const [telco, setTelco] = useState('VIETTEL');
  const [cardAmount, setCardAmount] = useState(100000);
  const [cardSerial, setCardSerial] = useState('');
  const [cardCode, setCardCode] = useState('');
  const [walletModalOpen, setWalletModalOpen] = useState(false);
  const [fieldErrors, setFieldErrors] = useState<{ serial?: string; code?: string }>({});
  const serialInputRef = React.useRef<HTMLInputElement | null>(null);
  const codeInputRef = React.useRef<HTMLInputElement | null>(null);
  const scratchSubmitBtnRef = React.useRef<HTMLButtonElement | null>(null);

  // Dismiss scratch card validation popover immediately on any click (including clicking into the input or outside)
  useEffect(() => {
    const hasErr = Boolean(fieldErrors.serial || fieldErrors.code);
    if (!hasErr) return;
    const onPointerDown = (e: PointerEvent) => {
      const target = e.target as Node | null;
      if (target && scratchSubmitBtnRef.current?.contains(target)) return;
      setFieldErrors({});
    };
    document.addEventListener('pointerdown', onPointerDown, true);
    return () => document.removeEventListener('pointerdown', onPointerDown, true);
  }, [fieldErrors.serial, fieldErrors.code]);

  const fetchSession = useCallback(async () => {
    if (!sessionToken) return;
    try {
      const data = await apiRequest<CheckoutSessionData>(`/api/checkout/sessions/${sessionToken}`, { skipAuth: true });
      const isPendingOnServer = data.status === 'created' || data.status === 'pending';
      if (isPendingOnServer && data.expiresAt && new Date(data.expiresAt).getTime() <= Date.now()) {
        setSession({ ...data, status: 'expired' });
      } else {
        setSession(data);
      }
      setError('');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Lỗi tải phiên');
    } finally {
      setLoading(false);
    }
  }, [sessionToken]);

  useEffect(() => {
    fetchSession();
  }, [fetchSession]);

  useEffect(() => {
    if (!sessionToken || demoToken) return;
    const es = new EventSource(`/api/checkout/sessions/${sessionToken}/events`);
    es.addEventListener('status_changed', () => fetchSession());
    return () => es.close();
  }, [sessionToken, demoToken, fetchSession]);

  const expiryTriggeredRef = React.useRef(false);
  const expirySyncTimerRef = React.useRef<number | null>(null);

  useEffect(() => {
    expiryTriggeredRef.current = false;
  }, [session?.sessionToken]);

  useEffect(() => {
    return () => {
      if (expirySyncTimerRef.current) window.clearTimeout(expirySyncTimerRef.current);
    };
  }, []);

  useEffect(() => {
    if (!session?.expiresAt) return;
    const isAlreadyFinal = ['succeeded', 'failed', 'expired', 'cancelled', 'underpaid', 'overpaid', 'refunding', 'refunded', 'manual_review'].includes(session.status);
    if (isAlreadyFinal) {
      setRemainingSec(0);
      return;
    }

    const tick = () => {
      const msLeft = new Date(session.expiresAt).getTime() - Date.now();
      const secsLeft = Math.max(0, Math.ceil(msLeft / 1000));
      setRemainingSec(secsLeft);
      if (msLeft <= 0 && !expiryTriggeredRef.current) {
        expiryTriggeredRef.current = true;
        setSession((prev) => (prev && (prev.status === 'created' || prev.status === 'pending') ? { ...prev, status: 'expired' } : prev));
        // Sync strictly after deadline so backend `expires_at <= Date.now()` is guaranteed true
        if (expirySyncTimerRef.current) window.clearTimeout(expirySyncTimerRef.current);
        expirySyncTimerRef.current = window.setTimeout(() => {
          fetchSession();
        }, 350);
      }
    };
    tick();
    const timer = window.setInterval(tick, 500);
    const onVisibility = () => {
      if (document.visibilityState === 'visible') tick();
    };
    document.addEventListener('visibilitychange', onVisibility);
    return () => {
      window.clearInterval(timer);
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, [session?.expiresAt, session?.status, fetchSession]);

  useEffect(() => {
    return () => {
      if (checkResetTimerRef.current) window.clearTimeout(checkResetTimerRef.current);
    };
  }, []);

  const handleManualCheck = async () => {
    if (checkState === 'checking' || busy) return;
    if (checkResetTimerRef.current) {
      window.clearTimeout(checkResetTimerRef.current);
      checkResetTimerRef.current = null;
    }
    setCheckState('checking');
    const startedAt = Date.now();
    await fetchSession();
    const elapsed = Date.now() - startedAt;
    if (elapsed < 650) {
      await new Promise((r) => setTimeout(r, 650 - elapsed));
    }
    setCheckState('not_yet');
    checkResetTimerRef.current = window.setTimeout(() => {
      setCheckState('idle');
    }, 2400);
  };

  useEffect(() => {
    if (!session?.environment) return;
    let active = true;
    apiRequest<{ fees: ScratchFeeItem[] }>(`/api/checkout/scratch-card-fees?env=${session.environment}`, { skipAuth: true })
      .then((res) => {
        if (active) setCardFees(res.fees);
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, [session?.environment]);

  const telcos = useMemo(() => [...new Set(cardFees.map((f) => f.telco))], [cardFees]);
  const feeForTelco = useMemo(
    () => cardFees.filter((f) => f.telco === telco).sort((a, b) => a.valueVnd - b.valueVnd),
    [cardFees, telco],
  );
  const activeFeeOptions = useMemo(
    () =>
      feeForTelco.length > 0
        ? feeForTelco
        : DEFAULT_VIETTEL_RATES.map(([v, r]) => ({
            telco,
            valueVnd: v,
            estimatedReceiveVnd: r,
          })),
    [feeForTelco, telco],
  );

  const scratchPaidNetVnd = session?.scratchProgress?.paidNetVnd ?? 0;
  const scratchTargetTotalVnd = session?.order.customerPayableVnd ?? 0;
  const scratchRemainingVnd = Math.max(0, session?.scratchProgress?.remainingVnd ?? scratchTargetTotalVnd);
  const scratchSurplusVnd = session?.scratchProgress?.surplusToWalletVnd ?? 0;
  const scratchMaxCards = session?.scratchProgress?.maxCardsPerOrder ?? 10;
  const scratchUsedCards = session?.scratchProgress?.cards.length ?? 0;
  const walletBalanceVnd = session?.wallet?.balanceVnd ?? 0;

  const selectedFeeOption = useMemo(
    () => activeFeeOptions.find((f) => f.valueVnd === cardAmount) ?? activeFeeOptions[0],
    [activeFeeOptions, cardAmount],
  );
  const selectedReceiveVnd = selectedFeeOption?.estimatedReceiveVnd ?? 0;

  // Auto-select the smallest denomination whose Net Receive >= remaining (or largest available), while user stays 100% free to pick any card
  useEffect(() => {
    if (activeFeeOptions.length === 0) return;
    if (scratchRemainingVnd > 0) {
      const firstCovering = activeFeeOptions.find((f) => f.estimatedReceiveVnd >= scratchRemainingVnd);
      const suggested = firstCovering ?? activeFeeOptions[activeFeeOptions.length - 1]!;
      setCardAmount(suggested.valueVnd);
    } else if (!activeFeeOptions.some((f) => f.valueVnd === cardAmount)) {
      const preferred = activeFeeOptions.find((f) => f.valueVnd === 100000) ?? activeFeeOptions[0];
      if (preferred) setCardAmount(preferred.valueVnd);
    }
  }, [scratchRemainingVnd, telco, activeFeeOptions.length]);

  const copyText = (key: string, value: string) => {
    navigator.clipboard.writeText(value).then(() => {
      setCopiedField(key);
      setTimeout(() => setCopiedField(''), 1600);
    });
  };

  const handleSelectMethod = async (methodCode: string) => {
    if (!sessionToken) return;
    setChosenMethod(methodCode);
    setCheckState('idle');
    setFieldErrors({});
    if (methodCode === 'scratch_card' || methodCode === 'kipay_wallet') {
      setStep('pay');
      return;
    }
    setBusy(true);
    setError('');
    try {
      await apiRequest(`/api/checkout/sessions/${sessionToken}/select-method`, {
        method: 'POST',
        skipAuth: true,
        body: JSON.stringify({ method: methodCode }),
      });
      await fetchSession();
      setStep('pay');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Không thể mở phương thức');
    } finally {
      setBusy(false);
    }
  };

  const handleScratchSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!sessionToken) return;

    const serialVal = cardSerial.trim();
    const codeVal = cardCode.trim();

    if (!serialVal) {
      setFieldErrors({ serial: t('Vui lòng nhập số Serial của thẻ', 'Please enter the card Serial') });
      serialInputRef.current?.focus();
      return;
    }
    if (serialVal.length < 6) {
      setFieldErrors({ serial: t('Số Serial cần tối thiểu 6 ký tự', 'Serial must be at least 6 characters') });
      serialInputRef.current?.focus();
      return;
    }
    if (!codeVal) {
      setFieldErrors({ code: t('Vui lòng nhập mã thẻ cào', 'Please enter the card PIN') });
      codeInputRef.current?.focus();
      return;
    }
    if (codeVal.length < 6) {
      setFieldErrors({ code: t('Mã thẻ cần tối thiểu 6 ký tự', 'Card PIN must be at least 6 characters') });
      codeInputRef.current?.focus();
      return;
    }

    setFieldErrors({});
    setBusy(true);
    setError('');
    try {
      await apiRequest(`/api/checkout/sessions/${sessionToken}/scratch-card`, {
        method: 'POST',
        skipAuth: true,
        body: JSON.stringify({ telco, declaredAmountVnd: cardAmount, serial: serialVal, code: codeVal }),
      });
      setCardSerial('');
      setCardCode('');
      await fetchSession();
      window.setTimeout(() => serialInputRef.current?.focus(), 60);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Lỗi gửi thẻ');
    } finally {
      setBusy(false);
    }
  };

  const handleWalletPay = async () => {
    if (!sessionToken || busy) return;
    setBusy(true);
    setError('');
    try {
      await apiRequest(`/api/checkout/sessions/${sessionToken}/wallet-pay`, {
        method: 'POST',
        skipAuth: true,
        body: JSON.stringify({}),
      });
      await fetchSession();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Không thể thanh toán bằng Ví KIPAY');
    } finally {
      setBusy(false);
    }
  };

  const handleSandboxCardPay = async (payload: {
    brand: 'VISA' | 'MASTERCARD' | 'JCB' | 'AMEX';
    last4: string;
    holderName: string;
    expiry: string;
    outcome: 'succeed' | 'fail_3ds' | 'declined';
  }) => {
    if (!sessionToken) return;
    setBusy(true);
    setError('');
    try {
      await apiRequest(`/api/checkout/sessions/${sessionToken}/sandbox-card-pay`, {
        method: 'POST',
        skipAuth: true,
        body: JSON.stringify(payload),
      });
      await fetchSession();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Lỗi thanh toán');
    } finally {
      setBusy(false);
    }
  };

  const mins = String(Math.floor(remainingSec / 60)).padStart(2, '0');
  const secs = String(remainingSec % 60).padStart(2, '0');

  if (loading) {
    return (
      <div className="kp-container-narrow" style={{ padding: '80px 24px', textAlign: 'center', color: '#64748B' }}>
        {t('Đang tải...', 'Loading...')}
      </div>
    );
  }

  if (!session) {
    return (
      <div className="kp-container-narrow" style={{ padding: '80px 24px', textAlign: 'center' }}>
        <h2 style={{ margin: '0 0 16px', color: '#0C2142' }}>{t('Không tìm thấy giao dịch', 'Payment not found')}</h2>
        <Link to="/" className="kp-btn kp-btn-primary">{t('Về trang chủ', 'Home')}</Link>
      </div>
    );
  }

  const isDone = ['succeeded', 'failed', 'expired', 'cancelled', 'underpaid', 'overpaid', 'refunding', 'refunded', 'manual_review'].includes(session.status);
  const displayMethods = session.methods.filter(
    (m) => !(m.code === 'international_card' && session.methods.some((x) => x.code === 'sandbox_card_preview' && x.selectable)),
  );

  return (
    <>
      <div className="kp-screen-only" style={{ minHeight: demoToken ? 'auto' : '100vh', background: '#F7F9FC', display: 'flex', flexDirection: 'column' }}>
      {/* Compact Header with Custom SVG Logo, Ví KIPAY Pill & Flag Language Dropdown */}
      <header style={{ background: '#FFFFFF' }}>
        <div className="kp-container-narrow kp-checkout-header-inner">
          <Link to="/">
            <KiyopayLogo height={36} />
          </Link>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
            <button
              type="button"
              aria-label={t('Ví KIPAY', 'KIPAY Wallet')}
              title={t('Ví KIPAY', 'KIPAY Wallet')}
              onClick={() => setWalletModalOpen(true)}
              className="kp-lang-btn"
              style={{ height: 34, padding: '0 12px', fontWeight: 700 }}
            >
              <WalletIcon size={19} />
              <span className="tabular" style={{ color: '#0C2142', fontWeight: 700, lineHeight: 1 }}>
                <VndAmount value={walletBalanceVnd} />
              </span>
            </button>
            <LanguageSwitcher />
          </div>
        </div>
      </header>

      <main className="kp-container-narrow kp-checkout-main">
        {error && (
          <div className="kp-alert kp-alert-danger" style={{ marginBottom: 16 }}>
            <AlertIcon size={18} /> <span>{error}</span>
          </div>
        )}

        <div className="kp-checkout-layout">
          {/* LEFT SHEET: Vietnam Header Banner (Merchant + Compact MM:SS Timer) + Clean Order Details */}
          <aside className="kp-checkout-aside">
            {/* 20-Photo Bright Vietnam Scenic Banner — Ultra-Smooth GPU Dual-Buffer Crossfade (Random 5–15s) */}
            <div className="kp-checkout-banner">
              <VietnamBannerSlideshow />
              {/* Subtle soft bottom fade only so bright daylight photos shine naturally */}
              <div
                aria-hidden="true"
                style={{
                  position: 'absolute',
                  inset: 0,
                  zIndex: 2,
                  background: 'linear-gradient(to top, rgba(15, 23, 42, 0.38) 0%, rgba(15, 23, 42, 0.08) 38%, transparent 66%)',
                  pointerEvents: 'none',
                }}
              />

              <div style={{ position: 'relative', zIndex: 3, display: 'flex', alignItems: 'center', gap: 12, minWidth: 0 }}>
                <MerchantLogoTile
                  name={cleanDisplayName(session.merchant.name)}
                  logoUrl={session.merchant.logoUrl}
                  brandColor={session.merchant.brandColor}
                />
                <strong style={{ fontSize: 18.5, fontWeight: 800, color: '#FFFFFF', letterSpacing: '-0.01em', textShadow: '0 1px 8px rgba(15, 23, 42, 0.5)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                  {cleanDisplayName(session.merchant.name)}
                </strong>
              </div>

              {!isDone && (
                <div
                  aria-label={`${mins}:${secs}`}
                  style={{
                    position: 'relative',
                    zIndex: 3,
                    background: 'rgba(15, 23, 42, 0.42)',
                    borderRadius: 10,
                    padding: '6px 12px',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 4,
                    whiteSpace: 'nowrap',
                    flexShrink: 0,
                  }}
                >
                  <span className="mono tabular" style={{ fontSize: 16, fontWeight: 800, color: '#FFFFFF', letterSpacing: '0.04em' }}>
                    {mins}:{secs}
                  </span>
                </div>
              )}
            </div>

            <div className="kp-checkout-order-body">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ color: '#64748B' }}>{t('Giá trị đơn hàng', 'Subtotal')}</span>
                <span className="tabular" style={{ fontWeight: 600, color: '#0F172A' }}>
                  <VndAmount value={session.order.amountVnd} />
                </span>
              </div>

              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
                <span style={{ color: '#64748B' }}>{t('Số tiền thanh toán', 'Total')}</span>
                <strong className="tabular kp-checkout-total-val">
                  <VndAmount value={session.order.customerPayableVnd} />
                </strong>
              </div>

              <div style={{ marginTop: 4 }}>
                <div style={{ fontSize: 13.5, color: '#64748B', marginBottom: 4 }}>{t('Mã giao dịch', 'Order ID')}</div>
                <div className="mono" style={{ fontWeight: 700, fontSize: 15.5, color: '#0C2142' }}>
                  {session.order.orderId}
                </div>
              </div>

              <div>
                <div style={{ fontSize: 13.5, color: '#64748B', marginBottom: 4 }}>{t('Nội dung', 'Description')}</div>
                <div style={{ fontWeight: 600, fontSize: 15, color: '#0F172A', lineHeight: 1.5 }}>
                  {cleanDisplayName(session.order.description)}
                </div>
              </div>

              {session.order.transferContent && (
                <div>
                  <div style={{ fontSize: 13.5, color: '#64748B', marginBottom: 4 }}>{t('Nội dung chuyển khoản', 'Transfer Note')}</div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <strong className="mono" style={{ fontWeight: 700, fontSize: 15.5, color: '#1456C6' }}>
                      {session.order.transferContent}
                    </strong>
                    <button
                      type="button"
                      aria-label={t('Sao chép nội dung chuyển khoản', 'Copy transfer note')}
                      onClick={() => copyText('content', session.order.transferContent)}
                      style={{ background: '#F4F6FA', border: 0, borderRadius: 7, width: 26, height: 26, padding: 0, cursor: 'pointer', color: '#1456C6', display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}
                    >
                      {copiedField === 'content' ? <CheckIcon size={14} /> : <CopyIcon size={14} />}
                    </button>
                  </div>
                </div>
              )}
            </div>
          </aside>

          {/* RIGHT SHEET: Full-Width White Method Cards on Select, Pure White Calm Workspace on Pay */}
          <div>
            <section className={`kp-checkout-sheet ${!isDone && step === 'select' ? 'is-select' : ''}`}>
              {isDone ? (
                <div style={{ textAlign: 'center', padding: '16px 8px' }}>
                  <div
                    style={{
                      width: 74,
                      height: 74,
                      borderRadius: '50%',
                      margin: '0 auto 16px',
                      background: session.status === 'succeeded' ? '#EAFAF3' : '#FEF7E6',
                      color: session.status === 'succeeded' ? '#0A6847' : '#9A5B08',
                      display: 'grid',
                      placeItems: 'center',
                    }}
                  >
                    {session.status === 'succeeded' ? <CheckIcon size={34} /> : <AlertIcon size={34} />}
                  </div>
                  <h2 style={{ margin: '0 0 8px', fontSize: 24, color: '#0C2142' }}>
                    {session.status === 'succeeded'
                      ? t('Thanh toán thành công', 'Payment Successful')
                      : session.status === 'expired'
                        ? t('Giao dịch đã hết hạn', 'Payment Session Expired')
                        : session.status === 'cancelled'
                          ? t('Giao dịch đã bị hủy', 'Payment Cancelled')
                          : <StatusBadge status={session.status} />}
                  </h2>
                  <div className="tabular" style={{ fontSize: 32, fontWeight: 800, color: session.status === 'succeeded' ? '#0A6847' : '#0C2142', marginBottom: scratchSurplusVnd > 0 && session.status === 'succeeded' ? 10 : 22 }}>
                    <VndAmount value={session.order.customerPayableVnd} />
                  </div>
                  {session.status === 'succeeded' && scratchSurplusVnd > 0 && (
                    <div
                      className="tabular"
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: 7,
                        padding: '7px 14px',
                        borderRadius: 999,
                        background: '#EAFAF3',
                        color: '#0A6847',
                        fontSize: 13.5,
                        fontWeight: 700,
                        marginBottom: 20,
                      }}
                    >
                      <WalletIcon size={15} />
                      <span>
                        <VndAmount value={scratchSurplusVnd} prefix="+" /> {t('tiền dư đã cộng vào Ví KIPAY', 'surplus credited to KIPAY Wallet')}
                      </span>
                    </div>
                  )}
                  <div style={{ maxWidth: 380, margin: '0 auto 24px', background: '#F7F9FC', borderRadius: 14, padding: '16px 20px', display: 'grid', gap: 12, fontSize: 14.5 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12 }}>
                      <span style={{ color: '#64748B' }}>{t('Mã tham chiếu', 'Reference')}</span>
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                        <strong className="mono" style={{ color: '#0C2142', letterSpacing: '0.02em' }}>
                          {formatReferenceCode(session.receipt?.referenceNo ?? session.paymentId)}
                        </strong>
                        <button
                          type="button"
                          aria-label={t('Sao chép mã tham chiếu', 'Copy reference')}
                          onClick={() => copyText('ref', formatReferenceCode(session.receipt?.referenceNo ?? session.paymentId))}
                          style={{
                            background: '#FFFFFF',
                            border: 0,
                            borderRadius: 6,
                            width: 24,
                            height: 24,
                            padding: 0,
                            cursor: 'pointer',
                            color: '#1456C6',
                            display: 'inline-flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                          }}
                        >
                          {copiedField === 'ref' ? <CheckIcon size={13} /> : <CopyIcon size={13} />}
                        </button>
                      </span>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12 }}>
                      <span style={{ color: '#64748B' }}>{t('Thời gian', 'Time')}</span>
                      <span className="tabular" style={{ color: '#0C2142', fontWeight: 500 }}>
                        {formatDateTime(session.paidAt ?? session.receipt?.paidAt ?? session.createdAt ?? session.expiresAt, lang)}
                      </span>
                    </div>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'center', gap: 12, flexWrap: 'wrap' }}>
                    {demoToken ? (
                      <button
                        type="button"
                        className="kp-btn kp-btn-accent"
                        onClick={() => {
                          resetDemoSession(demoToken);
                          setStep('select');
                          setError('');
                          setCopiedField('');
                          fetchSession();
                        }}
                      >
                        {t('Quay lại', 'Back')}
                      </button>
                    ) : session.returnUrl ? (
                      <a href={session.returnUrl} className="kp-btn kp-btn-accent">{t('Quay về cửa hàng', 'Return to Store')}</a>
                    ) : null}
                    <button type="button" className="kp-btn kp-btn-outline" onClick={() => window.print()}>
                      {t('In biên nhận', 'Print')}
                    </button>
                  </div>
                </div>
              ) : step === 'select' ? (
                <div>
                  <div style={{ display: 'grid', gap: 12 }}>
                    {displayMethods.map((m) => {
                      const label = CLEAN_METHOD_NAMES[m.code]
                        ? (lang === 'vi' ? CLEAN_METHOD_NAMES[m.code]!.vi : CLEAN_METHOD_NAMES[m.code]!.en)
                        : cleanDisplayName(lang === 'vi' ? m.nameVi : m.nameEn);
                      return (
                        <button
                          key={m.code}
                          type="button"
                          disabled={!m.selectable || busy}
                          className="kp-method-option"
                          onClick={() => handleSelectMethod(m.code)}
                        >
                          <div style={{ display: 'flex', alignItems: 'center', gap: 18 }}>
                            <MethodLogo code={m.code} size={52} />
                            <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
                              <span style={{ fontWeight: 600, fontSize: 16.5, color: '#0C2142' }}>{label}</span>
                              {m.code === 'kipay_wallet' && (
                                <span
                                  className="tabular"
                                  style={{
                                    fontSize: 12.5,
                                    fontWeight: 700,
                                    padding: '3px 9px',
                                    borderRadius: 999,
                                    background: walletBalanceVnd >= scratchRemainingVnd ? '#EAFAF3' : '#EDF4FF',
                                    color: walletBalanceVnd >= scratchRemainingVnd ? '#0A6847' : '#1456C6',
                                  }}
                                >
                                  <VndAmount value={walletBalanceVnd} />
                                </span>
                              )}
                            </div>
                          </div>
                          {m.selectable && (
                            <span style={{ color: '#94A3B8', display: 'inline-flex', alignItems: 'center' }}>
                              <ChevronRightIcon size={20} />
                            </span>
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>
              ) : (
                <div>
                  {/* VIETQR CLEAN CENTERED SHEET */}
                  {chosenMethod === 'bank_transfer_vietqr' && session.instructions?.vietqr && (() => {
                    const vq = session.instructions!.vietqr!;
                    const bankInfo = VIETNAM_ALL_BANKS.find((b) => b.code === vq.bankCode.toUpperCase()) ?? VIETNAM_ALL_BANKS[0];
                    return (
                      <div style={{ textAlign: 'center' }}>
                        {/* 4-Logo Row: KIPAY — VietQR — Receiving Bank — NAPAS */}
                        <div className="kp-qr-logos">
                          <KiyopayLogo height={30} />
                          <img src="/logos/vietqr.png" alt="VietQR" style={{ height: 28, objectFit: 'contain' }} />
                          {bankInfo && (
                            <img
                              src={bankInfo.logo}
                              alt={bankInfo.shortName}
                              style={{ height: 28, maxWidth: 118, objectFit: 'contain' }}
                            />
                          )}
                          <img src="/logos/napas.png" alt="NAPAS 247" style={{ height: 21, objectFit: 'contain' }} />
                        </div>

                        {/* Animated Corner-Bracket QR Card + Bank Name + Account Info */}
                        <div className="kp-qr-card">
                          <div className="kp-qr-frame">
                            <span className="kp-qr-corner tl" />
                            <span className="kp-qr-corner tr" />
                            <span className="kp-qr-corner bl" />
                            <span className="kp-qr-corner br" />
                            <QrCodeSvg
                              payload={vq.emvQrPayload}
                              size={240}
                            />
                          </div>

                          <div style={{ marginTop: 18, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 10 }}>
                            <div style={{ height: 26, display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#475569', fontWeight: 600, fontSize: 14, lineHeight: 1 }}>
                              {bankInfo?.fullName ?? cleanDisplayName(vq.bankName)}
                            </div>
                            <div style={{ height: 26, display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800, color: '#0C2142', fontSize: 16, lineHeight: 1 }}>
                              {cleanDisplayName(vq.accountName)}
                            </div>
                            <div style={{ height: 26, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, lineHeight: 1 }}>
                              <strong className="mono" style={{ fontSize: 15.5, color: '#0C2142', lineHeight: 1 }}>
                                {vq.accountNumber}
                              </strong>
                              <button
                                type="button"
                                aria-label={t('Sao chép số tài khoản', 'Copy account number')}
                                onClick={() => copyText('acc', vq.accountNumber)}
                                style={{ background: '#FFFFFF', border: 0, borderRadius: 7, width: 26, height: 26, padding: 0, cursor: 'pointer', color: '#1456C6', display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}
                              >
                                {copiedField === 'acc' ? <CheckIcon size={15} /> : <CopyIcon size={15} />}
                              </button>
                            </div>
                          </div>
                        </div>

                        <div style={{ marginTop: 24, fontSize: 14.5, fontWeight: 600, color: '#334155', marginBottom: 14 }}>
                          {t('Mở ứng dụng ngân hàng có VietQR để thanh toán đơn hàng', 'Open any VietQR banking app to scan & pay')}
                        </div>

                        <BankCircleRow banks={session.banks} />
                      </div>
                    );
                  })()}

                  {/* SCRATCH CARD STEP */}
                  {chosenMethod === 'scratch_card' && (
                    session.status === 'processing' && session.instructions?.scratchCard ? (
                      <div style={{ textAlign: 'center', padding: '32px 10px' }}>
                        <TelcoBadge telco={session.instructions.scratchCard.telco} height={34} />
                        <h3 style={{ margin: '18px 0 8px', fontSize: 20, color: '#0C2142' }}>
                          {t('Đang kiểm tra thẻ...', 'Checking card...')}
                        </h3>
                        <div className="mono" style={{ fontSize: 15, color: '#64748B', display: 'inline-flex', gap: 12 }}>
                          <span>{session.instructions.scratchCard.serialMasked}</span>
                          <span><VndAmount value={session.instructions.scratchCard.declaredAmountVnd} /></span>
                        </div>
                      </div>
                    ) : (
                      <form onSubmit={handleScratchSubmit} noValidate autoComplete="off" style={{ display: 'grid', gap: 18 }}>
                        <div className="kp-telco-grid">
                          {(telcos.length > 0 ? telcos : ['VIETTEL', 'VINAPHONE', 'MOBIFONE', 'VNMOBI', 'ZING', 'GARENA', 'VCOIN', 'SCOIN']).map((item) => (
                            <button
                              key={item}
                              type="button"
                              aria-label={item}
                              className={`kp-chip kp-chip-telco ${telco === item ? 'active' : ''}`}
                              onClick={() => setTelco(item)}
                            >
                              <TelcoBadge telco={item} height={24} />
                            </button>
                          ))}
                        </div>

                        <div className="kp-chip-grid">
                          {activeFeeOptions.map((feeObj) => {
                            const isSelected = cardAmount === feeObj.valueVnd;
                            return (
                              <button
                                key={`${feeObj.telco}-${feeObj.valueVnd}`}
                                type="button"
                                className={`kp-chip ${isSelected ? 'active' : ''}`}
                                onClick={() => setCardAmount(feeObj.valueVnd)}
                              >
                                <div className="tabular" style={{ fontWeight: 800, color: '#0C2142', fontSize: 15.5, lineHeight: 1.25 }}>
                                  <VndAmount value={feeObj.valueVnd} />
                                </div>
                                <div className="tabular" style={{ fontSize: 12.5, color: '#0A6847', marginTop: 4, fontWeight: 600, lineHeight: 1.2 }}>
                                  {t('Nhận', 'Receive')} <VndAmount value={feeObj.estimatedReceiveVnd} />
                                </div>
                              </button>
                            );
                          })}
                        </div>

                        {/* Ultra-Clean Single-Row Net-Receive Summary (Zero Slashes, Fixed Height) */}
                        {(() => {
                          const afterThisCardNet = scratchPaidNetVnd + selectedReceiveVnd;
                          const stillMissingAfter = Math.max(0, scratchTargetTotalVnd - afterThisCardNet);
                          const surplusAfter = Math.max(0, afterThisCardNet - scratchTargetTotalVnd);

                          return (
                            <div className="kp-sc-plan-bar" style={{ padding: '13px 16px', gap: 10 }}>
                              <div className="kp-sc-summary-row">
                                <span className="tabular" style={{ color: '#475569', fontWeight: 600 }}>
                                  {scratchPaidNetVnd > 0 ? (
                                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 12 }}>
                                      <span>
                                        {t('Đã nhận', 'Received')}{' '}
                                        <strong style={{ color: '#0A6847' }}><VndAmount value={scratchPaidNetVnd} /></strong>
                                      </span>
                                      <span>
                                        {t('Còn', 'Left')}{' '}
                                        <strong style={{ color: '#0C2142' }}><VndAmount value={scratchRemainingVnd} /></strong>
                                      </span>
                                    </span>
                                  ) : (
                                    <>
                                      {t('Cần nhận', 'Required')}{' '}
                                      <strong style={{ color: '#0C2142' }}><VndAmount value={scratchTargetTotalVnd} /></strong>
                                    </>
                                  )}
                                </span>

                                {stillMissingAfter > 0 ? (
                                  <span className="tabular" style={{ color: '#475569', fontWeight: 600 }}>
                                    {t('Còn thiếu', 'Remaining')}{' '}
                                    <strong style={{ color: '#0C2142' }}><VndAmount value={stillMissingAfter} /></strong>
                                  </span>
                                ) : surplusAfter > 0 ? (
                                  <span
                                    className="tabular"
                                    style={{
                                      display: 'inline-flex',
                                      alignItems: 'center',
                                      gap: 6,
                                      color: '#0A6847',
                                      fontWeight: 700,
                                    }}
                                  >
                                    <span style={{ color: '#64748B', fontWeight: 600 }}>{t('Dư vào ví', 'To wallet')}</span>
                                    <WalletIcon size={16} />
                                    <VndAmount value={surplusAfter} prefix="+" />
                                  </span>
                                ) : (
                                  <span style={{ color: '#0A6847', fontWeight: 700, display: 'inline-flex', alignItems: 'center', gap: 5 }}>
                                    <CheckIcon size={15} />
                                    <span>{t('Đủ thanh toán', 'Ready')}</span>
                                  </span>
                                )}
                              </div>

                              {session.scratchProgress?.cards && session.scratchProgress.cards.length > 0 && (
                                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                                  {session.scratchProgress.cards.map((c) => (
                                    <span
                                      key={c.id}
                                      className="tabular"
                                      style={{
                                        display: 'inline-flex',
                                        alignItems: 'center',
                                        gap: 4,
                                        fontSize: 12,
                                        fontWeight: 600,
                                        color: '#0A6847',
                                        background: '#EAFAF3',
                                        padding: '3px 8px',
                                        borderRadius: 6,
                                      }}
                                    >
                                      <CheckIcon size={12} /> {c.telco} <VndAmount value={c.receivedVnd} prefix="+" />
                                    </span>
                                  ))}
                                </div>
                              )}
                            </div>
                          );
                        })()}

                        <div className="kp-sc-inputs-row">
                          <div style={{ position: 'relative' }}>
                            <div
                              className="kp-label"
                              style={{ display: 'block', marginBottom: 6, cursor: 'default' }}
                              onClick={() => serialInputRef.current?.focus()}
                            >
                              Serial
                            </div>
                            <input
                              id="kp-sc-1"
                              name="kp_sc1"
                              type="text"
                              ref={serialInputRef}
                              className={`kp-cc-input mono tabular ${fieldErrors.serial ? 'is-error' : ''}`}
                              value={cardSerial}
                              onChange={(e) => {
                                setCardSerial(e.target.value);
                                if (fieldErrors.serial) setFieldErrors((prev) => ({ ...prev, serial: undefined }));
                              }}
                              placeholder="100023456789"
                              autoComplete="one-time-code"
                              spellCheck={false}
                              data-lpignore="true"
                              data-1p-ignore="true"
                              data-form-type="other"
                            />
                            {fieldErrors.serial && (
                              <div className="kp-field-error-tip" role="alert">
                                <span className="kp-field-error-icon"><AlertIcon size={14} /></span>
                                <span>{fieldErrors.serial}</span>
                              </div>
                            )}
                          </div>
                          <div style={{ position: 'relative' }}>
                            <div
                              className="kp-label"
                              style={{ display: 'block', marginBottom: 6, cursor: 'default' }}
                              onClick={() => codeInputRef.current?.focus()}
                            >
                              {t('Mã thẻ', 'Card PIN')}
                            </div>
                            <input
                              id="kp-sc-2"
                              name="kp_sc2"
                              type="text"
                              ref={codeInputRef}
                              className={`kp-cc-input kp-input-masked mono tabular ${fieldErrors.code ? 'is-error' : ''}`}
                              value={cardCode}
                              onChange={(e) => {
                                setCardCode(e.target.value);
                                if (fieldErrors.code) setFieldErrors((prev) => ({ ...prev, code: undefined }));
                              }}
                              placeholder="••••••••••••"
                              autoComplete="one-time-code"
                              spellCheck={false}
                              data-lpignore="true"
                              data-1p-ignore="true"
                              data-form-type="other"
                            />
                            {fieldErrors.code && (
                              <div className="kp-field-error-tip" role="alert">
                                <span className="kp-field-error-icon"><AlertIcon size={14} /></span>
                                <span>{fieldErrors.code}</span>
                              </div>
                            )}
                          </div>
                        </div>

                        <button
                          ref={scratchSubmitBtnRef}
                          type="submit"
                          className="kp-cc-submit"
                          disabled={busy || scratchUsedCards >= scratchMaxCards}
                        >
                          <LockIcon size={16} />{' '}
                          {busy ? (
                            t('Đang gửi...', 'Submitting...')
                          ) : scratchUsedCards >= scratchMaxCards ? (
                            t('Đã đạt giới hạn thẻ/đơn', 'Card limit reached')
                          ) : (
                            <>
                              <span>{t('Nạp thẻ', 'Submit Card')}</span>
                              <VndAmount value={selectedReceiveVnd} prefix="+" />
                            </>
                          )}
                        </button>
                      </form>
                    )
                  )}

                  {/* KIPAY WALLET STEP */}
                  {chosenMethod === 'kipay_wallet' && (
                    <div style={{ display: 'grid', gap: 18 }}>
                      <div className="kp-wallet-hero">
                        <div>
                          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 9, fontSize: 13.5, opacity: 0.9, marginBottom: 8 }}>
                            <span style={{ background: '#FFFFFF', borderRadius: 7, padding: '4px 6px', display: 'inline-flex', alignItems: 'center' }}>
                              <WalletIcon size={16} />
                            </span>
                            <span>{t('Số dư Ví KIPAY', 'KIPAY Wallet Balance')}</span>
                          </div>
                          <div className="tabular" style={{ fontSize: 30, fontWeight: 800, lineHeight: 1.15 }}>
                            <VndAmount value={walletBalanceVnd} />
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() => setWalletModalOpen(true)}
                          style={{
                            background: 'rgba(255,255,255,0.14)',
                            color: '#FFFFFF',
                            border: 0,
                            borderRadius: 9,
                            padding: '8px 13px',
                            fontSize: 13,
                            fontWeight: 600,
                            cursor: 'pointer',
                            fontFamily: 'inherit',
                          }}
                        >
                          {t('Lịch sử ví', 'History')}
                        </button>
                      </div>

                      <div style={{ background: '#F7F9FC', borderRadius: 14, padding: '16px 20px', display: 'grid', gap: 11, fontSize: 14.5 }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                          <span style={{ color: '#64748B' }}>{t('Cần thanh toán', 'Amount due')}</span>
                          <strong className="tabular" style={{ color: '#0C2142' }}><VndAmount value={scratchRemainingVnd} /></strong>
                        </div>
                        {walletBalanceVnd >= scratchRemainingVnd ? (
                          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                            <span style={{ color: '#64748B' }}>{t('Số dư sau thanh toán', 'Balance after payment')}</span>
                            <strong className="tabular" style={{ color: '#0A6847' }}>
                              <VndAmount value={walletBalanceVnd - scratchRemainingVnd} />
                            </strong>
                          </div>
                        ) : (
                          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                            <span style={{ color: '#B42318' }}>{t('Số dư còn thiếu', 'Shortfall')}</span>
                            <strong className="tabular" style={{ color: '#B42318' }}>
                              <VndAmount value={scratchRemainingVnd - walletBalanceVnd} />
                            </strong>
                          </div>
                        )}
                      </div>

                      {walletBalanceVnd >= scratchRemainingVnd ? (
                        <button
                          type="button"
                          className="kp-cc-submit"
                          disabled={busy}
                          onClick={handleWalletPay}
                        >
                          <LockIcon size={16} />
                          {busy ? (
                            t('Đang thanh toán...', 'Paying...')
                          ) : (
                            <>
                              <span>{t('Thanh toán', 'Pay')}</span>
                              <VndAmount value={scratchRemainingVnd} />
                            </>
                          )}
                        </button>
                      ) : (
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
                          <button
                            type="button"
                            className="kp-btn kp-btn-outline"
                            onClick={() => handleSelectMethod('scratch_card')}
                          >
                            {t('Nạp thẻ cào', 'Use Scratch Card')}
                          </button>
                          <button
                            type="button"
                            className="kp-btn kp-btn-accent"
                            onClick={() => handleSelectMethod('bank_transfer_vietqr')}
                          >
                            {t('Chuyển khoản VietQR', 'Use VietQR')}
                          </button>
                        </div>
                      )}
                    </div>
                  )}

                  {/* 3D CARD STEP */}
                  {chosenMethod === 'sandbox_card_preview' && (
                    <InteractiveSandboxCard
                      amountLabel={<VndAmount value={session.order.customerPayableVnd} />}
                      submitting={busy}
                      onSubmitToken={handleSandboxCardPay}
                    />
                  )}
                </div>
              )}
            </section>

            {/* Clean Minimal Text Actions Below the White Sheet (Zero Extra Boxes!) */}
            {!isDone && (
              <div className="kp-checkout-actions">
                <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
                  <button
                    type="button"
                    disabled={busy}
                    className="kp-action-link"
                    onClick={async () => {
                      await apiRequest(`/api/checkout/sessions/${sessionToken}/cancel`, { method: 'POST', skipAuth: true });
                      await fetchSession();
                    }}
                  >
                    <CloseIcon size={15} /> {t('Hủy giao dịch', 'Cancel payment')}
                  </button>
                  {step === 'pay' && (
                    <button
                      type="button"
                      className="kp-action-link"
                      style={{ color: '#1456C6' }}
                      onClick={() => {
                        setFieldErrors({});
                        setStep('select');
                      }}
                    >
                      <ArrowLeftIcon size={15} /> {t('Đổi phương thức', 'Change method')}
                    </button>
                  )}
                </div>
                {step === 'pay' && chosenMethod === 'bank_transfer_vietqr' && (
                  <button
                    type="button"
                    disabled={busy || checkState === 'checking'}
                    onClick={handleManualCheck}
                    className={`kp-action-link ${checkState === 'checking' ? 'is-checking' : checkState === 'not_yet' ? 'is-checked' : ''}`}
                  >
                    {checkState === 'checking' ? (
                      <>
                        <RefreshIcon size={15} className="kp-spin" />
                        <span>{t('Đang kiểm tra...', 'Checking...')}</span>
                      </>
                    ) : checkState === 'not_yet' ? (
                      <>
                        <ClockIcon size={15} />
                        <span>{t('Chưa nhận giao dịch', 'Not received yet')}</span>
                      </>
                    ) : (
                      <>
                        <RefreshIcon size={15} />
                        <span>{t('Kiểm tra', 'Refresh')}</span>
                      </>
                    )}
                  </button>
                )}
              </div>
            )}
          </div>
        </div>
      </main>

      <GatewayFooter />
      </div>

      {/* Ví KIPAY Balance & History Modal */}
      {walletModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          onClick={() => setWalletModalOpen(false)}
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 90,
            background: 'rgba(15, 23, 42, 0.36)',
            display: 'grid',
            placeItems: 'center',
            padding: 20,
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              background: '#FFFFFF',
              borderRadius: 20,
              width: '100%',
              maxWidth: 460,
              maxHeight: '82vh',
              display: 'flex',
              flexDirection: 'column',
              overflow: 'hidden',
            }}
          >
            <div style={{ padding: '18px 20px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, fontWeight: 700, fontSize: 16, color: '#0C2142' }}>
                <span style={{ color: '#1456C6', display: 'inline-flex' }}><WalletIcon size={18} /></span>
                <span>{t('Ví KIPAY', 'KIPAY Wallet')}</span>
              </div>
              <button
                type="button"
                aria-label={t('Đóng', 'Close')}
                onClick={() => setWalletModalOpen(false)}
                style={{
                  background: '#F4F6FA',
                  border: 0,
                  borderRadius: 9,
                  width: 32,
                  height: 32,
                  cursor: 'pointer',
                  color: '#475569',
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <CloseIcon size={16} />
              </button>
            </div>

            <div style={{ padding: '0 20px 18px' }}>
              <div style={{ background: '#0C2142', color: '#FFFFFF', borderRadius: 14, padding: '18px 20px' }}>
                <div style={{ fontSize: 12.5, opacity: 0.78, marginBottom: 4 }}>
                  {session.wallet?.ownerKey ?? 'buyer.sandbox@kiyo.vn'}
                </div>
                <div className="tabular" style={{ fontSize: 28, fontWeight: 800 }}>
                  <VndAmount value={walletBalanceVnd} />
                </div>
              </div>
            </div>

            <div style={{ padding: '0 20px 20px', overflowY: 'auto', display: 'grid', gap: 8 }}>
              {session.wallet?.recentTransactions && session.wallet.recentTransactions.length > 0 ? (
                session.wallet.recentTransactions.map((tx) => {
                  const isCredit = tx.txType.startsWith('credit');
                  return (
                    <div
                      key={tx.id}
                      style={{
                        background: '#F7F9FC',
                        borderRadius: 11,
                        padding: '11px 14px',
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        gap: 12,
                      }}
                    >
                      <div style={{ minWidth: 0 }}>
                        <div style={{ fontSize: 13.5, fontWeight: 600, color: '#0C2142' }}>{tx.description}</div>
                        <div style={{ fontSize: 12, color: '#64748B', marginTop: 2 }} className="tabular">
                          {formatDateTime(tx.createdAt, lang)}
                        </div>
                      </div>
                      <div className="tabular" style={{ fontWeight: 800, fontSize: 14, color: isCredit ? '#0A6847' : '#0C2142', flexShrink: 0 }}>
                        <VndAmount value={tx.amountVnd} prefix={isCredit ? '+' : '-'} />
                      </div>
                    </div>
                  );
                })
              ) : (
                <div style={{ textAlign: 'center', color: '#64748B', fontSize: 13.5, padding: '16px 8px' }}>
                  {t('Tiền dư khi nạp thẻ cào sẽ tự động cộng vào Ví KIPAY của bạn', 'Any surplus from scratch card top-ups is automatically added here')}
                </div>
              )}
              <Link
                to={`/wallet?owner=${encodeURIComponent(session.wallet?.ownerKey ?? 'buyer.sandbox@kiyo.vn')}`}
                className="kp-btn kp-btn-outline"
                style={{ width: '100%', marginTop: 6 }}
              >
                {t('Mở trang Ví KIPAY', 'Open Full Wallet')}
              </Link>
            </div>
          </div>
        </div>
      )}

      <PrintableReceipt
        merchantName={session.merchant.name}
        merchantLogoUrl={session.merchant.logoUrl}
        orderId={session.order.orderId}
        description={session.order.description}
        transferContent={session.order.transferContent}
        amountVnd={session.order.amountVnd}
        customerPayableVnd={session.order.customerPayableVnd}
        receivedAmountVnd={session.order.receivedAmountVnd}
        referenceNo={formatReferenceCode(session.receipt?.referenceNo ?? session.paymentId)}
        paymentId={formatReferenceCode(session.paymentId)}
        selectedMethod={session.selectedMethod ?? chosenMethod}
        status={session.status}
        timestampIso={session.paidAt ?? session.receipt?.paidAt ?? session.createdAt ?? session.expiresAt}
      />
    </>
  );
}
