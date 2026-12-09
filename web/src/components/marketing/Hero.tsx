"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { TEAM, TAKIM_ISTATISTIK } from "@/lib/constants";
import { S, useT } from "@/lib/i18n";

export const SPONSOR_PDF = "/anatolia-aero-design-sponsorluk-dosyasi.pdf";

/**
 * Hero: üst satırda başlık (sol) ve açıklama + eylemler (sağ),
 * altında ekranın altına kadar inen gerçek bir saha fotoğrafı.
 * Fotoğrafın üstünde yazı yok; sayfa açılışında bir kez girer.
 */
export function Hero() {
  const t = useT();

  return (
    <section
      aria-labelledby="hero-h"
      className="flex min-h-svh flex-col pt-[calc(var(--header-h)+env(safe-area-inset-top))]"
    >
      <div className="wrap flex flex-1 flex-col pb-6 sm:pb-8 lg:pb-10">
      <div className="grid gap-6 pt-6 pb-6 sm:gap-8 sm:pt-14 sm:pb-10 lg:grid-cols-12 lg:items-start lg:gap-6">
        <div data-enter className="lg:col-span-6">
          <h1 id="hero-h" className="h1 text-ink">
            {t(S.ana.h1)}
          </h1>
          <p
            className="data mt-5 flex flex-wrap gap-x-5 gap-y-1 text-[13px] text-ink-2 sm:mt-6"
            style={{ "--i": 1 } as React.CSSProperties}
          >
            <span>
              {t(S.ana.kurulus)} {TEAM.founded}
            </span>
            <span>
              {TAKIM_ISTATISTIK.uye} {t(S.ana.aktifUye).toLowerCase()}
            </span>
            <span>
              {TAKIM_ISTATISTIK.mezun} {t(S.ana.mezun).toLowerCase()}
            </span>
            <span className="text-ink">{t(S.ana.savasanIha2022)}</span>
          </p>
        </div>

        <div data-enter className="lg:col-span-5 lg:col-start-7">
          <p className="text-[16px] leading-relaxed text-ink-2 sm:text-[17px]">
            {t(S.ana.lead)}
          </p>
          <div
            className="mt-6 flex flex-col gap-3 sm:mt-7 sm:flex-row sm:flex-wrap"
            style={{ "--i": 2 } as React.CSSProperties}
          >
            <a href={SPONSOR_PDF} className="btn btn-primary" download>
              {t(S.sponsor.dosyaIndir)}
              <ArrowRight size={16} aria-hidden="true" />
            </a>
            <Link href="/filo" className="btn btn-secondary">
              {t(S.ana.filoyuIncele)}
            </Link>
          </div>
        </div>
      </div>

      {/* Fotoğraf: kap çizgileri içinde, kare köşe, katlama çizgisine kadar */}
      <div className="relative min-h-[180px] flex-1 bg-bg-2 sm:min-h-[260px]">
        <Image
          src="/images/gallery/06-pistte-hazirlik.jpg"
          alt={t(S.ana.heroAlt)}
          fill
          priority
          sizes="(min-width: 1360px) 1280px, 100vw"
          className="object-cover"
          style={{ objectPosition: "50% 34%" }}
        />
      </div>
      </div>
    </section>
  );
}
