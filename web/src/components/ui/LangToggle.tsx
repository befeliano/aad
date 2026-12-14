"use client";

import { useLang, setLang, type Lang } from "@/lib/i18n";

const DILLER: { k: Lang; etiket: string; tam: string }[] = [
  { k: "tr", etiket: "TR", tam: "Türkçe" },
  { k: "en", etiket: "EN", tam: "English" },
];

/**
 * TR / EN değiştirici.
 *
 * Sunucu her zaman Türkçe üretiyor (bkz. i18n.ts getServerSnapshot),
 * bu yüzden ilk boyamada TR seçili görünür; localStorage'da "en" varsa
 * hidrasyondan hemen sonra İngilizceye geçer.
 */
export function LangToggle({ className = "" }: { className?: string }) {
  const lang = useLang();

  return (
    <div
      role="group"
      aria-label="Dil / Language"
      className={`flex items-center ${className}`}
    >
      {DILLER.map((d) => {
        const secili = lang === d.k;
        return (
          <button
            key={d.k}
            type="button"
            onClick={() => setLang(d.k)}
            aria-pressed={secili}
            title={d.tam}
            lang="en"
            className={`flex min-h-11 min-w-9 items-center justify-center text-[13px] font-semibold transition-colors ${
              secili
                ? "text-ink underline decoration-accent decoration-2 underline-offset-[6px]"
                : "text-ink-3 hover:text-ink"
            }`}
          >
            {d.etiket}
          </button>
        );
      })}
    </div>
  );
}
