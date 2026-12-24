import { cleanDisplayName } from './BrandVisuals';
import { AlertIcon, CheckIcon, KiyopayLogo, MailIcon, PhoneIcon, VndAmount } from './Icons';
import { QrCodeSvg } from './QrCodeSvg';

interface PrintableReceiptProps {
  merchantName: string;
  merchantLogoUrl?: string | null;
  orderId: string;
  description: string;
  transferContent: string;
  amountVnd: number;
  customerPayableVnd: number;
  receivedAmountVnd: number;
  referenceNo: string;
  paymentId: string;
  selectedMethod: string | null;
  status: string;
  timestampIso: string | null | undefined;
}

const VI_DIGITS = ['không', 'một', 'hai', 'ba', 'bốn', 'năm', 'sáu', 'bảy', 'tám', 'chín'];
const VI_SCALES = ['', 'nghìn', 'triệu', 'tỷ', 'nghìn tỷ'];

function readThreeDigits(num: number, showZeroHundred: boolean): string {
  const h = Math.floor(num / 100);
  const t = Math.floor((num % 100) / 10);
  const u = num % 10;
  const parts: string[] = [];

  if (h > 0 || showZeroHundred) {
    parts.push(`${VI_DIGITS[h]} trăm`);
  }
  if (t > 1) {
    parts.push(`${VI_DIGITS[t]} mươi`);
    if (u === 1) parts.push('mốt');
    else if (u === 4) parts.push('tư');
    else if (u === 5) parts.push('lăm');
    else if (u > 0) parts.push(VI_DIGITS[u]!);
  } else if (t === 1) {
    parts.push('mười');
    if (u === 5) parts.push('lăm');
    else if (u > 0) parts.push(VI_DIGITS[u]!);
  } else if (u > 0) {
    if (h > 0 || showZeroHundred) parts.push('lẻ');
    parts.push(VI_DIGITS[u]!);
  }
  return parts.join(' ');
}

function vndToVietnameseWords(rawAmount: number): string {
  const amount = Math.max(0, Math.trunc(rawAmount));
  if (amount === 0) return 'Không đồng';
  const groups: number[] = [];
  let n = amount;
  while (n > 0) {
    groups.push(n % 1000);
    n = Math.floor(n / 1000);
  }
  const parts: string[] = [];
  for (let i = groups.length - 1; i >= 0; i -= 1) {
    const g = groups[i]!;
    if (g === 0) continue;
    const text = readThreeDigits(g, i < groups.length - 1);
    const scale = VI_SCALES[i] ?? '';
    parts.push(scale ? `${text} ${scale}` : text);
  }
  const sentence = parts.join(' ').replace(/\s+/g, ' ').trim();
  const capitalized = sentence.charAt(0).toUpperCase() + sentence.slice(1);
  return `${capitalized} đồng chẵn`;
}

function methodLabelVi(code: string | null): string {
  switch (code) {
    case 'bank_transfer_vietqr':
      return 'Chuyển khoản VietQR';
    case 'scratch_card':
      return 'Thẻ cào điện thoại';
    case 'kipay_wallet':
      return 'Ví KIPAY';
    case 'sandbox_card_preview':
    case 'international_card':
      return 'Thẻ quốc tế';
    case 'domestic_atm_napas':
      return 'Thẻ ATM nội địa NAPAS';
    default:
      return 'KIPAY';
  }
}

export function PrintableReceipt({
  merchantName,
  merchantLogoUrl,
  orderId,
  description,
  transferContent,
  amountVnd,
  customerPayableVnd,
  receivedAmountVnd,
  referenceNo,
  selectedMethod,
  status,
  timestampIso,
}: PrintableReceiptProps) {
  const dt = timestampIso ? new Date(timestampIso) : new Date();
  const day = String(dt.getDate()).padStart(2, '0');
  const month = String(dt.getMonth() + 1).padStart(2, '0');
  const year = dt.getFullYear();
  const hh = String(dt.getHours()).padStart(2, '0');
  const mm = String(dt.getMinutes()).padStart(2, '0');
  const ss = String(dt.getSeconds()).padStart(2, '0');

  const paidTotal =
    selectedMethod === 'scratch_card'
      ? customerPayableVnd
      : receivedAmountVnd || customerPayableVnd || amountVnd;
  const cleanShop = cleanDisplayName(merchantName);
  const cleanDesc = cleanDisplayName(description);
  const isPaid = status === 'succeeded';

  const statusText = isPaid
    ? 'Thanh toán thành công'
    : status === 'expired'
      ? 'Giao dịch đã hết hạn'
      : status === 'cancelled'
        ? 'Giao dịch đã bị hủy'
        : 'Đang chờ thanh toán';

  const qrLookupPayload = `KIPAY|${referenceNo}|${orderId}|${paidTotal}`;

  return (
    <div className="kp-print-receipt" aria-hidden="true">
      <div className="kp-pr-sheet">
        {/* Top Brand + Document Number */}
        <div className="kp-pr-top">
          <div>
            <KiyopayLogo height={34} />
            <div className="kp-pr-org">CÔNG TY CỔ PHẦN KIYOVN</div>
          </div>
          <div className="kp-pr-top-right">
            <div className={`kp-pr-status-pill ${isPaid ? 'is-paid' : 'is-other'}`}>
              {isPaid ? <CheckIcon size={14} /> : <AlertIcon size={14} />}
              <span>{statusText}</span>
            </div>
            <div className="kp-pr-doc-no">
              <span>Số chứng từ</span>
              <strong className="mono">{referenceNo}</strong>
            </div>
          </div>
        </div>

        {/* Vietnamese Standard Receipt Title & Date */}
        <div className="kp-pr-title-block">
          <div className="kp-pr-title">BIÊN NHẬN THANH TOÁN</div>
          <div className="kp-pr-date">
            Ngày {day} tháng {month} năm {year}
          </div>
        </div>

        {/* Seller & Payment Info Card (Soft Web Style, Zero Slashes / Parentheses) */}
        <div className="kp-pr-card">
          <div className="kp-pr-row">
            <span className="kp-pr-label">Đơn vị bán hàng</span>
            <span className="kp-pr-val" style={{ display: 'inline-flex', alignItems: 'center', gap: 7, fontWeight: 700 }}>
              {merchantLogoUrl && (
                <img src={merchantLogoUrl} alt="" style={{ width: 18, height: 18, objectFit: 'contain' }} />
              )}
              <span>{cleanShop}</span>
            </span>
          </div>
          <div className="kp-pr-row">
            <span className="kp-pr-label">Mã đơn hàng</span>
            <strong className="kp-pr-val mono">{orderId}</strong>
          </div>
          <div className="kp-pr-row">
            <span className="kp-pr-label">Hình thức thanh toán</span>
            <span className="kp-pr-val" style={{ fontWeight: 600 }}>{methodLabelVi(selectedMethod)}</span>
          </div>
          {transferContent && (
            <div className="kp-pr-row">
              <span className="kp-pr-label">Nội dung chuyển khoản</span>
              <strong className="kp-pr-val mono" style={{ color: '#1456C6' }}>{transferContent}</strong>
            </div>
          )}
          <div className="kp-pr-row">
            <span className="kp-pr-label">Đơn vị tiền tệ</span>
            <span className="kp-pr-val" style={{ fontWeight: 600 }}>VND</span>
          </div>
          <div className="kp-pr-row">
            <span className="kp-pr-label">Thời gian giao dịch</span>
            <span className="kp-pr-val tabular">{hh}:{mm}:{ss}  {day}-{month}-{year}</span>
          </div>
        </div>

        {/* Structured Vietnamese Standard Line-Item Data Table */}
        <table className="kp-pr-table">
          <thead>
            <tr>
              <th style={{ width: 46, textAlign: 'center' }}>STT</th>
              <th style={{ textAlign: 'left' }}>Tên hàng hóa, dịch vụ</th>
              <th style={{ width: 68, textAlign: 'center' }}>ĐVT</th>
              <th style={{ width: 82, textAlign: 'center' }}>Số lượng</th>
              <th style={{ width: 124, textAlign: 'right' }}>Đơn giá</th>
              <th style={{ width: 132, textAlign: 'right' }}>Thành tiền</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td style={{ textAlign: 'center', color: '#475569' }}>1</td>
              <td style={{ fontWeight: 600, color: '#0C2142' }}>{cleanDesc}</td>
              <td style={{ textAlign: 'center', color: '#475569' }}>Gói</td>
              <td style={{ textAlign: 'center' }} className="tabular">1</td>
              <td style={{ textAlign: 'right' }} className="tabular"><VndAmount value={amountVnd} /></td>
              <td style={{ textAlign: 'right', fontWeight: 700, color: '#0C2142' }} className="tabular"><VndAmount value={amountVnd} /></td>
            </tr>
          </tbody>
          <tfoot>
            <tr>
              <td colSpan={5} style={{ textAlign: 'right', color: '#475569' }}>Cộng tiền hàng</td>
              <td style={{ textAlign: 'right', fontWeight: 600, color: '#0C2142' }} className="tabular">
                <VndAmount value={amountVnd} />
              </td>
            </tr>
            <tr>
              <td colSpan={5} style={{ textAlign: 'right', color: '#475569' }}>Phí giao dịch</td>
              <td style={{ textAlign: 'right', fontWeight: 600, color: '#0C2142' }} className="tabular">
                <VndAmount value={Math.max(0, paidTotal - amountVnd)} />
              </td>
            </tr>
            <tr className="kp-pr-grand-row">
              <td colSpan={5} style={{ textAlign: 'right', fontWeight: 700, color: '#0C2142' }}>
                Tổng tiền thanh toán
              </td>
              <td style={{ textAlign: 'right', fontWeight: 800, fontSize: 15, color: isPaid ? '#0A6847' : '#0C2142' }} className="tabular">
                <VndAmount value={paidTotal} />
              </td>
            </tr>
          </tfoot>
        </table>

        {/* Mandatory Vietnamese Amount in Words */}
        <div className="kp-pr-words">
          <span>Số tiền viết bằng chữ</span>
          <strong>{vndToVietnameseWords(paidTotal)}</strong>
        </div>

        {/* Clean Footer + Pure Frameless QR (Zero Digital Signature, Zero Box Around QR) */}
        <div className="kp-pr-footer">
          <div className="kp-pr-footer-info">
            <div className="kp-pr-footer-contacts">
              <span className="kp-pr-contact">
                <PhoneIcon size={14} />
                <span>1900 0000</span>
              </span>
              <span className="kp-pr-contact" style={{ color: '#1456C6' }}>
                <MailIcon size={14} />
                <span>support@kiyo.vn</span>
              </span>
            </div>
            <div className="kp-pr-note">
              Chứng từ xác nhận thanh toán điện tử không thay thế hóa đơn giá trị gia tăng
            </div>
          </div>
          <div className="kp-pr-qr">
            <QrCodeSvg payload={qrLookupPayload} size={76} margin={0} borderRadius={0} />
          </div>
        </div>
      </div>
    </div>
  );
}
