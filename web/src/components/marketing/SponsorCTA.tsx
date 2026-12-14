"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { useSponsors } from "@/lib/content";
import { S, useT } from "@/lib/i18n";
import { SPONSOR_PDF } from "./Hero";
import { SectionHeading } from "./SectionHeading";

/**
 * Sponsorluk kapanışı — antrasit bant. Tek birincil eylem (dosya),
 * bir ikincil (görüşme). Destekçi logoları tek renkli bir satırda.
 */
export function SponsorCTA() {
  const t = useT();
  const sponsors = useSponsors();

  return (
    <section
      id="sponsorluk"
      aria-labelledby="sponsorluk-h"
      className="tone-dark tile"
    >
      <div className="wrap grid gap-10 lg:grid-cols-12 lg:gap-x-6 lg:gap-y-12">
        <div className="lg:col-span-6">
          <SectionHeading id="sponsorluk-h" title={t(S.ana.sponsorH2)} lead={t(S.sponsor.lead)} />
          <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <a href={SPONSOR_PDF} className="btn btn-primary" download>
              {t(S.sponsor.dosyaIndir)}
              <ArrowRight size={16} aria-hidden="true" />
            </a>
            <Link href="/iletisim" className="btn btn-secondary">
              {t(S.ana.gorusme)}
            </Link>
          </div>
        </div>

        <div className="photo relative aspect-[16/10] lg:col-span-6 lg:col-start-7">
          <Image
            src="/images/fleet/golge.jpeg"
            alt={t(S.ana.sponsorAlt)}
            fill
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-cover"
          />
        </div>

        <div className="lg:col-span-12">
          <p className="text-[14px] font-semibold text-ink-2">
            {t(S.ana.destekciler)}
          </p>
          {/* Logolar kendi renklerinde, beyaz plakada — bazıları beyaz zeminli JPG */}
          <ul className="mt-5 grid grid-cols-2 gap-px bg-line sm:grid-cols-4 lg:grid-cols-8">
            {sponsors.filter((s) => s.logo).map((s) => (
              <li
                key={s.name}
                title={`${s.name} · ${s.role}`}
                className="flex h-20 items-center justify-center bg-white px-4"
              >
                <Image
                  src={s.logo as string}
                  alt={s.name}
                  width={120}
                  height={48}
                  className="h-12 w-auto max-w-[80%] object-contain"
                />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
