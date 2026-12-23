export interface SampleOrder {
  id: string;
  label: string;
  merchant: string;
  orderCode: string;
  amount: number;
  bank: string;
  bankShort: string;
  accountNo: string;
  accountName: string;
  description: string;
  webhookEndpoint: string;
  channel: string;
}

export const SAMPLE_ORDERS: SampleOrder[] = [
  {
    id: 'ecommerce',
    label: 'Đơn TMĐT',
    merchant: 'Kiyo Store VN',
    orderCode: 'KP8842',
    amount: 1250000,
    bank: 'Vietcombank',
    bankShort: 'VCB',
    accountNo: '1029 8842 9901',
    accountName: 'CONG TY TNHH KIPAY DEMO',
    description: 'KP8842 THANH TOAN DON HANG',
    webhookEndpoint: 'POST https://api.kiyostore.vn/webhooks/kipay',
    channel: 'Telegram · #don-hang-online',
  },
  {
    id: 'saas',
    label: 'Gói SaaS Pro',
    merchant: 'CloudKit AI',
    orderCode: 'KP3190',
    amount: 490000,
    bank: 'MB Bank',
    bankShort: 'MB',
    accountNo: '9900 3190 8888',
    accountName: 'CLOUDKIT VIETNAM JSC',
    description: 'KP3190 NANG CAP GOI PRO',
    webhookEndpoint: 'POST https://app.cloudkit.vn/api/billing/hook',
    channel: 'Lark Bot · #saas-revenue',
  },
  {
    id: 'pos',
    label: 'Quầy F&B',
    merchant: 'Mộc Coffee Roasters',
    orderCode: 'KP0417',
    amount: 185000,
    bank: 'ACB',
    bankShort: 'ACB',
    accountNo: '2041 7789 001',
    accountName: 'HO KINH DOANH MOC COFFEE',
    description: 'KP0417 BAN 04 QUAY Q1',
    webhookEndpoint: 'POST https://pos.moccoffee.vn/v1/confirm',
    channel: 'Loa Ting-Ting · Chi nhánh Q1',
  },
];

export type BankCategory = 'all' | 'openapi' | 'va' | 'sme';

export interface BankItem {
  code: string;
  name: string;
  color: string;
  tag: string;
  latency: string;
  categories: BankCategory[];
}

export const VIETNAM_BANKS: BankItem[] = [
  { code: 'VCB', name: 'Vietcombank', color: '#006B3F', tag: 'Open API · VA', latency: '1.4s', categories: ['all', 'openapi', 'va', 'sme'] },
  { code: 'MB', name: 'MB Bank', color: '#141ED2', tag: 'Open API · VA', latency: '1.1s', categories: ['all', 'openapi', 'va', 'sme'] },
  { code: 'ACB', name: 'ACB', color: '#005BAC', tag: 'Open API · VA', latency: '1.3s', categories: ['all', 'openapi', 'va', 'sme'] },
  { code: 'BIDV', name: 'BIDV', color: '#006666', tag: 'Open API · VA', latency: '1.6s', categories: ['all', 'openapi', 'va'] },
  { code: 'VTB', name: 'VietinBank', color: '#00569C', tag: 'Open API · VA', latency: '1.7s', categories: ['all', 'openapi', 'va'] },
  { code: 'TCB', name: 'Techcombank', color: '#D91A21', tag: 'QR 24/7 · HKD', latency: '1.8s', categories: ['all', 'sme'] },
  { code: 'VPB', name: 'VPBank', color: '#009640', tag: 'Open API · VA', latency: '1.5s', categories: ['all', 'openapi', 'va', 'sme'] },
  { code: 'TPB', name: 'TPBank', color: '#6E2585', tag: 'Open API', latency: '1.6s', categories: ['all', 'openapi', 'sme'] },
  { code: 'STB', name: 'Sacombank', color: '#0055A5', tag: 'Open API · VA', latency: '1.9s', categories: ['all', 'openapi', 'va'] },
  { code: 'OCB', name: 'OCB', color: '#008B45', tag: 'Open API · VA', latency: '1.2s', categories: ['all', 'openapi', 'va', 'sme'] },
  { code: 'MSB', name: 'MSB', color: '#E83C25', tag: 'Open API', latency: '1.8s', categories: ['all', 'openapi', 'sme'] },
  { code: 'VIB', name: 'VIB', color: '#005BAA', tag: 'QR 24/7', latency: '2.0s', categories: ['all', 'sme'] },
  { code: 'HDB', name: 'HDBank', color: '#D71920', tag: 'Open API', latency: '1.9s', categories: ['all', 'openapi'] },
  { code: 'SHB', name: 'SHB', color: '#F37021', tag: 'VA Doanh nghiệp', latency: '2.1s', categories: ['all', 'va'] },
  { code: 'KLB', name: 'KienlongBank', color: '#D9272E', tag: 'Open API · VA', latency: '1.4s', categories: ['all', 'openapi', 'va', 'sme'] },
  { code: 'SHIN', name: 'Shinhan Bank', color: '#0046FF', tag: 'Open API', latency: '1.6s', categories: ['all', 'openapi'] },
];

export type CodeTabKey = 'nodejs' | 'php' | 'python' | 'curl' | 'webhook';

export interface CodeTab {
  key: CodeTabKey;
  label: string;
  filename: string;
  code: string;
}

export const CODE_TABS: CodeTab[] = [
  {
    key: 'nodejs',
    label: 'Node.js / TS',
    filename: 'create-payment.ts',
    code: `import { KiPay } from '@kipay/sdk';

const kipay = new KiPay({
  apiKey: process.env.KIPAY_SECRET_KEY!,
});

// Tạo mã VietQR động kèm theo dõi webhook tự động
const payment = await kipay.qr.create({
  orderCode: 'KP8842',
  amount: 1250000,
  bankCode: 'VCB',
  description: 'KP8842 THANH TOAN DON HANG',
  expireInSeconds: 900,
});

console.log(payment.qrImageUrl); // Ảnh VietQR chuẩn NAPAS 247
console.log(payment.checkoutUrl); // Link trang thanh toán sẵn dùng`,
  },
  {
    key: 'php',
    label: 'PHP / Laravel',
    filename: 'KiPayWebhookController.php',
    code: `<?php
// Xác thực chữ ký HMAC-SHA256 từ KiPay Webhook
$signature = $_SERVER['HTTP_X_KIPAY_SIGNATURE'] ?? '';
$rawBody   = file_get_contents('php://input');
$expected  = hash_hmac('sha256', $rawBody, env('KIPAY_WEBHOOK_SECRET'));

if (!hash_equals($expected, $signature)) {
    http_response_code(401);
    exit('Invalid signature');
}

$event = json_decode($rawBody, true);
if ($event['type'] === 'transaction.matched') {
    Order::markAsPaid($event['data']['orderCode'], $event['data']['amount']);
}

http_response_code(200);
echo json_encode(['received' => true]);`,
  },
  {
    key: 'python',
    label: 'Python / FastAPI',
    filename: 'webhook.py',
    code: `import hmac, hashlib, os
from fastapi import FastAPI, Request, HTTPException

app = FastAPI()

@app.post("/webhooks/kipay")
async def handle_kipay_webhook(request: Request):
    body = await request.body()
    sig = request.headers.get("X-KiPay-Signature", "")
    digest = hmac.new(
        os.environ["KIPAY_WEBHOOK_SECRET"].encode(),
        body,
        hashlib.sha256,
    ).hexdigest()

    if not hmac.compare_digest(sig, digest):
        raise HTTPException(status_code=401, detail="Invalid signature")

    payload = await request.json()
    return {"status": "confirmed", "order": payload["data"]["orderCode"]}`,
  },
  {
    key: 'curl',
    label: 'cURL REST',
    filename: 'terminal.sh',
    code: `curl -X POST https://api.kipay.vn/v1/qr/create \\
  -H "Authorization: Bearer kp_live_9f8a7c6d..." \\
  -H "Content-Type: application/json" \\
  -d '{
    "orderCode": "KP8842",
    "amount": 1250000,
    "bankAccountId": "ba_vcb_01",
    "description": "KP8842 THANH TOAN DON HANG",
    "notifyChannels": ["webhook", "telegram", "soundbox"]
  }'`,
  },
  {
    key: 'webhook',
    label: 'Webhook JSON',
    filename: 'event.transaction.matched.json',
    code: `{
  "id": "evt_01JKR8X9Q4M2A7B5",
  "type": "transaction.matched",
  "createdAt": "2026-12-23T10:25:14.208Z",
  "signatureAlg": "HMAC-SHA256",
  "data": {
    "orderCode": "KP8842",
    "bankCode": "VCB",
    "accountNumber": "102988429901",
    "amount": 1250000,
    "currency": "VND",
    "referenceCode": "FT26357891042",
    "content": "KP8842 THANH TOAN DON HANG",
    "latencyMs": 1420,
    "status": "PAID"
  }
}`,
  },
];

export interface IntegrationItem {
  name: string;
  category: string;
  badge: string;
  description: string;
}

export const INTEGRATIONS: IntegrationItem[] = [
  { name: 'WooCommerce', category: 'TMĐT', badge: 'Plugin 1-Click', description: 'Tự tạo QR & đổi trạng thái đơn Processing tức thì.' },
  { name: 'Sapo & Haravan', category: 'Bán lẻ VN', badge: 'Sẵn sàng', description: 'Đồng bộ đơn đa kênh, tự xác nhận COD/Chuyển khoản.' },
  { name: 'Shopify', category: 'Global', badge: 'App chuẩn', description: 'Chấp nhận VietQR bản địa cho gian hàng Shopify tại VN.' },
  { name: 'WHMCS & Hosting', category: 'SaaS / Cloud', badge: 'Module chính thức', description: 'Tự động kích hoạt VPS, tên miền ngay sau khi nhận tiền.' },
  { name: 'Telegram & Zalo Bot', category: 'Thông báo', badge: 'Realtime', description: 'Chia nhóm báo tiền về theo từng cửa hàng/thu ngân.' },
  { name: 'Lark & Discord', category: 'Nội bộ', badge: 'Webhook', description: 'Đẩy thẻ giao dịch đẹp mắt vào kênh vận hành đội ngũ.' },
  { name: 'Google Sheets & n8n', category: 'No-Code', badge: 'Tự động hóa', description: 'Ghi sổ quỹ tự động, kết nối 500+ workflow không cần code.' },
  { name: 'MISA / Viettel Invoice', category: 'Hóa đơn', badge: 'Mới', description: 'Tự động phát hành hóa đơn VAT điện tử ngay khi khớp đơn.' },
];

export interface BusinessModel {
  id: string;
  tag: string;
  title: string;
  summary: string;
  metrics: string;
  highlights: string[];
  mockTitle: string;
  mockRows: { label: string; value: string; status: string }[];
}

export const BUSINESS_MODELS: BusinessModel[] = [
  {
    id: 'ecommerce',
    tag: 'WEBSITE & TMĐT',
    title: 'Chốt đơn tự động 24/7, không còn cảnh chụp ảnh bill',
    summary:
      'Khách hàng quét mã VietQR động trên trang thanh toán, hệ thống tự động điền đúng số tiền và mã đơn. Tiền vào tài khoản ngân hàng, đơn hàng tự chuyển sang Đã thanh toán sau chưa đầy 3 giây.',
    metrics: 'Giảm 85% thời gian đối soát kế toán',
    highlights: [
      'Plugin chính thức cho WooCommerce, Haravan, Sapo, Shopify',
      'Xử lý chuẩn xác chuyển thiếu/thừa tiền, tránh sót đơn đêm khuya',
      'Tiền về thẳng ngân hàng doanh nghiệp, không bị giam vốn T+3',
    ],
    mockTitle: 'Đơn hàng TMĐT · Tự động đối soát',
    mockRows: [
      { label: '#KP-8842 · Nguyễn Minh Anh', value: '+1.250.000 ₫', status: 'Khớp · 1.2s' },
      { label: '#KP-8841 · Trần Bảo Long', value: '+640.000 ₫', status: 'Khớp · 1.5s' },
      { label: '#KP-8840 · Lê Thu Hà', value: '+2.190.000 ₫', status: 'Xuất VAT' },
    ],
  },
  {
    id: 'saas',
    tag: 'PHẦN MỀM SAAS & AI',
    title: 'Kích hoạt tài khoản & gói cước ngay bằng 1 Webhook duy nhất',
    summary:
      'Tích hợp API/SDK gọn nhẹ vào hệ thống Node.js, Python, Go hay PHP chỉ trong 5 phút. Kèm chữ ký số HMAC-SHA256, cơ chế tự gửi lại (auto-retry) và CLI debug ngay tại localhost.',
    metrics: 'Tích hợp trung bình < 15 phút',
    highlights: [
      'Môi trường Sandbox mô phỏng giao dịch miễn phí không giới hạn',
      'Tích hợp sẵn MCP Server & CLI cho các trợ lý AI (Claude, Cursor)',
      'Idempotency key chống xử lý trùng lặp giao dịch 100%',
    ],
    mockTitle: 'Webhook Delivery · API Log',
    mockRows: [
      { label: 'evt_01JK · Pro Plan Monthly', value: '200 OK', status: '142 ms' },
      { label: 'evt_01JJ · Credit Pack 500k', value: '200 OK', status: '118 ms' },
      { label: 'evt_01JI · Team Upgrade', value: '200 OK', status: '164 ms' },
    ],
  },
  {
    id: 'retail',
    tag: 'CỬA HÀNG F&B & CHUỖI POS',
    title: 'Loa ting-ting đọc số tiền, nhân viên không cần hỏi chủ quán',
    summary:
      'Tạo tài khoản định danh (VA) hoặc mã QR động riêng cho từng quầy thu ngân. Khách chuyển xong là loa phát giọng đọc số tiền và báo về nhóm Telegram/App chi nhánh — bảo mật hoàn toàn số dư tài khoản chính.',
    metrics: 'Chống 100% bill giả & Photoshop',
    highlights: [
      'Phân quyền xem biến động theo từng cửa hàng, từng ca làm việc',
      'Hỗ trợ màn hình hiển thị QR tại quầy & loa thông báo tức thì',
      'Tổng kết doanh thu cuối ca tự động, không cần đối chiếu thủ công',
    ],
    mockTitle: 'Chuỗi cửa hàng · Thông báo đa quầy',
    mockRows: [
      { label: 'Quầy Q1 · Bàn 04 (Loa phát)', value: '+185.000 ₫', status: 'Đã đọc loa' },
      { label: 'Quầy Q3 · Mang đi #19', value: '+92.000 ₫', status: 'Đã đọc loa' },
      { label: 'Quầy Thảo Điền · Bàn 11', value: '+430.000 ₫', status: 'Đã đọc loa' },
    ],
  },
  {
    id: 'enterprise',
    tag: 'DOANH NGHIỆP & KẾ TOÁN',
    title: 'Tập trung dòng tiền đa ngân hàng & xuất hóa đơn tự động',
    summary:
      'Kết nối đồng thời hàng chục tài khoản ngân hàng doanh nghiệp trên một bảng điều khiển duy nhất. Tự động phân loại công nợ theo mã định danh, xuất báo cáo chuẩn kế toán và nối thẳng phần mềm hóa đơn điện tử.',
    metrics: 'Quản trị tập trung 35+ ngân hàng',
    highlights: [
      'Gán mã định danh VA riêng cho từng đại lý / hợp đồng / sinh viên',
      'Kết nối xuất hóa đơn điện tử MISA, Viettel, FPT, VNPT',
      'Hỗ trợ triển khai White-label & SLA doanh nghiệp 99.99%',
    ],
    mockTitle: 'Hợp nhất dòng tiền · Tập đoàn',
    mockRows: [
      { label: 'VCB Doanh nghiệp · VA-DL09', value: '+48.500.000 ₫', status: 'Đã hạch toán' },
      { label: 'MB Bank · VA-HD2026', value: '+125.000.000 ₫', status: 'Đã xuất VAT' },
      { label: 'ACB · Chi nhánh Hà Nội', value: '+31.200.000 ₫', status: 'Đồng bộ ERP' },
    ],
  },
];

export interface PricingPlan {
  id: string;
  name: string;
  tagline: string;
  monthlyPrice: number;
  yearlyPrice: number;
  txQuota: string;
  bankLimit: string;
  featured?: boolean;
  badge?: string;
  features: string[];
  cta: string;
}

export const PRICING_PLANS: PricingPlan[] = [
  {
    id: 'starter',
    name: 'Khởi nghiệp',
    tagline: 'Dành cho cá nhân, hộ kinh doanh & developer thử nghiệm',
    monthlyPrice: 0,
    yearlyPrice: 0,
    txQuota: 'Miễn phí 100 giao dịch / tháng',
    bankLimit: 'Kết nối 02 tài khoản ngân hàng',
    features: [
      '0% phí phần trăm trên giá trị giao dịch',
      'Tạo mã VietQR động chuẩn NAPAS 247',
      'Webhook realtime & ký số HMAC-SHA256',
      'Thông báo tức thì qua Telegram & Email',
      'Môi trường Sandbox & SDK đầy đủ',
    ],
    cta: 'Bắt đầu miễn phí',
  },
  {
    id: 'growth',
    name: 'Tăng trưởng',
    tagline: 'Phổ biến nhất cho shop online, SaaS và chuỗi cửa hàng',
    monthlyPrice: 199000,
    yearlyPrice: 159000,
    txQuota: '2.500 giao dịch / tháng',
    bankLimit: 'Kết nối 10 tài khoản ngân hàng',
    featured: true,
    badge: 'Phổ biến nhất',
    features: [
      'Toàn bộ tính năng gói Khởi nghiệp',
      'Tài khoản định danh (VA) theo chi nhánh/quầy',
      'Kết nối Loa Ting-Ting, Zalo OA, Lark, Discord',
      'Plugin WooCommerce, Sapo, Haravan, WHMCS',
      'Phân quyền tối đa 15 nhân viên thu ngân',
      'Hỗ trợ kỹ thuật ưu tiên 24/7 qua Zalo/Ticket',
    ],
    cta: 'Dùng thử 14 ngày',
  },
  {
    id: 'scale',
    name: 'Doanh nghiệp',
    tagline: 'Hệ thống lưu lượng cao, xuất hóa đơn & đối soát ERP',
    monthlyPrice: 590000,
    yearlyPrice: 472000,
    txQuota: '15.000 giao dịch / tháng',
    bankLimit: 'Không giới hạn tài khoản ngân hàng',
    features: [
      'Toàn bộ tính năng gói Tăng trưởng',
      'Tự động xuất hóa đơn điện tử (MISA, Viettel, FPT)',
      'Định tuyến đa vùng & cam kết SLA 99.99%',
      'Chi hộ tự động & đối soát API hai chiều',
      'IP Whitelist, Audit Log & tùy chọn White-label',
      'Kỹ sư tích hợp riêng hỗ trợ go-live',
    ],
    cta: 'Liên hệ triển khai',
  },
];

export interface FaqItem {
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: 'KiPay có giữ tiền giao dịch của tôi giống ví điện tử không?',
    answer:
      'Hoàn toàn KHÔNG. KiPay không phải ví trung gian và không bao giờ cầm giữ tiền của bạn. Khi khách hàng quét mã VietQR, tiền chuyển trực tiếp 100% từ ngân hàng người mua vào thẳng tài khoản ngân hàng của bạn ngay lập tức. KiPay chỉ đóng vai trò đọc biến động số dư ở chế độ chỉ-đọc (read-only) để gửi Webhook xác nhận đơn.',
  },
  {
    question: 'Cá nhân hoặc hộ kinh doanh chưa có giấy phép công ty có dùng được không?',
    answer:
      'Có. KiPay hỗ trợ cả tài khoản ngân hàng cá nhân, hộ kinh doanh lẫn tài khoản doanh nghiệp. Bạn có thể đăng ký, liên kết ngân hàng và bắt đầu nhận thanh toán tự động ngay trong vòng 5 phút mà không cần thủ tục giấy tờ phức tạp.',
  },
  {
    question: 'Tốc độ xác nhận chuyển khoản và bắn Webhook mất bao lâu?',
    answer:
      'Với các ngân hàng kết nối Open API trực tiếp (Vietcombank, MB, ACB, BIDV, OCB, VPBank...), thời gian trung bình từ lúc khách chuyển thành công đến lúc server của bạn nhận được Webhook là từ 1,1 đến 2,5 giây. Nếu server đích đang bận, KiPay tự động retry thông minh theo cấp số nhân.',
  },
  {
    question: 'Liên kết tài khoản ngân hàng với KiPay có an toàn không?',
    answer:
      'KiPay áp dụng cơ chế kết nối Open Banking chính thống theo quyền chỉ đọc biến động số dư (không có quyền chuyển tiền hay thay đổi thông tin tài khoản). Mọi dữ liệu truyền tải đều mã hóa TLS 1.3 + AES-256 và mỗi Webhook đều kèm chữ ký số HMAC-SHA256 để hệ thống của bạn xác thực nguồn gốc tuyệt đối.',
  },
  {
    question: 'Trang web hiện tại đã có tích hợp thanh toán thật chưa?',
    answer:
      'Phiên bản hiện tại là trang giới thiệu chính thức và khu vực trải nghiệm mô phỏng (Interactive Showcase) của KiPay để bạn kiểm tra luồng VietQR, tốc độ Webhook, tài liệu API và ước tính chi phí trước khi đăng ký sử dụng hệ thống.',
  },
  {
    question: 'Tôi không biết lập trình có tích hợp KiPay vào website được không?',
    answer:
      'Hoàn toàn được. KiPay cung cấp sẵn plugin cài đặt chỉ bằng vài cú click cho WooCommerce, Haravan, Sapo, Shopify, WHMCS cũng như kết nối no-code với Google Sheets, Telegram, Zalo và n8n mà không cần viết dòng code nào.',
  },
];
