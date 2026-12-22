import type { CategoryId } from './categories';

import heroMoonshadowImg from '../assets/images/hero_moonshadow_banner_1797928187748.jpg';
import lookbookFlatlayImg from '../assets/images/lookbook_moonshadow_flatlay_1797928191354.jpg';
import cropRibbonImg from '../assets/images/crop_ribbon_coquette_1797928186792.jpg';
import cropCorsetImg from '../assets/images/crop_corset_satin_1797928188796.jpg';
import cropKnitImg from '../assets/images/crop_knit_cardigan_1797928185772.jpg';
import cropOffshoulderImg from '../assets/images/crop_offshoulder_mauve_1797928187384.jpg';
import cropWrapRibbonSvg from '../assets/images/crop_wrap_ribbon_set.svg';
import accMoonRibbonSvg from '../assets/images/acc_moon_ribbon_set.svg';

export interface HeroSlide {
  id: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  ctaLabel: string;
  targetProductId?: string;
  targetCategory?: CategoryId;
  image: string;
  gradientBg: string;
}

export interface PromoQuadCard {
  id: string;
  tag: string;
  title: string;
  subtitle: string;
  categoryId: CategoryId;
  image: string;
  surfaceGradient: string;
}

export interface StyleTagCard {
  id: string;
  name: string;
  subtitle: string;
}

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'slide-coquette',
    eyebrow: 'کالکشن پینترستی سایه ماه',
    title: 'ظرافت مهتاب در استایل تو',
    subtitle: 'کراپ‌تاپ‌های پاپیونی، بافت‌های لطیف و رنگ‌های پودری با ارسال به سراسر ایران',
    ctaLabel: 'مشاهده کالکشن',
    targetProductId: 'moon-ribbon-coquette',
    image: heroMoonshadowImg,
    gradientBg: 'from-[#141215] via-[#1c191d] to-[#2e2428]',
  },
  {
    id: 'slide-corset',
    eyebrow: 'استایل شبانه و مینیمال',
    title: 'کرست‌های ساتن Midnight Glow',
    subtitle: 'برش‌های خوش‌فرم و درخشش ملایم ساتن برای دورهمی‌ها و مهمانی‌های خاص',
    ctaLabel: 'مشاهده کرست ساتن',
    targetProductId: 'moon-satin-corset',
    image: cropCorsetImg,
    gradientBg: 'from-[#141315] via-[#261d22] to-[#3a2830]',
  },
  {
    id: 'slide-lookbook',
    eyebrow: 'جزئیات تکمیل‌کننده استایل',
    title: 'ترکیب دانتل، روبان و هلال ماه',
    subtitle: 'ست‌های هماهنگ کراپ‌تاپ و اکسسوری با الهام از مودبوردهای پینترست',
    ctaLabel: 'مشاهده اکسسوری‌ها',
    targetCategory: 'accessories',
    image: lookbookFlatlayImg,
    gradientBg: 'from-[#1b1619] via-[#34262c] to-[#1b1619]',
  },
];

export const QUAD_BANNERS: PromoQuadCard[] = [
  {
    id: 'quad-coquette',
    tag: 'فانتزی و ظریف',
    title: 'کراپ‌های پینترستی',
    subtitle: 'پاپیون و خرج‌کار دانتل',
    categoryId: 'crop-coquette',
    image: cropRibbonImg,
    surfaceGradient: 'from-[#282024] via-[#3d2b32] to-[#6e4252]',
  },
  {
    id: 'quad-corset',
    tag: 'استایل شب و مهمانی',
    title: 'کرست‌های ساتن و جین',
    subtitle: 'خوش‌فرم و مدرن',
    categoryId: 'crop-corset',
    image: cropCorsetImg,
    surfaceGradient: 'from-[#181619] via-[#2a2328] to-[#4c3941]',
  },
  {
    id: 'quad-knit',
    tag: 'دنج و لطیف',
    title: 'بافت و کاردیگان',
    subtitle: 'دکمه مرواریدی و چپ‌وراستی',
    categoryId: 'crop-knit',
    image: cropKnitImg,
    surfaceGradient: 'from-[#362c2e] via-[#534246] to-[#7a5a63]',
  },
  {
    id: 'quad-acc',
    tag: 'تکمیل‌کننده لوک',
    title: 'اکسسوری سایه ماه',
    subtitle: 'روبان ساتن و هلال ماه',
    categoryId: 'accessories',
    image: accMoonRibbonSvg,
    surfaceGradient: 'from-[#221c20] via-[#3d2d35] to-[#814f61]',
  },
];

export const STYLE_TAGS_ROW_1: StyleTagCard[] = [
  { id: 'st-coquette', name: 'Coquette', subtitle: 'پاپیون، دانتل و لطافت' },
  { id: 'st-ballet', name: 'Balletcore', subtitle: 'رپ‌های باله‌ای و صورتی پودری' },
  { id: 'st-minimal', name: 'Minimal Chic', subtitle: 'سادگی تمیز و ماندگار' },
  { id: 'st-soft', name: 'Soft Girl', subtitle: 'رنگ‌های پاستلی و بافت لطیف' },
  { id: 'st-moon', name: 'Moonlight', subtitle: 'تضاد مشکی شب و رز روشن' },
  { id: 'st-french', name: 'French Vintage', subtitle: 'جزئیات مرواریدی و کلاسیک' },
];

export const STYLE_TAGS_ROW_2: StyleTagCard[] = [
  { id: 'st-y2k', name: 'Y2K Aesthetic', subtitle: 'جین سنگ‌شور و هالتر مدرن' },
  { id: 'st-clean', name: 'Clean Look', subtitle: 'بیسیک‌های کبریتی خوش‌فرم' },
  { id: 'st-lace', name: 'Lace & Satin', subtitle: 'درخشش ملایم و خرج‌کار ظریف' },
  { id: 'st-layer', name: 'Cozy Layers', subtitle: 'ست‌های بولرو و کاردیگان کوتاه' },
  { id: 'st-evening', name: 'Evening Glow', subtitle: 'کرست‌های ساختاریافته شب' },
  { id: 'st-daily', name: 'Everyday Trend', subtitle: 'استایل روزمره جوان‌پسند' },
];

export const CATEGORY_SPOTLIGHT_BANNERS: {
  id: string;
  title: string;
  subtitle: string;
  categoryId: CategoryId;
  image: string;
}[] = [
  {
    id: 'spot-basic',
    title: 'کراپ‌های بیسیک و آف‌شولدر',
    subtitle: 'پایه کمد لباس روزمره با تن‌خور نرم و راحت',
    categoryId: 'crop-basic',
    image: cropOffshoulderImg,
  },
  {
    id: 'spot-sets',
    title: 'ست‌های لایه‌ای و رپ باله‌کور',
    subtitle: 'ترکیب‌های آماده و خاص برای استایل پینترستی',
    categoryId: 'crop-set',
    image: cropWrapRibbonSvg,
  },
];
