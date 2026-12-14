"use client";

import Image from "next/image";
import { AtaturkSignature, TurkishFlag } from "@/components/ui/TurkishMarks";
import { S, useT } from "@/lib/i18n";

/**
 * Atatürk'ün havacılık sözü ve imzası — sayfanın sessiz anı.
 * Sözün yanında takımın bayrakla yarışma alanındaki fotoğrafı.
 */
export function AtaturkBand() {
  const t = useT();

  return (
    <section aria-labelledby="ataturk-h" className="tile bg-bg-2">
      <div className="wrap grid gap-10 lg:grid-cols-12 lg:items-start lg:gap-6">
        <div className="lg:col-span-6">
          <TurkishFlag className="h-10 w-[60px]" />
          <blockquote className="mt-10">
            <p id="ataturk-h" className="display text-[clamp(2.5rem,5vw,4.5rem)] leading-[1.02] text-ink">
              “{t(S.ataturk.soz)}”
            </p>
          </blockquote>
          <figure className="mt-10 flex flex-col items-start gap-2">
            <AtaturkSignature className="h-16 w-auto text-ink" />
            <figcaption className="text-[14px] text-ink-2">{t(S.ataturk.ad)}</figcaption>
          </figure>
        </div>

        <div className="photo relative aspect-[4/3] lg:col-span-6 lg:col-start-7">
          <Image
            src="/images/gallery/01-team.jpeg"
            alt={t(S.ana.ataturkAlt)}
            fill
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-cover"
          />
        </div>
      </div>
    </section>
  );
}
