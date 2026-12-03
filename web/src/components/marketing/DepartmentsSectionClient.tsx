"use client";

import Image from "next/image";
import { TEAM } from "@/lib/constants";
import { useAdvisors, useDepartments } from "@/lib/content";
import { S, useT } from "@/lib/i18n";
import { SectionHeading } from "./SectionHeading";

/** Ekip bölümünün gövdesi — fotoğraf yolları sunucudan geliyor. */
export function DepartmentsSectionClient({ photos }: { photos: string[] }) {
  const t = useT();
  const departments = useDepartments();
  const advisors = useAdvisors();

  return (
    <section
      id="departmanlar"
      className="relative mx-auto max-w-7xl scroll-mt-20 px-4 py-20 sm:px-8 sm:py-28"
    >
      <SectionHeading title={t(S.ekip.baslik)} kicker={t(S.ekip.kicker)} />

      {/* Ekip fotoğrafları — public/images/team/takim1.jpg, takim2.jpg … */}
      {photos.length > 0 && (
        <div
          className={`mt-12 grid gap-3 ${
            photos.length === 1 ? "" : "sm:grid-cols-[1.4fr_1fr]"
          }`}
        >
          {photos.slice(0, 2).map((src, i) => (
            <div
              key={src}
              className="relative aspect-[4/3] overflow-hidden rounded-md bg-bg-2 sm:aspect-auto sm:min-h-[340px]"
            >
              <Image
                src={src}
                alt={`${t(S.ekip.fotoAlt)} ${i + 1}`}
                fill
                sizes="(max-width: 640px) 100vw, 60vw"
                className="object-cover"
              />
            </div>
          ))}
        </div>
      )}

      <p className="mt-4 text-[15px] text-ink-3">
        {TEAM.memberCount} {t(S.ekip.aktifUye).toLocaleLowerCase()},{" "}
        {TEAM.alumniCount} {t(S.ekip.mezun).toLocaleLowerCase()}.{" "}
        {t(S.ekip.mezunNot)}
      </p>

      {/* Birimler */}
      <ul className="mt-14 grid gap-x-10 sm:grid-cols-2">
        {departments.map((d) => (
          <li key={d.key} className="border-t border-line py-6">
            <div className="flex items-baseline justify-between gap-4">
              <h3 className="display text-3xl text-ink">{d.name}</h3>
              {d.short && (
                <span lang="en" className="text-sm text-ink-3">
                  {d.short}
                </span>
              )}
            </div>
            <p className="mt-2 max-w-[56ch] text-[15.5px] leading-relaxed text-ink-2">
              {d.desc}
            </p>
            {d.detail && (
              <p className="mt-2 max-w-[56ch] text-sm leading-relaxed text-ink-3">
                {d.detail}
              </p>
            )}
          </li>
        ))}
      </ul>

      {/* Danışmanlar */}
      <div className="mt-10 grid gap-4 rounded-md bg-bg-1 p-6 sm:p-8 lg:grid-cols-12">
        <h3 className="text-[17px] font-semibold text-ink lg:col-span-4">
          {t(S.ekip.danismanlar)}
        </h3>
        <ul className="grid gap-4 sm:grid-cols-3 lg:col-span-8">
          {advisors.map((a) => (
            <li key={a.name}>
              <div className="font-semibold text-ink">{a.name}</div>
              <div className="mt-0.5 text-sm text-ink-3">{a.role}</div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
