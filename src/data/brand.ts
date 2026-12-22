import moonshadowLogo from '../assets/images/moonshadow_logo.jpg';

export interface BrandPalette {
  primary: string;
  primaryHover: string;
  primarySoft: string;
  accentBlush: string;
  secondary: string;
  background: string;
  surface: string;
  surfaceAlt: string;
  text: string;
  muted: string;
  border: string;
  dark: string;
  darkElevated: string;
}

export interface BrandConfig {
  id: string;
  persianName: string;
  latinName: string;
  domainTitle: string;
  slogan: string;
  shippingScope: string;
  description: string;
  previewNotice: string;
  logoUrl: string;
  palette: BrandPalette;
  searchKeywords: string[];
}

export const BRAND: BrandConfig = {
  id: 'moonshadow',
  persianName: 'سایه ماه',
  latinName: 'Moon Shadow Shop',
  domainTitle: 'فروشگاه کراپ‌تاپ و پوشاک زنانه',
  slogan: 'ظرافت مهتاب، استایل پینترستی تو',
  shippingScope: 'ارسال به سراسر ایران',
  description:
    'پیش‌نمایش فروشگاه اینترنتی سایه ماه (Moon Shadow Shop)؛ مرجع تخصصی کراپ‌تاپ‌های پینترستی، پوشاک زنانه و دخترانه با طراحی ظریف، مدرن و مینیمال و امکان ارسال به سراسر ایران.',
  previewNotice:
    'پیش‌نمایش طراحی؛ محصولات، قیمت‌ها، تخفیف‌ها و موجودی نمایشی و نمونه هستند.',
  logoUrl: moonshadowLogo,
  palette: {
    primary: '#a45b72',
    primaryHover: '#8b495e',
    primarySoft: 'rgba(239, 217, 224, 0.55)',
    accentBlush: '#f2dce3',
    secondary: '#4e6362',
    background: '#faf8f9',
    surface: '#ffffff',
    surfaceAlt: '#f5eff1',
    text: '#181619',
    muted: '#696165',
    border: '#eae1e4',
    dark: '#171618',
    darkElevated: '#242126',
  },
  searchKeywords: [
    'کراپ پینترستی',
    'کراپ پاپیونی',
    'کرست ساتن',
    'کاردیگان بافت',
    'آف‌شولدر',
    'اکسسوری ماه',
  ],
};

export function getBrandStorageKey(key: string): string {
  return `${BRAND.id}_${key}`;
}

export function applyBrandCssVariables(palette: BrandPalette = BRAND.palette): void {
  if (typeof document === 'undefined') return;
  const root = document.documentElement;
  root.style.setProperty('--brand-primary', palette.primary);
  root.style.setProperty('--brand-primary-hover', palette.primaryHover);
  root.style.setProperty('--brand-primary-soft', palette.primarySoft);
  root.style.setProperty('--brand-accent-blush', palette.accentBlush);
  root.style.setProperty('--brand-secondary', palette.secondary);
  root.style.setProperty('--brand-background', palette.background);
  root.style.setProperty('--brand-surface', palette.surface);
  root.style.setProperty('--brand-surface-alt', palette.surfaceAlt);
  root.style.setProperty('--brand-text', palette.text);
  root.style.setProperty('--brand-muted', palette.muted);
  root.style.setProperty('--brand-border', palette.border);
  root.style.setProperty('--brand-dark', palette.dark);
  root.style.setProperty('--brand-dark-elevated', palette.darkElevated);
}
