"use client";

import { S, useT } from "@/lib/i18n";

/**
 * "Gökyüzü bizim alanımız" bandı.
 * Uçaklar artık bu bölüme hapsedilmiyor — PageAircraft bileşeni onları
 * sayfanın tamamında, scroll'a kilitli olarak uçuruyor.
 */
export function ScrollParallax() {
  const t = useT();

  return (
    <section className="relative overflow-hidden py-20 sm:min-h-[70vh] sm:py-28">
      <div className="relative z-[1] mx-auto max-w-7xl px-4 sm:px-8">
        <h2 className="display-tight max-w-[14ch] text-[clamp(2.75rem,9vw,6rem)] text-ink">
          {t(S.serit.baslik1)} {t(S.serit.baslik2)}
        </h2>
        <p className="mt-6 max-w-[48ch] text-lg leading-relaxed text-ink-2">
          {t(S.serit.metin)}
        </p>
      </div>
    </section>
  );
}
