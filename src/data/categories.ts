export type CategoryId =
  | 'all'
  | 'crop-coquette'
  | 'crop-basic'
  | 'crop-corset'
  | 'crop-knit'
  | 'crop-set'
  | 'accessories';

export interface CategoryItem {
  id: CategoryId;
  title: string;
  shortTitle: string;
  description: string;
}

export const CATEGORIES: CategoryItem[] = [
  {
    id: 'all',
    title: 'همه مدل‌ها',
    shortTitle: 'همه',
    description: 'مشاهده تمامی کراپ‌تاپ‌ها و پوشاک منتخب فروشگاه سایه ماه',
  },
  {
    id: 'crop-coquette',
    title: 'کراپ فانتزی و پینترستی',
    shortTitle: 'پینترستی',
    description: 'مدل‌های پاپیونی، دانتل‌دوز و ظریف الهام‌گرفته از استایل Coquette',
  },
  {
    id: 'crop-basic',
    title: 'کراپ بیسیک و روزمره',
    shortTitle: 'بیسیک',
    description: 'تاپ‌های کبریتی، آف‌شولدر و برش‌های کاربردی روزمره',
  },
  {
    id: 'crop-corset',
    title: 'کراپ مجلسی و کرست',
    shortTitle: 'کرست',
    description: 'کرست‌های ساتن، جین و باستیه‌های خوش‌فرم شب و مهمانی',
  },
  {
    id: 'crop-knit',
    title: 'کراپ بافت و کاردیگان',
    shortTitle: 'بافت',
    description: 'کاردیگان‌های گره‌ای و بافت‌های لطیف با دکمه‌های مرواریدی',
  },
  {
    id: 'crop-set',
    title: 'ست و تاپ لایه‌ای',
    shortTitle: 'لایه‌ای',
    description: 'ترکیب بولرو، باندو و تاپ‌های رپ باله‌کور برای لایه‌پوشیدن',
  },
  {
    id: 'accessories',
    title: 'اکسسوری استایل ماه',
    shortTitle: 'اکسسوری',
    description: 'روبان ساتن مو، گردنبند هلال ماه و گیره مرواریدی',
  },
];
