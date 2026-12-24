// Local in-memory shim for the original KiPay CheckoutPage demo (zero backend required)

export function formatDateTime(value: string | null | undefined, lang: 'vi' | 'en' = 'vi'): string {
  if (!value) return '';
  const d = new Date(value);
  if (Number.isNaN(d.getTime())) return value;
  return new Intl.DateTimeFormat(lang === 'vi' ? 'vi-VN' : 'en-US', {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
  }).format(d);
}

interface DemoStoreSeed {
  merchantName: string;
  brandColor: string;
  orderId: string;
  description: string;
  amountVnd: number;
  transferContent: string;
  bankCode: string;
  bankName: string;
  accountNumber: string;
  accountName: string;
}

const SEEDS: Record<string, DemoStoreSeed> = {
  'demo-fashion': {
    merchantName: 'Mộc Linen',
    brandColor: '#1456C6',
    orderId: 'ML_2409',
    description: 'Áo sơ mi linen trắng, Size M',
    amountVnd: 490000,
    transferContent: 'KPML2409',
    bankCode: 'TCB',
    bankName: 'Techcombank',
    accountNumber: '19036888999',
    accountName: 'MOC LINEN STUDIO',
  },
  'demo-cafe': {
    merchantName: 'Kiyo Coffee',
    brandColor: '#8B4513',
    orderId: 'CF04_118',
    description: '2 Cà phê sữa đá, 1 Trà đào cam sả',
    amountVnd: 115000,
    transferContent: 'KPCF04118',
    bankCode: 'VCB',
    bankName: 'Vietcombank',
    accountNumber: '1017588888',
    accountName: 'KIYO COFFEE SAIGON',
  },
  'demo-restaurant': {
    merchantName: 'Bếp Phố',
    brandColor: '#B45309',
    orderId: 'BAN12_809',
    description: 'Hóa đơn bữa tối Bàn 12, 4 món chính',
    amountVnd: 680000,
    transferContent: 'KPBAN12809',
    bankCode: 'MB',
    bankName: 'MB Bank',
    accountNumber: '8866247999',
    accountName: 'NHA HANG BEP PHO',
  },
  'demo-hotel': {
    merchantName: 'Làng Biển Resort',
    brandColor: '#0E7490',
    orderId: 'BK_302',
    description: 'Đặt cọc Phòng hướng biển 2 đêm, P302',
    amountVnd: 1500000,
    transferContent: 'KPBK302',
    bankCode: 'BIDV',
    bankName: 'BIDV',
    accountNumber: '3141000888999',
    accountName: 'LANG BIEN RESORT',
  },
};

const METHODS = [
  { code: 'bank_transfer_vietqr', nameVi: 'Chuyển khoản VietQR', nameEn: 'VietQR Bank Transfer', selectable: true },
  { code: 'sandbox_card_preview', nameVi: 'Thẻ Visa / Mastercard / JCB', nameEn: 'Visa / Mastercard / JCB', selectable: true },
  { code: 'kipay_wallet', nameVi: 'Ví KIPAY', nameEn: 'KIPAY Wallet', selectable: true },
  { code: 'scratch_card', nameVi: 'Thẻ cào điện thoại', nameEn: 'Prepaid Scratch Card', selectable: true },
  { code: 'domestic_atm_napas', nameVi: 'Thẻ ATM nội địa NAPAS', nameEn: 'Domestic ATM / NAPAS', selectable: true },
];

const BANKS = [
  { code: 'VCB', shortName: 'Vietcombank' },
  { code: 'MB', shortName: 'MB Bank' },
  { code: 'BIDV', shortName: 'BIDV' },
  { code: 'TCB', shortName: 'Techcombank' },
  { code: 'ACB', shortName: 'ACB' },
  { code: 'ICB', shortName: 'VietinBank' },
];

const SCRATCH_FEES = ['VIETTEL', 'MOBIFONE', 'VINAPHONE', 'VIETNAMOBILE'].flatMap((telco) =>
  [
    [10000, 7850],
    [20000, 15700],
    [30000, 23550],
    [50000, 42000],
    [100000, 84000],
    [200000, 168000],
    [300000, 252000],
    [500000, 407500],
    [1000000, 815000],
  ].map(([valueVnd, estimatedReceiveVnd]) => ({ telco, valueVnd, estimatedReceiveVnd })),
);

const sessions = new Map<string, Record<string, any>>();
let sharedWalletBalance = 1850000;

function getOrCreateSession(token: string) {
  if (!sessions.has(token)) {
    const seed = SEEDS[token] ?? SEEDS['demo-fashion'];
    const now = Date.now();
    sessions.set(token, {
      sessionToken: token,
      paymentId: `PAY-${seed.orderId}`,
      environment: 'sandbox',
      merchant: {
        name: seed.merchantName,
        logoUrl: null,
        brandColor: seed.brandColor,
      },
      order: {
        orderId: seed.orderId,
        description: seed.description,
        amountVnd: seed.amountVnd,
        customerPayableVnd: seed.amountVnd,
        receivedAmountVnd: 0,
        transferContent: seed.transferContent,
      },
      status: 'pending',
      selectedMethod: null,
      instructions: null,
      methods: METHODS,
      banks: BANKS,
      returnUrl: null,
      expiresAt: new Date(now + 15 * 60 * 1000).toISOString(),
      paidAt: null,
      createdAt: new Date(now).toISOString(),
      scratchProgress: {
        paidFaceVnd: 0,
        paidNetVnd: 0,
        remainingVnd: seed.amountVnd,
        surplusToWalletVnd: 0,
        maxCardsPerOrder: 5,
        cards: [],
      },
      wallet: {
        ownerKey: 'demo_user',
        ownerName: 'Khách trải nghiệm',
        balanceVnd: sharedWalletBalance,
        recentTransactions: [],
      },
      receipt: null,
    });
  }
  const s = sessions.get(token)!;
  s.wallet.balanceVnd = sharedWalletBalance;
  return structuredClone(s);
}

export function resetDemoSession(token: string) {
  sessions.delete(token);
}

export async function apiRequest<T = any>(
  url: string,
  options?: { method?: string; body?: unknown; skipAuth?: boolean },
): Promise<T> {
  if (url.startsWith('/api/checkout/scratch-card-fees')) {
    return { fees: SCRATCH_FEES } as T;
  }

  const m = url.match(/^\/api\/checkout\/sessions\/([^/?]+)(?:\/([^/?]+))?/);
  if (!m) {
    throw new Error('Demo endpoint not found');
  }
  const token = decodeURIComponent(m[1]);
  const action = m[2];
  const session = getOrCreateSession(token);
  const seed = SEEDS[token] ?? SEEDS['demo-fashion'];
  const payload = (options?.body ?? {}) as Record<string, any>;

  if (!action) {
    return session as T;
  }

  const stored = sessions.get(token)!;

  if (action === 'select-method') {
    const method = payload.method || 'bank_transfer_vietqr';
    stored.selectedMethod = method;
    if (method === 'bank_transfer_vietqr') {
      const bankCode = payload.bankCode || seed.bankCode;
      const bankObj = BANKS.find((b) => b.code === bankCode);
      stored.instructions = {
        kind: 'vietqr',
        vietqr: {
          bankCode,
          bankName: bankObj?.shortName ?? seed.bankName,
          accountNumber: seed.accountNumber,
          accountName: seed.accountName,
          amountVnd: seed.amountVnd,
          transferContent: seed.transferContent,
          emvQrPayload: `00020101021238540010A000000727012400069704360110${seed.accountNumber}0208QRIBFTTA53037045406${seed.amountVnd}5802VN62120808${seed.transferContent}6304ABCD`,
        },
      };
    } else {
      stored.instructions = { kind: method };
    }
    return { ok: true } as T;
  }

  if (action === 'wallet-pay') {
    if (sharedWalletBalance < stored.order.customerPayableVnd) {
      sharedWalletBalance = 1850000;
    }
    sharedWalletBalance -= stored.order.customerPayableVnd;
    stored.wallet.balanceVnd = sharedWalletBalance;
    stored.status = 'succeeded';
    stored.paidAt = new Date().toISOString();
    stored.receipt = {
      referenceNo: `KPW-${seed.orderId}`,
      receivedAmountVnd: stored.order.customerPayableVnd,
      paidAt: stored.paidAt,
    };
    return { ok: true } as T;
  }

  if (action === 'sandbox-card-pay') {
    stored.status = 'succeeded';
    stored.paidAt = new Date().toISOString();
    stored.receipt = {
      referenceNo: `KPC-${seed.orderId}`,
      receivedAmountVnd: stored.order.customerPayableVnd,
      paidAt: stored.paidAt,
    };
    return { ok: true } as T;
  }

  if (action === 'scratch-card') {
    const face = Number(payload.declaredAmountVnd || 100000);
    const net = Math.round(face * 0.84);
    stored.scratchProgress.paidFaceVnd += face;
    stored.scratchProgress.paidNetVnd += net;
    stored.scratchProgress.remainingVnd = Math.max(0, stored.order.customerPayableVnd - stored.scratchProgress.paidNetVnd);
    stored.scratchProgress.cards.push({
      id: `card_${Date.now()}`,
      referenceNo: `SC${Date.now().toString().slice(-6)}`,
      telco: payload.telco || 'VIETTEL',
      serialMasked: `****${String(payload.serial || '1234').slice(-4)}`,
      faceValueVnd: face,
      receivedVnd: net,
      status: 'succeeded',
      createdAt: new Date().toISOString(),
    });
    if (stored.scratchProgress.remainingVnd === 0) {
      stored.status = 'succeeded';
      stored.paidAt = new Date().toISOString();
      stored.receipt = {
        referenceNo: `KPS-${seed.orderId}`,
        receivedAmountVnd: stored.order.customerPayableVnd,
        paidAt: stored.paidAt,
      };
    }
    return { ok: true } as T;
  }

  if (action === 'cancel') {
    stored.status = 'cancelled';
    return { ok: true } as T;
  }

  return { ok: true } as T;
}
