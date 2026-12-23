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

export interface RealPlatformLogo {
  name: string;
  logo: string;
  url: string;
}

export const REAL_PLATFORMS: RealPlatformLogo[] = [
  { name: 'WooCommerce', logo: '/logos/integrations/woocommerce.svg', url: 'https://woocommerce.com' },
  { name: 'Shopify', logo: '/logos/integrations/shopify.svg', url: 'https://shopify.com' },
  { name: 'WordPress', logo: '/logos/integrations/wordpress.svg', url: 'https://wordpress.org' },
  { name: 'Telegram', logo: '/logos/integrations/telegram.svg', url: 'https://core.telegram.org/bots' },
  { name: 'Discord', logo: '/logos/integrations/discord.svg', url: 'https://discord.com/developers' },
  { name: 'Google Sheets', logo: '/logos/integrations/googlesheets.svg', url: 'https://sheets.google.com' },
  { name: 'n8n', logo: '/logos/integrations/n8n.svg', url: 'https://n8n.io' },
  { name: 'Node.js', logo: '/logos/integrations/nodedotjs.svg', url: 'https://nodejs.org' },
  { name: 'PHP', logo: '/logos/integrations/php.svg', url: 'https://www.php.net' },
  { name: 'Python', logo: '/logos/integrations/python.svg', url: 'https://www.python.org' },
  { name: 'GitHub', logo: '/logos/integrations/github.svg', url: 'https://github.com/kiyogo/kipay' },
];
