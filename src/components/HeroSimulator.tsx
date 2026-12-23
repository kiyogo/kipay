import { useEffect, useState } from 'react';
import {
  ArrowRight,
  BellRing,
  Check,
  CheckCircle2,
  Copy,
  Play,
  RotateCcw,
  ShieldCheck,
  Sparkles,
  Terminal,
  Zap,
} from 'lucide-react';
import { SAMPLE_ORDERS, type SampleOrder } from '../data/kipayData';

interface HeroSimulatorProps {
  onOpenModal: (context?: string) => void;
}

type SimStage = 'waiting' | 'bank_received' | 'webhook_sent' | 'completed';

const formatVnd = (amount: number) =>
  new Intl.NumberFormat('vi-VN').format(amount) + '\u00A0₫';

/** Crisp stylized QR SVG with authentic finder patterns for showcase */
function StylizedQrCode({ seed, paid }: { seed: string; paid: boolean }) {
  // Deterministic pattern bits from seed so each sample order shows a distinct QR
  const cells: { x: number; y: number }[] = [];
  let hash = 2166136261;
  for (let i = 0; i < seed.length; i++) {
    hash ^= seed.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  for (let row = 0; row < 21; row++) {
    for (let col = 0; col < 21; col++) {
      const inTopLeft = row < 7 && col < 7;
      const inTopRight = row < 7 && col >= 14;
      const inBottomLeft = row >= 14 && col < 7;
      const inCenterLogo = row >= 8 && row <= 12 && col >= 8 && col <= 12;
      if (inTopLeft || inTopRight || inBottomLeft || inCenterLogo) continue;
      const bit = ((hash >>> ((row * 7 + col * 13) % 24)) ^ (row * 31 + col * 17)) & 3;
      if (bit === 0 || bit === 2) {
        cells.push({ x: col, y: row });
      }
    }
  }

  return (
    <div className="relative mx-auto aspect-square w-44 sm:w-48 rounded-2xl border border-[#E6E2D8] bg-white p-3 shadow-xs">
      <svg viewBox="0 0 21 21" className="h-full w-full" aria-label="Mã VietQR minh họa">
        {/* Three QR finder squares */}
        {[
          { x: 0, y: 0 },
          { x: 14, y: 0 },
          { x: 0, y: 14 },
        ].map((pos, idx) => (
          <g key={idx} transform={`translate(${pos.x}, ${pos.y})`}>
            <rect width="7" height="7" rx="1.2" fill="#0C0F14" />
            <rect x="1" y="1" width="5" height="5" rx="0.7" fill="#FFFFFF" />
            <rect x="2" y="2" width="3" height="3" rx="0.4" fill={idx === 1 ? '#FF542E' : '#0C0F14'} />
          </g>
        ))}

        {/* Data modules */}
        {cells.map((c, idx) => (
          <rect
            key={idx}
            x={c.x + 0.12}
            y={c.y + 0.12}
            width="0.76"
            height="0.76"
            rx="0.2"
            fill={paid ? '#0EA66C' : '#0C0F14'}
            className="transition-colors duration-500"
          />
        ))}
      </svg>

      {/* Center KiPay stamp */}
      <div
        className={`absolute top-1/2 left-1/2 flex h-9 w-9 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-lg border-2 border-white shadow-sm transition-colors duration-500 ${
          paid ? 'bg-[#0EA66C] text-white' : 'bg-[#0C0F14] text-white'
        }`}
      >
        {paid ? (
          <Check className="h-5 w-5 stroke-[3]" />
        ) : (
          <span className="font-mono text-xs font-extrabold tracking-tighter">
            K<span className="text-[#FF542E]">P</span>
          </span>
        )}
      </div>

      {/* Live scanning laser beam when waiting */}
      {!paid && (
        <div className="pointer-events-none absolute inset-3 overflow-hidden rounded-xl">
          <div className="animate-scan-beam h-0.5 w-full bg-gradient-to-r from-transparent via-[#FF542E] to-transparent shadow-[0_0_10px_#FF542E]" />
        </div>
      )}
    </div>
  );
}

export function HeroSimulator({ onOpenModal }: HeroSimulatorProps) {
  const [selectedOrder, setSelectedOrder] = useState<SampleOrder>(SAMPLE_ORDERS[0]);
  const [stage, setStage] = useState<SimStage>('waiting');
  const [copiedCode, setCopiedCode] = useState(false);

  useEffect(() => {
    if (stage === 'waiting' || stage === 'completed') return;
    const t1 =
      stage === 'bank_received'
        ? window.setTimeout(() => setStage('webhook_sent'), 650)
        : window.setTimeout(() => setStage('completed'), 650);
    return () => window.clearTimeout(t1);
  }, [stage]);

  const handleSelectOrder = (order: SampleOrder) => {
    setSelectedOrder(order);
    setStage('waiting');
  };

  const handleSimulate = () => {
    setStage('bank_received');
  };

  const handleCopyDesc = () => {
    navigator.clipboard?.writeText(selectedOrder.description).catch(() => {});
    setCopiedCode(true);
    window.setTimeout(() => setCopiedCode(false), 1800);
  };

  const isRunning = stage === 'bank_received' || stage === 'webhook_sent';
  const isCompleted = stage === 'completed';

  return (
    <section
      id="demo-truc-tiep"
      className="relative overflow-hidden border-b border-[#E6E2D8] bg-[#FAF9F6] bg-arch-grid"
    >
      {/* Subtle warm radial ambient highlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 right-0 h-[520px] w-[520px] rounded-full bg-[radial-gradient(circle,rgba(255,84,46,0.14)_0%,rgba(255,84,46,0)_70%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-1/4 h-[360px] w-[360px] rounded-full bg-[radial-gradient(circle,rgba(14,166,108,0.08)_0%,rgba(14,166,108,0)_70%)]"
      />

      <div className="relative mx-auto max-w-7xl px-4 pt-12 pb-16 sm:px-6 lg:px-8 lg:pt-18 lg:pb-24">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Editorial Column (Stripe + Mollie + SePay clarity) */}
          <div className="min-w-0 lg:col-span-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#E6E2D8] bg-white px-3.5 py-1.5 shadow-2xs">
              <span className="h-2 w-2 rounded-full bg-[#FF542E]" />
              <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#3F4756]">
                OPEN BANKING &amp; VIETQR AUTOMATION
              </span>
            </div>

            <h1 className="mt-6 text-4xl font-extrabold tracking-tight text-[#0C0F14] sm:text-5xl lg:text-[56px] lg:leading-[1.08]">
              Cổng thanh toán VietQR.{' '}
              <span className="text-[#616A78]">
                Tiền về thẳng ngân hàng trong{' '}
                <span className="relative inline-block text-[#0C0F14]">
                  3 giây.
                  <span className="absolute right-0 bottom-1 left-0 -z-10 h-3 rounded-sm bg-[#FF542E]/25" />
                </span>
              </span>
            </h1>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-[#4C5564] sm:text-lg">
              KiPay tự động hóa xác nhận chuyển khoản, bắn Webhook realtime, phát loa ting-ting
              và xuất hóa đơn điện tử cho website, SaaS &amp; cửa hàng —{' '}
              <strong className="font-semibold text-[#0C0F14]">
                không qua ví trung gian, 0% phí chiết khấu giao dịch
              </strong>
              .
            </p>

            {/* Primary CTAs */}
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={() => onOpenModal('Bắt đầu miễn phí từ Hero')}
                className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#0C0F14] px-7 py-3.5 text-sm font-semibold text-white shadow-md transition-all hover:-translate-y-0.5 hover:bg-[#FF542E]"
              >
                Bắt đầu miễn phí
                <ArrowRight className="h-4 w-4" />
              </button>

              <a
                href="#developer"
                className="inline-flex items-center gap-2 rounded-full border border-[#D8D3C7] bg-white px-6 py-3.5 text-sm font-semibold text-[#0C0F14] transition-all hover:border-[#0C0F14] hover:bg-[#F2EFE9]/50"
              >
                <Terminal className="h-4 w-4 text-[#FF542E]" />
                Xem tài liệu API
              </a>
            </div>

            {/* Trust badges */}
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2.5 border-t border-[#E6E2D8] pt-6">
              <div className="flex items-center gap-2 whitespace-nowrap text-[13px] font-medium text-[#3F4756]">
                <ShieldCheck className="h-4 w-4 shrink-0 text-[#0EA66C]" />
                <span>Không giữ tiền trung gian</span>
              </div>
              <div className="flex items-center gap-2 whitespace-nowrap text-[13px] font-medium text-[#3F4756]">
                <Zap className="h-4 w-4 shrink-0 text-[#FF542E]" />
                <span>Tích hợp chỉ 5 phút</span>
              </div>
              <div className="flex items-center gap-2 whitespace-nowrap text-[13px] font-medium text-[#3F4756]">
                <Sparkles className="h-4 w-4 shrink-0 text-[#0C0F14]" />
                <span>Cá nhân &amp; Doanh nghiệp</span>
              </div>
            </div>
          </div>

          {/* Right Interactive Showcase Column */}
          <div className="min-w-0 lg:col-span-6">
            <div className="relative rounded-3xl border border-[#DFDBD0] bg-white p-4 shadow-[0_24px_60px_-24px_rgba(12,15,20,0.18)] sm:p-6">
              {/* Top Bar of Simulator */}
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#EFECE4] pb-4">
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#FF542E]" />
                  <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[#0C0F14]">
                    MÔ PHỎNG THANH TOÁN TRỰC TIẾP
                  </span>
                </div>

                {/* Scenario Switcher */}
                <div className="inline-flex rounded-full border border-[#E6E2D8] bg-[#FAF9F6] p-0.5">
                  {SAMPLE_ORDERS.map((order) => {
                    const active = order.id === selectedOrder.id;
                    return (
                      <button
                        key={order.id}
                        type="button"
                        onClick={() => handleSelectOrder(order)}
                        className={`cursor-pointer rounded-full px-3 py-1 text-xs font-semibold transition-all ${
                          active
                            ? 'bg-[#0C0F14] text-white shadow-2xs'
                            : 'text-[#5C6472] hover:text-[#0C0F14]'
                        }`}
                      >
                        {order.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Inner Two-Panel Layout: QR Card + Live Event Pipeline */}
              <div className="mt-5 grid gap-5 sm:grid-cols-12">
                {/* QR Checkout Panel */}
                <div className="flex flex-col justify-between rounded-2xl border border-[#EFECE4] bg-[#FAF9F6] p-4 sm:col-span-6">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-semibold text-[#0C0F14]">{selectedOrder.merchant}</span>
                    <span className="rounded-md bg-white px-2 py-0.5 font-mono text-[11px] font-semibold text-[#525B69] ring-1 ring-[#E6E2D8]">
                      #{selectedOrder.orderCode}
                    </span>
                  </div>

                  <div className="my-4">
                    <StylizedQrCode seed={selectedOrder.orderCode} paid={isCompleted} />
                  </div>

                  <div className="space-y-2 text-xs">
                    <div className="flex items-baseline justify-between gap-2">
                      <span className="whitespace-nowrap text-[#667080]">Số tiền thanh toán</span>
                      <span className="whitespace-nowrap font-mono text-base font-bold tabular-nums text-[#0C0F14]">
                        {formatVnd(selectedOrder.amount)}
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-[#667080]">Ngân hàng</span>
                      <span className="font-semibold text-[#0C0F14]">
                        {selectedOrder.bank} · NAPAS 247
                      </span>
                    </div>
                    <div className="flex items-center justify-between rounded-xl border border-[#E6E2D8] bg-white px-2.5 py-1.5">
                      <span className="truncate font-mono text-[11px] font-medium text-[#2E3542]">
                        {selectedOrder.description}
                      </span>
                      <button
                        type="button"
                        onClick={handleCopyDesc}
                        className="ml-2 inline-flex shrink-0 cursor-pointer items-center gap-1 text-[11px] font-semibold text-[#FF542E] hover:underline"
                        title="Sao chép nội dung chuyển khoản"
                      >
                        {copiedCode ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                      </button>
                    </div>
                  </div>
                </div>

                {/* Live Automation Trace Panel (Obsidian Polar-inspired card) */}
                <div className="flex flex-col justify-between rounded-2xl bg-[#0C0F14] p-4 text-[#FAF9F6] sm:col-span-6">
                  <div>
                    <div className="flex items-center justify-between gap-2 border-b border-white/10 pb-3">
                      <span className="whitespace-nowrap font-mono text-[10.5px] font-semibold uppercase tracking-wider text-[#9BA3B2]">
                        LUỒNG REALTIME
                      </span>
                      <span
                        className={`inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 py-0.5 font-mono text-[10px] font-semibold ${
                          isCompleted
                            ? 'bg-[#0EA66C]/20 text-[#34D399]'
                            : isRunning
                              ? 'bg-[#FF542E]/20 text-[#FF8566]'
                              : 'bg-white/10 text-[#C6CCD6]'
                        }`}
                      >
                        <span
                          className={`h-1.5 w-1.5 shrink-0 rounded-full ${
                            isCompleted
                              ? 'bg-[#34D399]'
                              : isRunning
                                ? 'bg-[#FF542E] animate-ping'
                                : 'bg-[#9BA3B2]'
                          }`}
                        />
                        {isCompleted
                          ? 'PAID · 1.4s'
                          : isRunning
                            ? 'PROCESSING'
                            : 'WAITING QR'}
                      </span>
                    </div>

                    {/* 3 Pipeline Checkpoints */}
                    <ol className="mt-4 space-y-3 text-xs">
                      <li className="flex items-start gap-2.5">
                        <span
                          className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full font-mono text-[10px] font-bold transition-colors ${
                            stage !== 'waiting'
                              ? 'bg-[#0EA66C] text-white'
                              : 'bg-white/10 text-[#9BA3B2]'
                          }`}
                        >
                          {stage !== 'waiting' ? <Check className="h-3 w-3" /> : '1'}
                        </span>
                        <div className="min-w-0">
                          <p className="font-semibold text-white">Biến động số dư {selectedOrder.bankShort}</p>
                          <p className="mt-0.5 truncate font-mono text-[11px] text-[#8E97A7]">
                            {stage === 'waiting'
                              ? 'Đang chờ khách quét VietQR...'
                              : `+${formatVnd(selectedOrder.amount)} · khớp ${selectedOrder.orderCode}`}
                          </p>
                        </div>
                      </li>

                      <li className="flex items-start gap-2.5">
                        <span
                          className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full font-mono text-[10px] font-bold transition-colors ${
                            stage === 'webhook_sent' || stage === 'completed'
                              ? 'bg-[#0EA66C] text-white'
                              : 'bg-white/10 text-[#9BA3B2]'
                          }`}
                        >
                          {stage === 'webhook_sent' || stage === 'completed' ? (
                            <Check className="h-3 w-3" />
                          ) : (
                            '2'
                          )}
                        </span>
                        <div className="min-w-0">
                          <p className="font-semibold text-white">Bắn Webhook ký số HMAC</p>
                          <p className="mt-0.5 truncate font-mono text-[10.5px] text-[#8E97A7]">
                            {stage === 'webhook_sent' || stage === 'completed'
                              ? '200 OK · 142ms · verified'
                              : selectedOrder.webhookEndpoint.replace('POST https://', '')}
                          </p>
                        </div>
                      </li>

                      <li className="flex items-start gap-2.5">
                        <span
                          className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full font-mono text-[10px] font-bold transition-colors ${
                            isCompleted
                              ? 'bg-[#0EA66C] text-white'
                              : 'bg-white/10 text-[#9BA3B2]'
                          }`}
                        >
                          {isCompleted ? <Check className="h-3 w-3" /> : '3'}
                        </span>
                        <div className="min-w-0">
                          <p className="font-semibold text-white">Thông báo đa kênh &amp; Duyệt đơn</p>
                          <p className="mt-0.5 truncate font-mono text-[10.5px] text-[#8E97A7]">
                            {isCompleted ? selectedOrder.channel : 'Telegram · Zalo · Loa Quầy'}
                          </p>
                        </div>
                      </li>
                    </ol>

                    {/* Live Alert Preview Card */}
                    <div
                      className={`mt-4 rounded-xl border p-3 transition-all duration-300 ${
                        isCompleted
                          ? 'border-[#0EA66C]/40 bg-[#0EA66C]/12'
                          : 'border-white/10 bg-white/[0.04]'
                      }`}
                    >
                      <div className="flex items-center gap-2 text-[11px] font-semibold">
                        {isCompleted ? (
                          <CheckCircle2 className="h-4 w-4 text-[#34D399]" />
                        ) : (
                          <BellRing className="h-4 w-4 text-[#FF542E]" />
                        )}
                        <span className={isCompleted ? 'text-[#34D399]' : 'text-[#D3D8E0]'}>
                          {isCompleted
                            ? `Đã nhận +${formatVnd(selectedOrder.amount)}`
                            : 'Bấm nút bên dưới để chạy thử'}
                        </span>
                      </div>
                      <p className="mt-1 font-mono text-[10px] text-[#9BA3B2]">
                        {isCompleted
                          ? `Đơn #${selectedOrder.orderCode} đã tự động kích hoạt không cần thao tác tay.`
                          : 'Trải nghiệm luồng tự động hóa 100% chỉ với 1 cú click.'}
                      </p>
                    </div>
                  </div>

                  {/* Interactive Trigger CTA */}
                  <button
                    type="button"
                    disabled={isRunning}
                    onClick={isCompleted ? () => setStage('waiting') : handleSimulate}
                    className={`mt-4 inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl px-4 py-3 text-xs font-bold transition-all disabled:cursor-wait disabled:opacity-70 ${
                      isCompleted
                        ? 'border border-white/15 bg-white/10 text-white hover:bg-white/15'
                        : 'bg-[#FF542E] text-white shadow-[0_8px_24px_-6px_rgba(255,84,46,0.65)] hover:bg-[#E03E1A]'
                    }`}
                  >
                    {isCompleted ? (
                      <>
                        <RotateCcw className="h-3.5 w-3.5" />
                        Chạy lại mô phỏng
                      </>
                    ) : isRunning ? (
                      <>
                        <Zap className="h-3.5 w-3.5 animate-pulse" />
                        Đang đồng bộ ngân hàng...
                      </>
                    ) : (
                      <>
                        <Play className="h-3.5 w-3.5 fill-current" />
                        Mô phỏng khách chuyển khoản
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
