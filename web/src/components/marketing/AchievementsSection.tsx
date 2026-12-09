"use client";

import Image from "next/image";
import { useAchievements } from "@/lib/content";
import { S, useT } from "@/lib/i18n";
import { SectionHeading } from "./SectionHeading";

/**
 * Yarışma sicili: defter biçiminde tablo. Yıl mono, birincilikler
 * kırmızı — sayfadaki kırmızının en anlamlı kullanımı.
 */
export function AchievementsSection() {
  const t = useT();
  const list = [...useAchievements()].sort(
    (a, b) => Number(b.year) - Number(a.year)
  );

  return (
    <section
      id="basarilar"
      aria-labelledby="basarilar-h"
      className="tile bg-bg-1"
    >
      <div className="wrap grid gap-12 lg:grid-cols-12 lg:gap-6">
        <div className="lg:col-span-6">
          <div>
            <SectionHeading id="basarilar-h" title={t(S.ana.sicilH2)} lead={t(S.ana.sicilLead)} />
            <div className="photo relative mt-8 aspect-[4/3] lg:aspect-[6/5] lg:max-h-[min(523px,calc(100svh-var(--padt)-var(--padb)-170px))]">
              <Image
                src="/images/achievements/odul-toreni.jpg"
                alt={t(S.ana.odulAlt)}
                fill
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>

        <div className="lg:col-span-6 lg:col-start-7">
          <table className="w-full border-collapse text-left">
            <caption className="sr-only">{t(S.ana.sicilH2)}</caption>
            <thead>
              <tr className="border-b border-line-2 text-[13px] text-ink-3">
                <th scope="col" className="w-[4.5rem] py-2 font-medium">
                  {t(S.ana.yil)}
                </th>
                <th scope="col" className="py-2 font-medium">
                  {t(S.ana.yarisma)}
                </th>
                <th scope="col" className="py-2 text-right font-medium">
                  {t(S.ana.derece)}
                </th>
              </tr>
            </thead>
            <tbody>
              {list.map((a) => {
                const first = String(a.rank).replace(/\D/g, "") === "1";
                return (
                  <tr
                    key={`${a.year}-${a.title[0]}-${a.detail[0]}`}
                    className="border-b border-line align-baseline"
                  >
                    <td className="data py-2 text-[13.5px] text-ink-3">{a.year}</td>
                    <td className="py-2 pr-4 text-[15px] text-ink">{t(a.title)}</td>
                    <td
                      className={`py-2 text-right text-[14px] whitespace-nowrap ${
                        first ? "font-semibold text-accent" : "text-ink-2"
                      }`}
                    >
                      {t(a.detail)}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
