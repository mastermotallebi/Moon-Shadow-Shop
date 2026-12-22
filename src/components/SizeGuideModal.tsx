import { useEffect } from 'react';
import { X, Ruler } from 'lucide-react';
import { SAMPLE_SIZE_GUIDE } from '../data/products';
import { useStore } from '../context/StoreContext';

export function SizeGuideModal() {
  const { isSizeGuideOpen, setIsSizeGuideOpen } = useStore();

  useEffect(() => {
    if (!isSizeGuideOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsSizeGuideOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [isSizeGuideOpen, setIsSizeGuideOpen]);

  if (!isSizeGuideOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="راهنمای سایزبندی کراپ‌تاپ‌های سایه ماه"
      className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4"
      onClick={() => setIsSizeGuideOpen(false)}
    >
      <div
        className="w-full max-w-lg bg-[var(--brand-surface)] text-[var(--brand-text)] rounded-3xl shadow-2xl border border-[var(--brand-border)] overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="p-5 bg-[var(--brand-dark)] text-white flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <span className="w-9 h-9 rounded-xl bg-white/10 text-[var(--brand-accent-blush)] flex items-center justify-center">
              <Ruler className="w-5 h-5" strokeWidth={1.7} />
            </span>
            <div>
              <h2 className="text-sm font-extrabold">راهنمای سایزبندی (نمونه)</h2>
              <p className="text-[11px] text-slate-300 mt-0.5">اندازه‌ها بر حسب سانتی‌متر</p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setIsSizeGuideOpen(false)}
            aria-label="بستن راهنمای سایز"
            className="w-9 h-9 rounded-xl bg-white/10 hover:bg-white/20 flex items-center justify-center cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-5 space-y-4">
          <div className="overflow-x-auto rounded-2xl border border-[var(--brand-border)]">
            <table className="w-full text-xs sm:text-sm text-right border-collapse">
              <thead className="bg-[var(--brand-surface-alt)] text-[var(--brand-text)]">
                <tr>
                  <th className="py-3 px-3.5 font-bold">سایز</th>
                  <th className="py-3 px-3.5 font-bold">دور سینه (cm)</th>
                  <th className="py-3 px-3.5 font-bold">دور کمر (cm)</th>
                  <th className="py-3 px-3.5 font-bold">قد کراپ (cm)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--brand-border)] tabular-nums">
                {SAMPLE_SIZE_GUIDE.map((row) => (
                  <tr key={row.size} className="hover:bg-[var(--brand-background)]">
                    <td className="py-3 px-3.5 font-extrabold text-[var(--brand-primary)]">
                      {row.size}
                    </td>
                    <td className="py-3 px-3.5">{row.chestCm}</td>
                    <td className="py-3 px-3.5">{row.waistCm}</td>
                    <td className="py-3 px-3.5">{row.lengthCm}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="rounded-2xl bg-[var(--brand-surface-alt)] p-3.5 text-xs text-[var(--brand-muted)] leading-relaxed space-y-1">
            <p className="font-bold text-[var(--brand-text)]">نکته اندازه‌گیری:</p>
            <p>
              برای انتخاب دقیق‌تر، دور سینه را در برجسته‌ترین قسمت با متر نرم اندازه بگیرید. این جدول نمایشی و برای پیش‌نمایش فروشگاه سایه ماه است.
            </p>
          </div>

          <button
            type="button"
            onClick={() => setIsSizeGuideOpen(false)}
            className="w-full py-2.5 rounded-xl bg-[var(--brand-primary)] hover:bg-[var(--brand-primary-hover)] text-white text-xs font-bold transition-colors cursor-pointer"
          >
            متوجه شدم
          </button>
        </div>
      </div>
    </div>
  );
}
