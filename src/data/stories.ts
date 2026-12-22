import type { CategoryId } from './categories';
import cropRibbonImg from '../assets/images/crop_ribbon_coquette_1797928186792.jpg';
import cropCorsetImg from '../assets/images/crop_corset_satin_1797928188796.jpg';
import cropKnitImg from '../assets/images/crop_knit_cardigan_1797928185772.jpg';
import cropOffshoulderImg from '../assets/images/crop_offshoulder_mauve_1797928187384.jpg';
import cropWrapRibbonSvg from '../assets/images/crop_wrap_ribbon_set.svg';
import cropDenimHalterSvg from '../assets/images/crop_denim_halter.svg';
import cropLaceCamisoleSvg from '../assets/images/crop_lace_camisole.svg';
import accMoonRibbonSvg from '../assets/images/acc_moon_ribbon_set.svg';

export interface StorySlide {
  id: string;
  headline: string;
  caption: string;
  accentLabel: string;
  targetProductId: string;
  targetCategory?: CategoryId;
  gradientClass: string;
}

export interface StoryItem {
  id: string;
  title: string;
  coverImage: string;
  badge?: string;
  slides: StorySlide[];
}

export const STORIES: StoryItem[] = [
  {
    id: 'story-coquette',
    title: 'کراپ پاپیونی',
    coverImage: cropRibbonImg,
    badge: 'محبوب',
    slides: [
      {
        id: 'st-1-1',
        headline: 'استایل لطیف Coquette با پاپیون ساتن',
        caption: 'کراپ کبریتی صورتی پودری با حاشیه گیپور ظریف؛ الهام‌گرفته از مودبوردهای پینترست.',
        accentLabel: 'کالکشن پینترستی',
        targetProductId: 'moon-ribbon-coquette',
        gradientClass: 'from-[#281d22] via-[#593542] to-[#1a1618]',
      },
      {
        id: 'st-1-2',
        headline: 'رنگ‌بندی پودری، شیری و مشکی شب',
        caption: 'در صفحه محصول می‌توانید رنگ و سایز دلخواه خود را بر اساس جدول راهنمای سایز بررسی کنید.',
        accentLabel: 'انتخاب رنگ و سایز',
        targetProductId: 'moon-ribbon-coquette',
        gradientClass: 'from-[#1f191d] via-[#734254] to-[#1b1619]',
      },
    ],
  },
  {
    id: 'story-corset',
    title: 'کرست ساتن',
    coverImage: cropCorsetImg,
    badge: 'ترند',
    slides: [
      {
        id: 'st-2-1',
        headline: 'درخشش شبانه با کرست Midnight Glow',
        caption: 'برش‌های ساختاریافته و یقه قلبی ظریف برای ست‌کردن با بلیزر مشکی یا دامن ساتن.',
        accentLabel: 'استایل مجلسی',
        targetProductId: 'moon-satin-corset',
        gradientClass: 'from-[#141215] via-[#2c2126] to-[#141215]',
      },
    ],
  },
  {
    id: 'story-knit',
    title: 'کاردیگان بافت',
    coverImage: cropKnitImg,
    slides: [
      {
        id: 'st-3-1',
        headline: 'بافت دنج با دکمه‌های مرواریدی',
        caption: 'کراپ چپ‌وراستی کرم شیری مناسب روزهای خنک، کافه‌گردی و لایه‌پوشیدن.',
        accentLabel: 'بافت و لطافت',
        targetProductId: 'moon-pearl-cardigan',
        gradientClass: 'from-[#2c2524] via-[#5a4547] to-[#1d1819]',
      },
    ],
  },
  {
    id: 'story-offshoulder',
    title: 'آف‌شولدر موو',
    coverImage: cropOffshoulderImg,
    badge: 'جدید',
    slides: [
      {
        id: 'st-4-1',
        headline: 'فرم کشیده و یقه دراپه سرشانه آزاد',
        caption: 'پارچه مودال لخت در رنگ خاص موو دودی و ذغالی برای استایل روزمره و شیک.',
        accentLabel: 'بیسیک ترند',
        targetProductId: 'moon-offshoulder-mauve',
        gradientClass: 'from-[#2a1d22] via-[#6e404e] to-[#181518]',
      },
    ],
  },
  {
    id: 'story-ballet',
    title: 'ست باله‌کور',
    coverImage: cropWrapRibbonSvg,
    slides: [
      {
        id: 'st-5-1',
        headline: 'تاپ رپ سفید و روبان کمری رز',
        caption: 'ست دو تکه لطیف برای علاقه‌مندان به استایل باله‌کور و پالت رنگی ملایم.',
        accentLabel: 'ست لایه‌ای',
        targetProductId: 'moon-ballet-wrap-set',
        gradientClass: 'from-[#282023] via-[#663f4c] to-[#1a1618]',
      },
    ],
  },
  {
    id: 'story-lace',
    title: 'ساتن و دانتل',
    coverImage: cropLaceCamisoleSvg,
    slides: [
      {
        id: 'st-6-1',
        headline: 'کمیسول صدفی با لبه گیپور ظریف',
        caption: 'ایده‌آل برای زیر کاردیگان‌های کوتاه یا به‌تنهایی در استایل تابستانی.',
        accentLabel: 'جزئیات ظریف',
        targetProductId: 'moon-lace-camisole',
        gradientClass: 'from-[#2e2226] via-[#784b5a] to-[#1a1618]',
      },
    ],
  },
  {
    id: 'story-denim',
    title: 'کرست جین',
    coverImage: cropDenimHalterSvg,
    slides: [
      {
        id: 'st-7-1',
        headline: 'حس‌وحال Y2K با جین سنگ‌شور',
        caption: 'مدل هالتر Blue Dusk با دوخت‌های تزیینی و دکمه‌های نقره‌ای.',
        accentLabel: 'استایل جوان‌پسند',
        targetProductId: 'moon-denim-halter',
        gradientClass: 'from-[#182029] via-[#344659] to-[#171618]',
      },
    ],
  },
  {
    id: 'story-acc',
    title: 'اکسسوری ماه',
    coverImage: accMoonRibbonSvg,
    slides: [
      {
        id: 'st-8-1',
        headline: 'روبان ساتن، هلال ماه و گیره مرواریدی',
        caption: 'اکسسوری‌های هماهنگ با پالت سایه ماه برای تکمیل استایل پینترستی.',
        accentLabel: 'جزئیات نهایی',
        targetProductId: 'moon-accessory-bundle',
        gradientClass: 'from-[#231b1f] via-[#5c3945] to-[#161417]',
      },
    ],
  },
];
