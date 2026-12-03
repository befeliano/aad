"use client";

import { useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { BASVURU_FORMU, TAKIM_ISTATISTIK } from "@/lib/constants";
import { S, useT } from "@/lib/i18n";

/**
 * Ana sayfa açılışı.
 *
 * Kadraj yok: takımın kendi uçuş fotoğrafı ekranın tamamını kaplıyor,
 * başlık gövdeye yazılmış tescil yazısı gibi sol altta duruyor. Altındaki
 * lacivert şerit uçağın künye plakası — takımın rakamları orada.
 * Sayfadaki tek kendiliğinden hareket başlığın açılışta yükselmesi.
 */
export interface HeroMedia {
  type: "video" | "image";
  src?: string;
  srcLight?: string;
  srcDark?: string;
}

export function HeroScroll({ media }: { media?: HeroMedia | null }) {
  const t = useT();
  const ref = useRef<HTMLElement>(null);
  const azHareket = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  // Fotoğraf sayfadan biraz yavaş kayar — yalnızca transform, boyama yok
  const fotoY = useTransform(scrollYProgress, [0, 1], ["0%", azHareket ? "0%" : "18%"]);

  const alt = `Anatolia Aero Design — ${t(S.hero.gorselAlt)}`;

  return (
    <section ref={ref} className="relative isolate bg-hull">
      <div className="relative flex min-h-[100svh] flex-col justify-end overflow-hidden">
        <motion.div
          style={{ y: fotoY }}
          className="absolute inset-0 -z-10 will-change-transform"
        >
          {media?.type === "video" && media.src ? (
            <video
              src={media.src}
              autoPlay
              muted
              loop
              playsInline
              preload="metadata"
              className="absolute inset-0 size-full object-cover"
            />
          ) : media?.srcLight && media.srcDark ? (
            <>
              <Image
                src={media.srcLight}
                alt={alt}
                fill
                priority
                sizes="100vw"
                className="object-cover object-[50%_40%]"
                style={{ opacity: "var(--hero-light-op)" }}
              />
              <Image
                src={media.srcDark}
                alt={alt}
                fill
                priority
                sizes="100vw"
                className="object-cover object-[50%_40%]"
                style={{ opacity: "var(--hero-dark-op)" }}
              />
            </>
          ) : media?.src ? (
            <Image
              src={media.src}
              alt={alt}
              fill
              priority
              sizes="100vw"
              className="object-cover"
            />
          ) : null}
        </motion.div>

        {/* Okunurluk: üstte menü için, sol altta başlık için lacivert perde */}
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10"
          style={{
            background:
              "linear-gradient(180deg, rgba(8,15,32,0.55) 0%, rgba(8,15,32,0) 22%), linear-gradient(20deg, rgba(8,15,32,0.88) 0%, rgba(8,15,32,0.55) 38%, rgba(8,15,32,0) 68%)",
          }}
        />

        <div className="mx-auto w-full max-w-7xl px-4 pb-10 pt-28 sm:px-8 sm:pb-14">
          <h1
            className="display-tight hero-rise max-w-[12ch] text-white"
            style={{ fontSize: "clamp(3.4rem, 13vw, 10.5rem)" }}
          >
            {t(S.hero.baslik1)} {t(S.hero.baslik2)}
          </h1>

          <div className="mt-6 flex flex-col gap-6 sm:mt-8 lg:flex-row lg:items-end lg:justify-between">
            <p className="max-w-[46ch] text-[17px] leading-relaxed text-white/85 sm:text-lg">
              {t(S.hero.lead)}
            </p>
            <div className="flex flex-wrap gap-2.5">
              <Link href="/sponsorluk" className="btn btn-primary">
                {t(S.hero.sponsorOl)}
              </Link>
              <a
                href={BASVURU_FORMU}
                target="_blank"
                rel="noopener"
                className="btn btn-light"
              >
                {t(S.hero.takimaKatil)}
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Künye plakası */}
      <div className="border-t border-hull-line">
        <dl className="mx-auto grid max-w-7xl grid-cols-2 px-4 sm:grid-cols-5 sm:px-8">
          <Plaka num={TAKIM_ISTATISTIK.birincilik} label={t(S.hero.birincilik)} />
          <Plaka num={TAKIM_ISTATISTIK.derece} label={t(S.hero.derece)} />
          <Plaka num={TAKIM_ISTATISTIK.uye} label={t(S.hero.uye)} />
          <Plaka num={TAKIM_ISTATISTIK.mezun} label={t(S.hero.mezun)} />
          <Plaka
            num={TAKIM_ISTATISTIK.kurulus}
            label={t(S.hero.kurulusYili)}
            className="col-span-2 sm:col-span-1"
          />
        </dl>
      </div>
    </section>
  );
}

function Plaka({
  num,
  label,
  className = "",
}: {
  num: string;
  label: string;
  className?: string;
}) {
  return (
    <div
      className={`flex items-baseline gap-3 border-hull-line py-4 sm:block sm:border-l sm:py-6 sm:pl-5 sm:first:border-l-0 sm:first:pl-0 ${className}`}
    >
      <dt className="sr-only">{label}</dt>
      <dd className="display tabular text-3xl text-hull-ink sm:text-4xl">{num}</dd>
      <dd aria-hidden="true" className="text-sm text-hull-ink-2 sm:mt-1">
        {label}
      </dd>
    </div>
  );
}
