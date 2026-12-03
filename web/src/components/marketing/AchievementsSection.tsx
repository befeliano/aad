"use client";

import { useAchievements } from "@/lib/content";
import { S, useT } from "@/lib/i18n";
import { SectionHeading } from "./SectionHeading";

/**
 * Başarılar — uçuş defteri gibi satır satır.
 * Yıl solda bir kez yazılır, o yılın dereceleri altında sıralanır.
 * Birincilikler gün batımı rengiyle, kalanlar sade.
 */
function sira(rank: string) {
  const n = Number(String(rank).replace(/\D/g, ""));
  return n > 0 ? n : 99;
}

export function AchievementsSection() {
  const t = useT();
  const achievements = useAchievements();

  const yillar = Object.entries(
    achievements.reduce<Record<string, typeof achievements>>((acc, a) => {
      (acc[a.year] ||= []).push(a);
      return acc;
    }, {})
  )
    .sort((a, b) => Number(b[0]) - Number(a[0]))
    .map(([yil, liste]) => [yil, [...liste].sort((a, b) => sira(a.rank) - sira(b.rank))] as const);

  return (
    <section id="basarilar" className="scroll-mt-20 bg-bg-1">
      <div className="mx-auto max-w-7xl px-4 py-20 sm:px-8 sm:py-28">
        <SectionHeading
          title={t(S.basarilar.baslik)}
          kicker={t(S.basarilar.kicker)}
        />

        <ol className="mt-12">
          {yillar.map(([yil, liste]) => (
            <li
              key={yil}
              className="grid gap-x-8 border-b border-line py-5 first:pt-0 sm:grid-cols-[7rem_1fr] sm:py-6"
            >
              <span className="display tabular text-3xl text-ink-3 sm:text-4xl">
                {yil}
              </span>
              <ul className="mt-2 sm:mt-1">
                {liste.map((a) => {
                  const birinci = sira(a.rank) === 1;
                  return (
                    <li
                      key={`${a.title[0]}-${a.detail[0]}`}
                      className="flex flex-col gap-0.5 py-1.5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6"
                    >
                      <span className="text-[17px] font-semibold leading-snug text-ink">
                        {t(a.title)}
                      </span>
                      <span
                        className={`shrink-0 text-[15px] sm:text-right ${
                          birinci ? "font-bold text-sun" : "text-ink-2"
                        }`}
                      >
                        {t(a.detail)}
                      </span>
                    </li>
                  );
                })}
              </ul>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
