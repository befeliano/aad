"use client";

import Image from "next/image";
import { S, useT } from "@/lib/i18n";
import { SectionHeading } from "./SectionHeading";

/**
 * Savaşan İHA görevi: üç kısım, kart değil çizgili satırlar.
 * Sıra bilgi taşıdığı için numaralı.
 */
export function MissionSection() {
  const t = useT();
  const items = [
    { t: S.ana.gorev1t, d: S.ana.gorev1d },
    { t: S.ana.gorev2t, d: S.ana.gorev2d },
    { t: S.ana.gorev3t, d: S.ana.gorev3d },
  ];

  return (
    <section id="gorev" aria-labelledby="gorev-h" className="tile">
      <div className="wrap grid gap-12 lg:grid-cols-12 lg:gap-6">
        <div className="lg:col-span-6">
          <SectionHeading id="gorev-h" title={t(S.ana.gorevH2)} lead={t(S.ana.gorevLead)} />

          <ul className="mt-10 border-t border-line">
            {items.map((it, i) => (
              <li key={i} className="border-b border-line py-5">
                <h3 className="text-[18px] font-semibold text-ink">{t(it.t)}</h3>
                <p className="mt-2 max-w-[52ch] text-[15.5px] leading-relaxed text-ink-2">
                  {t(it.d)}
                </p>
              </li>
            ))}
          </ul>
        </div>

        <div className="photo relative aspect-[4/5] lg:col-span-6 lg:col-start-7 lg:aspect-auto lg:min-h-full">
          <Image
            src="/images/gallery/07-sun.jpeg"
            alt={t(S.ana.gcsAlt)}
            fill
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-cover"
          />
        </div>
      </div>
    </section>
  );
}
