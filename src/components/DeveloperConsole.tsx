import { useState } from 'react';
import { Bot, Check, Code2, Copy, Plug, Terminal } from 'lucide-react';
import { CODE_TABS, INTEGRATIONS, type CodeTabKey } from '../data/kipayData';

export function DeveloperConsole() {
  const [activeTab, setActiveTab] = useState<CodeTabKey>('nodejs');
  const [copiedCode, setCopiedCode] = useState(false);
  const [copiedCli, setCopiedCli] = useState(false);

  const currentTab = CODE_TABS.find((t) => t.key === activeTab) ?? CODE_TABS[0];
  const cliCommand = 'npx @kipay/cli listen --port 3000';

  const copySnippet = () => {
    navigator.clipboard?.writeText(currentTab.code).catch(() => {});
    setCopiedCode(true);
    window.setTimeout(() => setCopiedCode(false), 1800);
  };

  const copyCli = () => {
    navigator.clipboard?.writeText(cliCommand).catch(() => {});
    setCopiedCli(true);
    window.setTimeout(() => setCopiedCli(false), 1800);
  };

  return (
    <section
      id="developer"
      className="relative overflow-hidden border-b border-white/10 bg-[#0C0F14] bg-arch-grid-dark py-20 text-[#FAF9F6] lg:py-28"
    >
      {/* Subtle warm flame & jade radial glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/3 h-[420px] w-[420px] rounded-full bg-[radial-gradient(circle,rgba(255,84,46,0.16)_0%,rgba(255,84,46,0)_70%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 bottom-0 h-[360px] w-[360px] rounded-full bg-[radial-gradient(circle,rgba(14,166,108,0.12)_0%,rgba(14,166,108,0)_70%)]"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-start gap-12 lg:grid-cols-12">
          {/* Left Developer Pitch + AI/MCP Card */}
          <div className="min-w-0 lg:col-span-5">
            <div className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-widest text-[#FF542E]">
              <Code2 className="h-3.5 w-3.5" />
              DEVELOPER-FIRST INFRASTRUCTURE
            </div>

            <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:leading-[1.12]">
              Viết cho lập trình viên.{' '}
              <span className="text-[#8E97A7]">Tích hợp gọn sạch trong vài dòng code.</span>
            </h2>

            <p className="mt-4 text-sm leading-relaxed text-[#A3ACB9] sm:text-base">
              REST API chuẩn hóa, SDK TypeScript/PHP/Python chính thức, Webhook đính chữ ký số và
              nhật ký request trực quan giúp đội kỹ thuật kiểm thử mọi kịch bản lỗi ngay trên
              localhost.
            </p>

            {/* Technical Throughput Metrics */}
            <div className="mt-8 grid grid-cols-3 gap-3 border-y border-white/10 py-5">
              <div>
                <div className="font-mono text-xl font-bold text-white sm:text-2xl">140ms</div>
                <div className="mt-1 text-[11px] text-[#8E97A7]">Độ trễ API p95</div>
              </div>
              <div>
                <div className="font-mono text-xl font-bold text-[#34D399] sm:text-2xl">HMAC</div>
                <div className="mt-1 text-[11px] text-[#8E97A7]">Ký số SHA-256</div>
              </div>
              <div>
                <div className="font-mono text-xl font-bold text-white sm:text-2xl">Sandbox</div>
                <div className="mt-1 text-[11px] text-[#8E97A7]">Test miễn phí</div>
              </div>
            </div>

            {/* Polar + SePay + Mollie 2026 Trend: AI Agent MCP & Local CLI */}
            <div className="mt-7 rounded-2xl border border-white/12 bg-white/[0.04] p-5">
              <div className="flex items-center justify-between gap-2">
                <div className="inline-flex items-center gap-2 text-xs font-bold text-white">
                  <Bot className="h-4 w-4 text-[#FF542E]" />
                  Sẵn sàng cho AI Agent (MCP &amp; Local CLI)
                </div>
                <span className="rounded-full bg-[#FF542E]/15 px-2 py-0.5 font-mono text-[10px] font-semibold text-[#FF8566]">
                  MCP v1
                </span>
              </div>
              <p className="mt-2 text-xs leading-relaxed text-[#9BA3B2]">
                Cho phép Claude, Cursor hoặc ChatGPT truy vấn đối soát và sinh code tích hợp KiPay tự
                động, hoặc forward Webhook thật về máy local bằng 1 lệnh duy nhất:
              </p>

              <div className="mt-3.5 flex min-w-0 items-center justify-between gap-2 rounded-xl border border-white/10 bg-[#07090C] px-3.5 py-2.5 font-mono text-[11.5px] text-[#E5E9F0]">
                <div className="no-scrollbar flex min-w-0 flex-1 items-center gap-2 overflow-x-auto">
                  <Terminal className="h-3.5 w-3.5 shrink-0 text-[#0EA66C]" />
                  <code className="whitespace-nowrap">{cliCommand}</code>
                </div>
                <button
                  type="button"
                  onClick={copyCli}
                  className="shrink-0 cursor-pointer rounded-md bg-white/10 px-2.5 py-1 text-[10px] font-semibold text-white hover:bg-white/20"
                >
                  {copiedCli ? 'Đã chép' : 'Copy'}
                </button>
              </div>
            </div>
          </div>

          {/* Right Multi-Language Code Editor */}
          <div className="min-w-0 lg:col-span-7">
            <div className="overflow-hidden rounded-3xl border border-white/12 bg-[#121720] shadow-2xl">
              {/* Editor Top Tabs */}
              <div className="flex items-center justify-between gap-2 border-b border-white/10 bg-[#0A0D12] px-4 py-3">
                <div className="no-scrollbar flex min-w-0 flex-1 items-center gap-1 overflow-x-auto">
                  {CODE_TABS.map((tab) => {
                    const active = tab.key === activeTab;
                    return (
                      <button
                        key={tab.key}
                        type="button"
                        onClick={() => setActiveTab(tab.key)}
                        className={`shrink-0 cursor-pointer whitespace-nowrap rounded-lg px-2.5 py-1.5 font-mono text-xs font-semibold transition-all ${
                          active
                            ? 'bg-[#FF542E] text-white'
                            : 'text-[#8E97A7] hover:bg-white/5 hover:text-white'
                        }`}
                      >
                        {tab.label}
                      </button>
                    );
                  })}
                </div>

                <button
                  type="button"
                  onClick={copySnippet}
                  className="inline-flex shrink-0 cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-lg border border-white/12 bg-white/5 px-3 py-1.5 font-mono text-xs font-medium text-[#D3D8E0] transition-colors hover:bg-white/10 hover:text-white"
                >
                  {copiedCode ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#34D399]" />
                      Đã sao chép
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      Sao chép
                    </>
                  )}
                </button>
              </div>

              {/* File name bar */}
              <div className="flex items-center justify-between border-b border-white/5 bg-[#0E121A] px-5 py-2 font-mono text-[11px] text-[#7D8696]">
                <span>{currentTab.filename}</span>
                <span className="text-[#34D399]">● UTF-8 · API v1</span>
              </div>

              {/* Code Content with Line Numbers */}
              <div className="overflow-x-auto p-5">
                <pre className="font-mono text-[12.5px] leading-6 text-[#E6EDF5]">
                  {currentTab.code.split('\n').map((line, i) => (
                    <div key={i} className="table-row">
                      <span className="table-cell pr-5 text-right select-none text-[#4A5362]">
                        {i + 1}
                      </span>
                      <span className="table-cell whitespace-pre">{line}</span>
                    </div>
                  ))}
                </pre>
              </div>
            </div>
          </div>
        </div>

        {/* Ecosystem & No-Code Plugins Matrix */}
        <div className="mt-18 border-t border-white/10 pt-14">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <div className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-widest text-[#34D399]">
                <Plug className="h-3.5 w-3.5" />
                KHÔNG CẦN VIẾT CODE?
              </div>
              <h3 className="mt-2 text-2xl font-extrabold text-white sm:text-3xl">
                Cài đặt sẵn trên nền tảng bán hàng &amp; công cụ bạn đang dùng
              </h3>
            </div>
            <span className="font-mono text-xs text-[#8E97A7]">
              Hỗ trợ 1-Click Plugin &amp; No-Code Webhook
            </span>
          </div>

          <div className="mt-8 grid gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
            {INTEGRATIONS.map((item) => (
              <div
                key={item.name}
                className="group rounded-2xl border border-white/10 bg-white/[0.03] p-5 transition-all hover:border-[#FF542E]/50 hover:bg-white/[0.06]"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[10px] uppercase tracking-wider text-[#8E97A7]">
                    {item.category}
                  </span>
                  <span className="rounded-full bg-white/10 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-[#FAF9F6]">
                    {item.badge}
                  </span>
                </div>
                <h4 className="mt-3 text-base font-bold text-white group-hover:text-[#FF8566] transition-colors">
                  {item.name}
                </h4>
                <p className="mt-1.5 text-xs leading-relaxed text-[#9BA3B2]">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
