"use client";

import { AtaturkSignature, TurkishFlag } from "@/components/ui/TurkishMarks";
import { S, useT } from "@/lib/i18n";

/**
 * Atatürk'ün havacılık sözü ve imzası.
 * Takımın milli teknoloji vurgusunu taşıyan sessiz, ağırbaşlı bir bant.
 */
export function AtaturkBand() {
  const t = useT();

  return (
    <section className="bg-hull text-hull-ink">
      <figure className="mx-auto max-w-7xl px-4 py-20 sm:px-8 sm:py-28">
        <TurkishFlag className="h-7 w-[42px] rounded-[2px]" />
        <blockquote
          lang="tr"
          className="display-tight mt-8 text-[clamp(3.25rem,12vw,9rem)] text-white"
        >
          “İstikbal göklerdedir.”
        </blockquote>
        <figcaption className="mt-8 flex flex-wrap items-end gap-x-6 gap-y-2">
          <AtaturkSignature className="h-14 w-auto text-white/85 sm:h-16" />
          <span className="pb-2 text-[15px] text-hull-ink-2">
            {t(S.ataturk.ad)}
            {t(S.ataturk.soz) !== "İstikbal göklerdedir." && (
              <span className="block">{t(S.ataturk.soz)}</span>
            )}
          </span>
        </figcaption>
      </figure>
    </section>
  );
}
