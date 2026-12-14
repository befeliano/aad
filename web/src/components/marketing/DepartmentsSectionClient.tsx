"use client";

import { useState } from "react";
import Image from "next/image";
import { useAdvisors, useDepartments } from "@/lib/content";
import { S, useT } from "@/lib/i18n";
import { SectionHeading } from "./SectionHeading";

/** Her birimin yanında değişen saha/üretim fotoğrafı */
const PHOTOS: Record<string, string> = {
  yazilim: "/images/gallery/02-gcs.jpeg",
  tasarim: "/images/fleet/anzu.png",
  yapisal: "/images/gallery/02-shadows.jpeg",
  aviyonik: "/images/gallery/11-cadir-calisma.jpg",
  kompozit: "/images/fleet/tardis.jpeg",
  sponsorluk: "/images/gallery/06-yarisma-ekip.jpg",
};

/**
 * Birimler: dizin listesi. Her satır adını ve görevini her zaman
 * gösterir; satırın üzerine gelince (veya odaklanınca) yandaki
 * kadrajda o birimin fotoğrafı açılır.
 */
export function DepartmentsSectionClient() {
  const t = useT();
  const departments = useDepartments();
  const advisors = useAdvisors();
  const [active, setActive] = useState(departments[0]?.key ?? "");

  return (
    <section
      id="departmanlar"
      aria-labelledby="departmanlar-h"
      className="tile bg-bg-1"
    >
      <div className="wrap grid gap-10 lg:grid-cols-12 lg:gap-6">
        <div className="lg:col-span-6">
          <SectionHeading id="departmanlar-h" title={t(S.ana.birimH2)} />

          <ul className="mt-8 border-t border-line">
            {departments.map((d) => {
              const on = d.key === active;
              return (
                <li
                  key={d.key}
                  onMouseEnter={() => setActive(d.key)}
                  className="grid grid-cols-[minmax(0,1fr)_1.5rem] gap-x-4 border-b border-line py-3.5"
                >
                  <div>
                    <h3
                      className={`text-[18px] font-semibold transition-colors ${
                        on ? "text-ink" : "text-ink-2"
                      }`}
                    >
                      {d.name}
                    </h3>
                    <p className="mt-1 max-w-[60ch] text-[15px] leading-relaxed text-ink-2">
                      {d.desc}
                    </p>
                  </div>
                  <span
                    aria-hidden="true"
                    className={`mt-3 h-[2px] w-6 transition-colors ${
                      on ? "bg-accent" : "bg-transparent"
                    }`}
                  />
                </li>
              );
            })}
          </ul>
        </div>

        <div className="lg:col-span-6 lg:col-start-7">
          {/* Kadraj: etkin birimin fotoğrafı */}
          <div className="relative aspect-[16/10] overflow-hidden bg-bg-2 lg:aspect-[4/3]">
            {departments.map((d) =>
              PHOTOS[d.key] ? (
                <div
                  key={d.key}
                  aria-hidden={d.key !== active}
                  className={`absolute inset-0 transition-opacity duration-500 ${
                    d.key === active ? "opacity-100" : "opacity-0"
                  }`}
                >
                  <Image
                    src={PHOTOS[d.key]}
                    alt={d.name}
                    fill
                    sizes="(min-width: 1024px) 50vw, 100vw"
                    className="object-cover"
                  />
                </div>
              ) : null
            )}
          </div>

          <div className="mt-8">
            <p className="text-[14px] font-semibold text-ink-2">
              {t(S.ana.danismanlar)}
            </p>
            <ul className="mt-3 border-t border-line">
              {advisors.map((a) => (
                <li
                  key={a.name}
                  className="grid grid-cols-[minmax(0,1fr)_auto] gap-4 border-b border-line py-2.5 text-[15px]"
                >
                  <span className="text-ink">{a.name}</span>
                  <span className="text-right text-ink-3">{a.role}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
