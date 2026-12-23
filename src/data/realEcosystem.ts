import realBanksRaw from './realBanks.json';

export interface RealBank {
  code: string;
  shortName: string;
  name: string;
  bin: string;
  swiftCode: string | null;
  transferSupported: boolean;
  lookupSupported: boolean;
  logoPath: string;
  sourceUrl: string;
}

export const REAL_BANKS_META = {
  fetchedAt: realBanksRaw.fetchedAt,
  source: realBanksRaw.source,
  totalInRegistry: realBanksRaw.totalInRegistry,
};

export const REAL_BANKS: RealBank[] = realBanksRaw.banks;

export const FEATURED_BANK_CODES = [
  'VCB', 'MB', 'ACB', 'BIDV', 'ICB', 'TCB', 'VPB', 'TPB', 'STB', 'OCB',
  'MSB', 'VIB', 'HDB', 'SHB', 'KLB', 'SHBVN', 'LPB', 'EIB', 'SEAB', 'ABB',
  'VBA', 'NAB', 'PVCB', 'CAKE', 'TIMO',
];

export const FEATURED_BANKS: RealBank[] = FEATURED_BANK_CODES.map((code) =>
  REAL_BANKS.find((b) => b.code === code),
).filter((b): b is RealBank => Boolean(b));

export type PlatformGroup = 'all' | 'commerce' | 'notify' | 'dev' | 'infra';

export interface RealPlatformLogo {
  name: string;
  logo: string;
  url: string;
  group: Exclude<PlatformGroup, 'all'>;
  note: string;
}

export const REAL_PLATFORMS: RealPlatformLogo[] = [
  { name: 'WooCommerce', logo: '/logos/integrations/woocommerce.svg', url: 'https://woocommerce.com', group: 'commerce', note: 'Thương mại điện tử trên WordPress' },
  { name: 'Shopify', logo: '/logos/integrations/shopify.svg', url: 'https://shopify.com', group: 'commerce', note: 'Nền tảng cửa hàng trực tuyến' },
  { name: 'WordPress', logo: '/logos/integrations/wordpress.svg', url: 'https://wordpress.org', group: 'commerce', note: 'Hệ quản trị nội dung & bán hàng' },
  { name: 'Telegram', logo: '/logos/integrations/telegram.svg', url: 'https://core.telegram.org/bots', group: 'notify', note: 'Bot nhận thông báo biến động' },
  { name: 'Discord', logo: '/logos/integrations/discord.svg', url: 'https://discord.com/developers', group: 'notify', note: 'Webhook vào kênh vận hành' },
  { name: 'Google Sheets', logo: '/logos/integrations/googlesheets.svg', url: 'https://sheets.google.com', group: 'notify', note: 'Ghi nhận sổ giao dịch tự động' },
  { name: 'n8n', logo: '/logos/integrations/n8n.svg', url: 'https://n8n.io', group: 'notify', note: 'Tự động hóa luồng công việc mã nguồn mở' },
  { name: 'Node.js', logo: '/logos/integrations/nodedotjs.svg', url: 'https://nodejs.org', group: 'dev', note: 'Runtime JavaScript / TypeScript phía máy chủ' },
  { name: 'PHP', logo: '/logos/integrations/php.svg', url: 'https://www.php.net', group: 'dev', note: 'Ngôn ngữ web phổ biến tại Việt Nam' },
  { name: 'Laravel', logo: '/logos/integrations/laravel.svg', url: 'https://laravel.com', group: 'dev', note: 'Framework PHP cho ứng dụng doanh nghiệp' },
  { name: 'Python', logo: '/logos/integrations/python.svg', url: 'https://www.python.org', group: 'dev', note: 'Backend API & xử lý dữ liệu' },
  { name: 'FastAPI', logo: '/logos/integrations/fastapi.svg', url: 'https://fastapi.tiangolo.com', group: 'dev', note: 'API hiệu năng cao viết bằng Python' },
  { name: 'Go', logo: '/logos/integrations/go.svg', url: 'https://go.dev', group: 'dev', note: 'Dịch vụ xử lý đồng thời độ trễ thấp' },
  { name: 'Next.js', logo: '/logos/integrations/nextdotjs.svg', url: 'https://nextjs.org', group: 'dev', note: 'Ứng dụng web React full-stack' },
  { name: 'React', logo: '/logos/integrations/react.svg', url: 'https://react.dev', group: 'dev', note: 'Thư viện giao diện người dùng' },
  { name: 'PostgreSQL', logo: '/logos/integrations/postgresql.svg', url: 'https://www.postgresql.org', group: 'infra', note: 'Cơ sở dữ liệu quan hệ giao dịch ACID' },
  { name: 'Nginx', logo: '/logos/integrations/nginx.svg', url: 'https://nginx.org', group: 'infra', note: 'Reverse proxy & máy chủ web aaPanel' },
  { name: 'Docker', logo: '/logos/integrations/docker.svg', url: 'https://www.docker.com', group: 'infra', note: 'Đóng gói và triển khai container' },
  { name: 'GitHub', logo: '/logos/integrations/github.svg', url: 'https://github.com/kiyogo/kipay', group: 'infra', note: 'Kho mã nguồn công khai kiyogo/kipay' },
];
