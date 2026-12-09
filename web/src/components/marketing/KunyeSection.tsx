"use client";

import Image from "next/image";
import { DEPT_KEYS, FLEET, TEAM } from "@/lib/constants";
import { S, useT } from "@/lib/i18n";
import { SectionHeading } from "./SectionHeading";

/**
 * Takım künyesi: kurum metni, takım fotoğrafı ve tek satırlık
 * ölçülü veri tablosu (mono). Büyük sayı vitrini değil, künye.
 */
export function KunyeSection() {
  const t = useT();

  const rows = [
    { k: t(S.ana.kurulus), v: TEAM.founded },
    { k: t(S.ana.aktifUye), v: TEAM.memberCount },
    { k: t(S.ana.mezun), v: TEAM.alumniCount },
    { k: t(S.ana.birim), v: String(DEPT_KEYS.length) },
    { k: t(S.ana.platform), v: String(FLEET.length) },
  ];

  return (
    <section id="takim" aria-labelledby="takim-h" className="tile">
      <div className="wrap grid gap-10 lg:grid-cols-12 lg:gap-6">
        <div className="lg:col-span-6">
          <SectionHeading id="takim-h" title={t(S.ana.kunyeH2)} />
          <p className="mt-6 max-w-[56ch] text-[17px] leading-relaxed text-ink-2">
            {t(S.ana.kunyeMetin)}
          </p>
        </div>

        <div className="photo relative aspect-[3/2] lg:col-span-6 lg:col-start-7">
          <Image
            src="/images/gallery/05-team_walk.jpeg"
            alt={t(S.ana.kunyeAlt)}
            fill
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-cover"
          />
        </div>

        <dl className="grid grid-cols-2 sm:grid-cols-5 lg:col-span-12">
          {rows.map((r) => (
            <div
              key={r.k}
              className="border-b border-line py-5 pr-4 sm:border-b-0 sm:border-r sm:pl-5 sm:first:pl-0 sm:last:border-r-0"
            >
              <dt className="text-[13px] text-ink-3">{r.k}</dt>
              <dd className="data mt-1.5 text-[22px] text-ink">{r.v}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
