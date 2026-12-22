import type { CategoryId } from './categories';

import cropRibbonImg from '../assets/images/crop_ribbon_coquette_1797928186792.jpg';
import cropCorsetImg from '../assets/images/crop_corset_satin_1797928188796.jpg';
import cropKnitImg from '../assets/images/crop_knit_cardigan_1797928185772.jpg';
import cropOffshoulderImg from '../assets/images/crop_offshoulder_mauve_1797928187384.jpg';
import cropBasicTankSvg from '../assets/images/crop_basic_tank.svg';
import cropWrapRibbonSvg from '../assets/images/crop_wrap_ribbon_set.svg';
import cropDenimHalterSvg from '../assets/images/crop_denim_halter.svg';
import cropLaceCamisoleSvg from '../assets/images/crop_lace_camisole.svg';
import cropBoleroShrugSvg from '../assets/images/crop_bolero_shrug.svg';
import accMoonRibbonSvg from '../assets/images/acc_moon_ribbon_set.svg';

export interface ProductVariant {
  id: string;
  label: string;
  colorName: string;
  colorHex: string;
  optionGroupLabel: string;
  optionValue: string;
  price: number;
  originalPrice?: number;
  stock: number;
  image: string;
}

export interface ProductSpec {
  label: string;
  value: string;
}

export interface ProductFaq {
  question: string;
  answer: string;
}

export interface SizeGuideRow {
  size: string;
  chestCm: string;
  waistCm: string;
  lengthCm: string;
}

export const SAMPLE_SIZE_GUIDE: SizeGuideRow[] = [
  { size: 'S', chestCm: '۸۲ – ۸۶', waistCm: '۶۲ – ۶۶', lengthCm: '۳۸ – ۴۰' },
  { size: 'M', chestCm: '۸۷ – ۹۲', waistCm: '۶۷ – ۷۲', lengthCm: '۴۰ – ۴۲' },
  { size: 'L', chestCm: '۹۳ – ۹۸', waistCm: '۷۳ – ۷۸', lengthCm: '۴۲ – ۴۴' },
  { size: 'فری‌سایز', chestCm: '۸۲ – ۹۸', waistCm: '۶۲ – ۷۸', lengthCm: '۳۹ – ۴۳' },
];

export interface Product {
  id: string;
  title: string;
  englishModel: string;
  brandName: string;
  categoryId: Exclude<CategoryId, 'all'>;
  categoryLabel: string;
  image: string;
  gallery: string[];
  hasVariants: boolean;
  variants: ProductVariant[];
  shortDescription: string;
  fullDescription: string;
  specs: ProductSpec[];
  faqs: ProductFaq[];
  isSpecialOffer?: boolean;
  specialBadge?: string;
  bestSellerRank?: number;
}

export const PRODUCTS: Product[] = [
  {
    id: 'moon-ribbon-coquette',
    title: 'کراپ‌تاپ کبریتی پاپیونی مدل Coquette Blush',
    englishModel: 'Coquette Ribbon Ribbed Crop',
    brandName: 'Moon Shadow',
    categoryId: 'crop-coquette',
    categoryLabel: 'کراپ فانتزی و پینترستی',
    image: cropRibbonImg,
    gallery: [cropRibbonImg, cropLaceCamisoleSvg],
    hasVariants: true,
    isSpecialOffer: true,
    specialBadge: 'محبوب پینترست',
    bestSellerRank: 1,
    shortDescription:
      'کراپ کبریتی ظریف با حاشیه گیپور، پاپیون ساتن جلو سینه و تن‌خور لطیف دخترانه.',
    fullDescription:
      'این مدل نمونه برای نمایش استایل امضای سایه ماه طراحی شده است. ترکیب بافت کبریتی کشسان، نوار دانتل ظریف دور یقه و سرآستین و پاپیون ساتن کوچک، آن را به انتخابی ایده‌آل برای ست‌کردن با دامن پلیسه یا جین بگ روشن تبدیل می‌کند.',
    variants: [
      {
        id: 'coq-blush-s',
        label: 'صورتی پودری · سایز S',
        colorName: 'صورتی پودری',
        colorHex: '#e6c6ce',
        optionGroupLabel: 'انتخاب سایز',
        optionValue: 'S',
        price: 685000,
        originalPrice: 790000,
        stock: 8,
        image: cropRibbonImg,
      },
      {
        id: 'coq-blush-m',
        label: 'صورتی پودری · سایز M',
        colorName: 'صورتی پودری',
        colorHex: '#e6c6ce',
        optionGroupLabel: 'انتخاب سایز',
        optionValue: 'M',
        price: 685000,
        originalPrice: 790000,
        stock: 12,
        image: cropRibbonImg,
      },
      {
        id: 'coq-ivory-m',
        label: 'شیری عاجی · سایز M',
        colorName: 'شیری عاجی',
        colorHex: '#f1eae3',
        optionGroupLabel: 'انتخاب سایز',
        optionValue: 'M',
        price: 695000,
        stock: 5,
        image: cropRibbonImg,
      },
      {
        id: 'coq-obsidian-l',
        label: 'مشکی شب · سایز L',
        colorName: 'مشکی شب',
        colorHex: '#232024',
        optionGroupLabel: 'انتخاب سایز',
        optionValue: 'L',
        price: 695000,
        stock: 0,
        image: cropRibbonImg,
      },
    ],
    specs: [
      { label: 'جنس پارچه (نمونه)', value: 'نخ کبریتی پنبه و الاستین با خرج‌کار گیپور' },
      { label: 'تن‌خور', value: 'جذب و خوش‌فرم (Slim Fit)' },
      { label: 'قد لباس (نمونه)', value: '۴۰ سانتی‌متر در سایز M' },
      { label: 'فصل مناسب', value: 'بهار، تابستان و لایه‌پوشیدن در پاییز' },
      { label: 'نحوه شست‌وشو', value: 'شست‌وشوی ملایم با آب سرد برای حفظ دانتل' },
      { label: 'پیشنهاد استایل', value: 'شلوار جین بگ روشن یا دامن چین‌دار مینی' },
    ],
    faqs: [
      {
        question: 'آیا پارچه مدل نمونه کشسانی دارد؟',
        answer: 'در مشخصات نمونه این مدل، بافت کبریتی دارای کشسانی ملایم است؛ پیش از خرید نهایی، اندازه‌های جدول راهنمای سایز را بررسی کنید.',
      },
      {
        question: 'اطلاعات موجودی و قیمت قطعی هستند؟',
        answer: 'خیر، تمامی قیمت‌ها، مشخصات و موجودی‌ها در این نسخه نمایشی و برای تست ظاهر فروشگاه درج شده‌اند.',
      },
    ],
  },
  {
    id: 'moon-satin-corset',
    title: 'کرست کراپ ساتن مشکی مدل Midnight Glow',
    englishModel: 'Midnight Satin Bustier Corset',
    brandName: 'Moon Shadow',
    categoryId: 'crop-corset',
    categoryLabel: 'کراپ مجلسی و کرست',
    image: cropCorsetImg,
    gallery: [cropCorsetImg],
    hasVariants: true,
    isSpecialOffer: true,
    specialBadge: 'ترند شب',
    bestSellerRank: 2,
    shortDescription:
      'کرست ساتن خوش‌فرم با یقه قلبی ظریف، برش‌های ساختاریافته و بندهای قابل تنظیم.',
    fullDescription:
      'Midnight Glow انتخابی مدرن و درخشان برای استایل‌های شبانه، مهمانی و عکاسی است. برش‌های عمودی روی تنه فرم‌دهی مرتبی ایجاد می‌کنند و درخشش ملایم ساتن در کنار کت بلیزر مشکی یا دامن ساتن جلوه‌ای خاص می‌سازد.',
    variants: [
      {
        id: 'cor-black-s',
        label: 'مشکی ساتن · سایز S',
        colorName: 'مشکی ساتن',
        colorHex: '#181619',
        optionGroupLabel: 'انتخاب سایز',
        optionValue: 'S',
        price: 940000,
        originalPrice: 1120000,
        stock: 6,
        image: cropCorsetImg,
      },
      {
        id: 'cor-black-m',
        label: 'مشکی ساتن · سایز M',
        colorName: 'مشکی ساتن',
        colorHex: '#181619',
        optionGroupLabel: 'انتخاب سایز',
        optionValue: 'M',
        price: 940000,
        originalPrice: 1120000,
        stock: 9,
        image: cropCorsetImg,
      },
      {
        id: 'cor-mauve-m',
        label: 'موو دودی · سایز M',
        colorName: 'موو دودی',
        colorHex: '#8d5a69',
        optionGroupLabel: 'انتخاب سایز',
        optionValue: 'M',
        price: 960000,
        stock: 4,
        image: cropCorsetImg,
      },
    ],
    specs: [
      { label: 'جنس پارچه (نمونه)', value: 'ساتن مات با آستر نخی نرم داخلی' },
      { label: 'مدل یقه', value: 'یقه قلبی ظریف (Sweetheart)' },
      { label: 'نوع بسته شدن', value: 'زیپ مخفی پشت یا قزن (در نسخه نمایشی)' },
      { label: 'قد لباس (نمونه)', value: '۳۹ سانتی‌متر در سایز M' },
      { label: 'نحوه نگهداری', value: 'بخارکشی غیرمستقیم از پشت پارچه' },
    ],
    faqs: [
      {
        question: 'آیا بندهای سرشانه قابل تنظیم هستند؟',
        answer: 'بله، در الگوی نمونه این کرست، بندهای باریک دارای حلقه تنظیم ارتفاع هستند.',
      },
    ],
  },
  {
    id: 'moon-pearl-cardigan',
    title: 'کراپ کاردیگان بافت چپ‌وراستی مدل Ivory Pearl',
    englishModel: 'Ivory Pearl Knit Wrap Cardigan',
    brandName: 'Moon Shadow',
    categoryId: 'crop-knit',
    categoryLabel: 'کراپ بافت و کاردیگان',
    image: cropKnitImg,
    gallery: [cropKnitImg, cropBoleroShrugSvg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 3,
    shortDescription:
      'کاردیگان بافت کوتاه با طرح گیس‌بافت لطیف و سه دکمه مرواریدی ظریف در پهلو.',
    fullDescription:
      'بافت گرم و ظریف Ivory Pearl حال‌وهوای دنج و پینترستی کافه‌گردی را به کمد لباس شما می‌آورد. طراحی چپ‌وراستی و دکمه‌های مرواریدی باعث می‌شود هم به‌تنهایی و هم روی تاپ نازک دانتل جلوه‌ای شیک داشته باشد.',
    variants: [
      {
        id: 'knit-ivory-free',
        label: 'کرم شیری · فری‌سایز',
        colorName: 'کرم شیری',
        colorHex: '#ede4d8',
        optionGroupLabel: 'انتخاب سایز',
        optionValue: 'فری‌سایز',
        price: 1180000,
        originalPrice: 1350000,
        stock: 7,
        image: cropKnitImg,
      },
      {
        id: 'knit-blush-free',
        label: 'رز روشن · فری‌سایز',
        colorName: 'رز روشن',
        colorHex: '#dfc2cb',
        optionGroupLabel: 'انتخاب سایز',
        optionValue: 'فری‌سایز',
        price: 1180000,
        stock: 3,
        image: cropKnitImg,
      },
    ],
    specs: [
      { label: 'جنس بافت (نمونه)', value: 'نخ اکریلیک و پنبه ضدحساسیت لطیف' },
      { label: 'جزئیات', value: 'سه دکمه مرواریدی، طرح گیس‌بافت عمودی' },
      { label: 'تن‌خور', value: 'فری‌سایز مناسب ۳۶ تا ۴۲' },
      { label: 'قد لباس (نمونه)', value: '۴۳ سانتی‌متر' },
      { label: 'فصل مناسب', value: 'پاییز، زمستان و اوایل بهار' },
    ],
    faqs: [
      {
        question: 'بهترین روش خشک‌کردن لباس‌های بافت چیست؟',
        answer: 'برای حفظ فرم بافت، پس از شست‌وشوی ملایم، لباس را به‌صورت افقی روی حوله تمیز پهن کنید و از آویزان‌کردن آن خودداری نمایید.',
      },
    ],
  },
  {
    id: 'moon-offshoulder-mauve',
    title: 'کراپ آف‌شولدر آستین‌بلند مدل Dusty Mauve',
    englishModel: 'Draped Off-Shoulder Modal Crop',
    brandName: 'Moon Shadow',
    categoryId: 'crop-basic',
    categoryLabel: 'کراپ بیسیک و روزمره',
    image: cropOffshoulderImg,
    gallery: [cropOffshoulderImg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 4,
    shortDescription:
      'کراپ سرشانه آزاد با پارچه مودال لخت، پیله‌های ظریف کناری و رنگ خاص موو.',
    fullDescription:
      'یقه دراپه و چین‌های ملایم در پهلوی این مدل، استایلی مدرن و کشیده ایجاد می‌کند. لطافت پارچه مودال تن‌خور سبکی برای استفاده در دورهمی‌ها، کافه و استایل خیابانی پینترستی دارد.',
    variants: [
      {
        id: 'off-mauve-s',
        label: 'موو رز · سایز S',
        colorName: 'موو رز',
        colorHex: '#9d6874',
        optionGroupLabel: 'انتخاب سایز',
        optionValue: 'S',
        price: 760000,
        originalPrice: 880000,
        stock: 11,
        image: cropOffshoulderImg,
      },
      {
        id: 'off-mauve-m',
        label: 'موو رز · سایز M',
        colorName: 'موو رز',
        colorHex: '#9d6874',
        optionGroupLabel: 'انتخاب سایز',
        optionValue: 'M',
        price: 760000,
        originalPrice: 880000,
        stock: 14,
        image: cropOffshoulderImg,
      },
      {
        id: 'off-charcoal-l',
        label: 'ذغالی دودی · سایز L',
        colorName: 'ذغالی دودی',
        colorHex: '#353137',
        optionGroupLabel: 'انتخاب سایز',
        optionValue: 'L',
        price: 760000,
        stock: 6,
        image: cropOffshoulderImg,
      },
    ],
    specs: [
      { label: 'جنس پارچه (نمونه)', value: 'ژرسه مودال نرم و خنک با ایستایی لخت' },
      { label: 'مدل آستین', value: 'آستین بلند فیت با دوخت ظریف' },
      { label: 'مدل یقه', value: 'آف‌شولدر تاخورده (دراپه)' },
      { label: 'قد لباس (نمونه)', value: '۳۹ تا ۴۱ سانتی‌متر' },
      { label: 'فصل مناسب', value: 'چهارفصل (به‌خصوص بهار و پاییز)' },
    ],
    faqs: [
      {
        question: 'آیا روی شانه ثابت می‌ایستد؟',
        answer: 'در طراحی نمونه یقه پهن دراپه با کشسانی متوازن روی سرشانه قرار می‌گیرد.',
      },
    ],
  },
  {
    id: 'moon-lace-camisole',
    title: 'تاپ کراپ ساتن دانتل‌دوز مدل Pearl Lace',
    englishModel: 'Pearl Lace Trim Satin Camisole',
    brandName: 'Moon Shadow',
    categoryId: 'crop-coquette',
    categoryLabel: 'کراپ فانتزی و پینترستی',
    image: cropLaceCamisoleSvg,
    gallery: [cropLaceCamisoleSvg, cropRibbonImg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 5,
    shortDescription:
      'کمیسول ساتن ظریف با لبه دانتل صدفی و پاپیون کوچک وسط یقه مناسب لایه‌پوشیدن.',
    fullDescription:
      'یک آیتم لطیف و کلاسیک برای استایل‌های باله‌کور و پینترستی؛ می‌توانید آن را زیر کاردیگان بافت شیری یا کت بلیزر اورسایز بپوشید تا ترکیب رنگی ملایم و خاصی داشته باشید.',
    variants: [
      {
        id: 'lace-blush-s',
        label: 'صورتی صدفی · سایز S',
        colorName: 'صورتی صدفی',
        colorHex: '#f0dce3',
        optionGroupLabel: 'انتخاب سایز',
        optionValue: 'S',
        price: 590000,
        originalPrice: 680000,
        stock: 9,
        image: cropLaceCamisoleSvg,
      },
      {
        id: 'lace-blush-m',
        label: 'صورتی صدفی · سایز M',
        colorName: 'صورتی صدفی',
        colorHex: '#f0dce3',
        optionGroupLabel: 'انتخاب سایز',
        optionValue: 'M',
        price: 590000,
        stock: 13,
        image: cropLaceCamisoleSvg,
      },
    ],
    specs: [
      { label: 'جنس پارچه (نمونه)', value: 'ساتن ابریشم‌نما با حاشیه دانتل لطیف' },
      { label: 'تن‌خور', value: 'آزاد و لطیف' },
      { label: 'قد لباس (نمونه)', value: '۳۸ سانتی‌متر بدون بند' },
      { label: 'نحوه شست‌وشو', value: 'شست‌وشوی دستی با مایع لباس‌های ظریف' },
    ],
    faqs: [],
  },
  {
    id: 'moon-ballet-wrap-set',
    title: 'ست کراپ رپ باله‌کور با روبان کمری مدل Swan',
    englishModel: 'Swan Balletcore Wrap Top Set',
    brandName: 'Moon Shadow',
    categoryId: 'crop-set',
    categoryLabel: 'ست و تاپ لایه‌ای',
    image: cropWrapRibbonSvg,
    gallery: [cropWrapRibbonSvg],
    hasVariants: true,
    bestSellerRank: 6,
    shortDescription:
      'بلوز رپ ظریف سفید با باندو صورتی پودری زیرین و روبان ساتن بلند برای بستن دور کمر.',
    fullDescription:
      'این ست دو تکه الهام‌گرفته از ترند Balletcore، کنتراست لطیفی بین رنگ سفید شیری و روبان صورتی-موو ایجاد می‌کند و برای استایل‌های خاص و دخترانه طراحی شده است.',
    variants: [
      {
        id: 'swan-ivory-s',
        label: 'شیری و رز · سایز S',
        colorName: 'شیری و رز',
        colorHex: '#f7ecee',
        optionGroupLabel: 'انتخاب سایز',
        optionValue: 'S',
        price: 980000,
        originalPrice: 1150000,
        stock: 6,
        image: cropWrapRibbonSvg,
      },
      {
        id: 'swan-ivory-m',
        label: 'شیری و رز · سایز M',
        colorName: 'شیری و رز',
        colorHex: '#f7ecee',
        optionGroupLabel: 'انتخاب سایز',
        optionValue: 'M',
        price: 980000,
        stock: 5,
        image: cropWrapRibbonSvg,
      },
    ],
    specs: [
      { label: 'تعداد تکه', value: 'ست ۲ تکه (باندو داخلی + رپ رویی)' },
      { label: 'جنس پارچه (نمونه)', value: 'نخ لطیف کشسان با روبان ساتن' },
      { label: 'فصل مناسب', value: 'بهار، تابستان و پاییز' },
    ],
    faqs: [],
  },
  {
    id: 'moon-basic-tank',
    title: 'کراپ تاپ یقه مربعی کبریتی مدل Daily Charcoal',
    englishModel: 'Essential Ribbed Square Tank',
    brandName: 'Moon Shadow',
    categoryId: 'crop-basic',
    categoryLabel: 'کراپ بیسیک و روزمره',
    image: cropBasicTankSvg,
    gallery: [cropBasicTankSvg],
    hasVariants: false,
    isSpecialOffer: true,
    bestSellerRank: 7,
    shortDescription:
      'بیسیک همه‌کاره یقه مربعی با دوخت تمیز و کشسانی بالا برای ست‌شدن با همه آیتم‌ها.',
    fullDescription:
      'یک کراپ تاپ ساده، شیک و باکیفیت که پایه اصلی کمد لباس مینیمال است. رنگ ذغالی مات آن با شلوارهای کتان کرم، جین آبی و کت‌های روشن به‌راحتی هماهنگ می‌شود.',
    variants: [
      {
        id: 'tank-charcoal-free',
        label: 'ذغالی مات · فری‌سایز',
        colorName: 'ذغالی مات',
        colorHex: '#2a272b',
        optionGroupLabel: 'انتخاب سایز',
        optionValue: 'فری‌سایز',
        price: 420000,
        originalPrice: 490000,
        stock: 20,
        image: cropBasicTankSvg,
      },
    ],
    specs: [
      { label: 'جنس پارچه (نمونه)', value: 'نخ پنبه کبریتی دولایه' },
      { label: 'مدل یقه', value: 'مربعی کلاسیک' },
      { label: 'سایز (نمونه)', value: 'فری‌سایز (۳۴ تا ۴۲)' },
      { label: 'قد لباس', value: '۳۹ سانتی‌متر' },
    ],
    faqs: [],
  },
  {
    id: 'moon-denim-halter',
    title: 'کراپ کرست جین هالتر مدل Blue Dusk',
    englishModel: 'Washed Denim Halter Corset',
    brandName: 'Moon Shadow',
    categoryId: 'crop-corset',
    categoryLabel: 'کراپ مجلسی و کرست',
    image: cropDenimHalterSvg,
    gallery: [cropDenimHalterSvg],
    hasVariants: false,
    bestSellerRank: 8,
    shortDescription:
      'کرست جین سنگ‌شور ملایم با دوخت‌های عمودی تزیینی، دکمه‌های فلزی و بند پشت گردن.',
    fullDescription:
      'Blue Dusk استایلی جسورانه و جوان‌پسند از دنیای Y2K و پینترست ارائه می‌دهد. دوخت‌های کنتراست روشن و فرم هالتر آن با شلوارهای فاق‌بلند جلوه‌ای فوق‌العاده دارد.',
    variants: [
      {
        id: 'denim-slate-m',
        label: 'آبی سنگ‌شور · سایز M',
        colorName: 'آبی سنگ‌شور',
        colorHex: '#7c90a6',
        optionGroupLabel: 'انتخاب سایز',
        optionValue: 'M',
        price: 890000,
        stock: 7,
        image: cropDenimHalterSvg,
      },
    ],
    specs: [
      { label: 'جنس پارچه (نمونه)', value: 'جین نخی با ایستایی استاندارد' },
      { label: 'بسته‌شدن', value: 'دکمه‌های فشاری فلزی نقره‌ای در جلو' },
      { label: 'فصل مناسب', value: 'بهار و تابستان' },
    ],
    faqs: [],
  },
  {
    id: 'moon-bolero-set',
    title: 'ست بولرو بافت و باندو شیری مدل Cloud Layer',
    englishModel: 'Taupe Bolero & Bandeau Duo',
    brandName: 'Moon Shadow',
    categoryId: 'crop-set',
    categoryLabel: 'ست و تاپ لایه‌ای',
    image: cropBoleroShrugSvg,
    gallery: [cropBoleroShrugSvg, cropKnitImg],
    hasVariants: false,
    bestSellerRank: 9,
    shortDescription:
      'ست دو تکه شامل بولرو کوتاه طوسی-نسکافه‌ای با آستین کشسان و باندو شیری ساده.',
    fullDescription:
      'مناسب برای استایل‌های لایه‌ای پینترستی؛ می‌توانید بولرو را روی دکلته یا تاپ بندک‌دار بپوشید و در روزهای خنک‌تر ظاهری مرتب و لطیف بسازید.',
    variants: [
      {
        id: 'bolero-taupe-free',
        label: 'نسکافه‌ای دودی · فری‌سایز',
        colorName: 'نسکافه‌ای دودی',
        colorHex: '#b6a5aa',
        optionGroupLabel: 'انتخاب سایز',
        optionValue: 'فری‌سایز',
        price: 840000,
        stock: 10,
        image: cropBoleroShrugSvg,
      },
    ],
    specs: [
      { label: 'تعداد تکه', value: 'ست ۲ تکه (بولرو بافت + باندو نخی)' },
      { label: 'جنس', value: 'تریکو بافت سبک و نرم' },
      { label: 'فصل مناسب', value: 'بهار و پاییز' },
    ],
    faqs: [],
  },
  {
    id: 'moon-accessory-bundle',
    title: 'پک اکسسوری سایه ماه (روبان ساتن، گردنبند و گیره)',
    englishModel: 'Moon Ribbon & Pearl Hair Set',
    brandName: 'Moon Shadow',
    categoryId: 'accessories',
    categoryLabel: 'اکسسوری استایل ماه',
    image: accMoonRibbonSvg,
    gallery: [accMoonRibbonSvg],
    hasVariants: false,
    shortDescription:
      'مجموعه سه‌تایی هماهنگ شامل روبان پاپیون ساتن، گردنبند ظریف هلال ماه و گیره مرواریدی.',
    fullDescription:
      'جزئیات کوچک استایل شما را تکمیل می‌کنند. این پک اکسسوری نمونه، دقیقاً مطابق با رنگ‌بندی صورتی پودری، نقره‌ای و مرواریدی برند سایه ماه گردآوری شده است.',
    variants: [
      {
        id: 'acc-moon-std',
        label: 'پک کامل رز و نقره‌ای',
        colorName: 'صورتی پودری و نقره‌ای',
        colorHex: '#dfc2cb',
        optionGroupLabel: 'نوع بسته',
        optionValue: 'پک ۳ عددی',
        price: 365000,
        originalPrice: 430000,
        stock: 15,
        image: accMoonRibbonSvg,
      },
    ],
    specs: [
      { label: 'اقلام بسته (نمونه)', value: '۱ روبان ساتن، ۱ گردنبند هلال ماه، ۱ گیره مرواریدی' },
      { label: 'رنگ‌بندی', value: 'صورتی پودری · نقره‌ای · مرواریدی' },
      { label: 'نحوه نگهداری', value: 'دور از رطوبت مستقیم و عطر نگهداری شود' },
    ],
    faqs: [],
  },
];

export function getProductById(id: string | undefined): Product | undefined {
  if (!id) return undefined;
  return PRODUCTS.find((item) => item.id === id);
}
