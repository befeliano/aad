"use client";

import Link from "next/link";
import Image from "next/image";
import {
  FileText,
  Plane,
  Shirt,
  Megaphone,
  Presentation,
} from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "./SectionHeading";
import { PageIntro } from "./PageIntro";
import { ACHIEVEMENTS, TEAM, TAKIM_ISTATISTIK } from "@/lib/constants";
import {
  useSponsorReasons,
  useSponsors,
  useTeamLeads,
} from "@/lib/content";
import { S, useT } from "@/lib/i18n";

/** Sponsor kademelerinin görünümü — 1 en büyük */
const SPONSOR_KADEME = {
  1: {
    izgara: "grid-cols-1",
    bosluk: "py-12",
    plaka: "h-32 max-w-xl",
    logo: "max-h-24",
    en: 420,
    boy: 168,
  },
  2: {
    izgara: "grid-cols-1 sm:grid-cols-2",
    bosluk: "py-10",
    plaka: "h-24",
    logo: "max-h-16",
    en: 260,
    boy: 104,
  },
  3: {
    izgara: "grid-cols-2 sm:grid-cols-3 lg:grid-cols-5",
    bosluk: "py-7",
    plaka: "h-14",
    logo: "max-h-9",
    en: 150,
    boy: 60,
  },
} as const;

/** /sponsorluk sayfasının tamamı — sayfa yalnızca metadata için sunucuda kalır */
export function SponsorlukIcerik() {
  const t = useT();
  const reasons = useSponsorReasons();
  const sponsors = useSponsors();
  const leads = useTeamLeads();

  /* Şampiyonluklar. `highlight` alanı artık veride hiç set edilmiyor —
     eskiden onunla süzülüyordu ve bu şerit sessizce boş kalıyordu.
     Birincilikler rank ile seçiliyor. */
  const topAchievements = ACHIEVEMENTS.filter((a) => a.rank === "1");

  const reach = [
    { num: TAKIM_ISTATISTIK.birincilik, label: t(S.sponsor.birincilik) },
    { num: TAKIM_ISTATISTIK.derece, label: t(S.sponsor.derece) },
    { num: TAKIM_ISTATISTIK.uye, label: t(S.sponsor.uye) },
    { num: TAKIM_ISTATISTIK.mezun, label: t(S.sponsor.mezun) },
    { num: TAKIM_ISTATISTIK.kurulus, label: t(S.sponsor.kurulus) },
  ];

  const gorunurluk = [
    {
      Icon: Plane,
      baslik: t(S.sponsor.gorunurluk1t),
      metin: t(S.sponsor.gorunurluk1d),
    },
    {
      Icon: Shirt,
      baslik: t(S.sponsor.gorunurluk2t),
      metin: t(S.sponsor.gorunurluk2d),
    },
    {
      Icon: Megaphone,
      baslik: t(S.sponsor.gorunurluk3t),
      metin: t(S.sponsor.gorunurluk3d),
    },
    {
      Icon: Presentation,
      baslik: t(S.sponsor.gorunurluk4t),
      metin: t(S.sponsor.gorunurluk4d),
    },
  ];

  return (
    <>
      {/* Açılış */}
      <section className="mx-auto max-w-7xl px-4 pb-14 pt-[calc(7rem+env(safe-area-inset-top))] sm:px-8 sm:pb-20 sm:pt-[calc(8rem+env(safe-area-inset-top))]">
        <PageIntro
          title={`${t(S.sponsor.baslik1)} ${t(S.sponsor.baslik2)}`}
          lead={t(S.sponsor.lead)}
        >
          <Link href="/iletisim" className="btn btn-primary">
            {t(S.sponsor.gorusmeTalep)}
          </Link>
          <a
            href={`mailto:${TEAM.email}?subject=${encodeURIComponent(
              t(S.sponsor.mailKonu)
            )}`}
            className="btn btn-ghost"
          >
            {t(S.sponsor.dosyaIste)}
          </a>
        </PageIntro>
      </section>

      {/* Rakamlar */}
      <section className="bg-hull">
        <dl className="mx-auto grid max-w-7xl grid-cols-2 px-4 sm:grid-cols-5 sm:px-8">
          {reach.map((r, i) => (
            <div
              key={r.label}
              className={`flex flex-col-reverse justify-end border-hull-line py-6 sm:border-l sm:py-8 sm:pl-5 sm:first:border-l-0 sm:first:pl-0 ${
                i === reach.length - 1 ? "col-span-2 sm:col-span-1" : ""
              }`}
            >
              <dt className="mt-1 text-sm text-hull-ink-2">{r.label}</dt>
              <dd className="display tabular text-4xl text-hull-ink sm:text-5xl">
                {r.num}
              </dd>
            </div>
          ))}
        </dl>
      </section>

      {/* Neden katkı */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-8 sm:py-24">
        <SectionHeading
          title={t(S.sponsor.nedenBaslik)}
          kicker={t(S.sponsor.nedenKicker)}
        />
        <div className="mt-12 grid gap-x-6 gap-y-8 md:grid-cols-2 lg:grid-cols-5">
          {reasons.map((r, i) => (
            <Reveal key={r.t} delay={i * 70}>
              <article className="h-full border-t border-line pt-5">
                <h3 className="text-lg font-bold text-ink">{r.t}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-ink-2">
                  {r.d}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Görünürlük */}
      <section className="bg-bg-1">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-8 sm:py-24">
          <SectionHeading
            title={t(S.sponsor.gorunurlukBaslik)}
            kicker={t(S.sponsor.gorunurlukKicker)}
          />

          <div className="mt-12 grid gap-x-6 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
            {gorunurluk.map(({ Icon, baslik, metin }, i) => (
              <Reveal key={baslik} delay={i * 70}>
                <article className="h-full border-t border-line pt-5">
                  <h3 className="flex items-center gap-2.5 text-lg font-bold text-ink">
                    <Icon size={19} className="shrink-0 text-accent" aria-hidden="true" />
                    {baslik}
                  </h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-ink-2">
                    {metin}
                  </p>
                </article>
              </Reveal>
            ))}
          </div>

        </div>
      </section>

      {/* Birincilikler */}
      <section className="bg-bg-1">
        <div className="mx-auto max-w-7xl px-4 pb-20 sm:px-8 sm:pb-24">
          <h2 className="text-lg font-bold text-ink">{t(S.sponsor.basariSerit)}</h2>
          <ul className="mt-6 grid gap-x-6 gap-y-6 md:grid-cols-3">
            {topAchievements.map((a) => (
              <li key={a.year + a.title[0]} className="border-t-2 border-sun pt-4">
                <div className="display tabular text-5xl text-ink">{a.year}</div>
                <div className="mt-2 text-[17px] font-semibold text-ink">
                  {t(a.title)}
                </div>
                <div className="mt-0.5 font-bold text-sun">{t(a.detail)}</div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Destekçiler */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-8 sm:py-24">
        <SectionHeading
          title={t(S.sponsor.destekciBaslik)}
          kicker={t(S.sponsor.destekciKicker)}
        />
        {/* Kademe kademe: ana sponsor en üstte ve en büyük, destekçiler en
            altta ve küçük. Kademe ve sıra constants.ts'teki SPONSORS_2025'te. */}
        <div className="mt-14 space-y-4">
          {([1, 2, 3] as const).map((tier) => {
            const grup = sponsors.filter((s) => s.tier === tier);
            if (grup.length === 0) return null;
            const kademe = SPONSOR_KADEME[tier];
            return (
              <div
                key={tier}
                className={`grid gap-px overflow-hidden rounded-2xl border border-line bg-line ${kademe.izgara}`}
              >
                {grup.map((s) => (
                  <div
                    key={s.name}
                    className={`flex flex-col items-center justify-center gap-3 bg-bg-1 px-5 ${kademe.bosluk}`}
                  >
                    {s.logo ? (
                      /* Logolar çoğunlukla koyu renkli ve saydam zeminli; karanlık
                         temada kaybolmasınlar diye beyaz bir plakaya oturuyorlar. */
                      <span
                        className={`flex w-full items-center justify-center rounded-xl bg-white px-4 ${kademe.plaka}`}
                      >
                        <Image
                          src={s.logo}
                          alt={s.name}
                          width={kademe.en}
                          height={kademe.boy}
                          className={`w-auto object-contain ${kademe.logo}`}
                        />
                      </span>
                    ) : (
                      <span className="display text-xl text-ink-2">{s.name}</span>
                    )}
                    <span className="text-sm text-ink-3">{s.role}</span>
                  </div>
                ))}
              </div>
            );
          })}
        </div>
      </section>

      {/* İletişim */}
      <section className="mx-auto max-w-7xl px-4 pb-24 sm:px-8">
        <Reveal>
          <div className="grid gap-8 rounded-md bg-hull p-6 text-hull-ink sm:p-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
            <h2 className="display-tight text-5xl text-white sm:text-6xl">
              {t(S.sponsor.kapanisBaslik)}
            </h2>
            <p className="mt-4 max-w-[48ch] text-[16.5px] leading-relaxed text-hull-ink-2">
              {t(S.sponsor.kapanisMetin)}
            </p>
            <div className="mt-7 flex flex-wrap gap-2.5">
              <a
                href="/anatolia-aero-design-sponsorluk-dosyasi.pdf"
                target="_blank"
                rel="noopener"
                className="btn btn-primary"
              >
                <FileText size={16} />
                {t(S.sponsor.dosyaIndir)}
              </a>
              <a
                href={`mailto:${TEAM.email}`}
                className="btn btn-light break-all"
              >
                {TEAM.email}
              </a>
            </div>
            </div>
            <div className="grid content-start gap-5 border-t border-hull-line pt-6 lg:col-span-5 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-1">
              {leads.map((l) => (
                <div key={l.name}>
                  <div className="font-semibold text-white">{l.name}</div>
                  <div className="text-sm text-hull-ink-2">{l.role}</div>
                  {l.email && (
                    <a
                      href={`mailto:${l.email}`}
                      className="mt-1 block break-all text-sm text-white underline-offset-4 hover:underline"
                    >
                      {l.email}
                    </a>
                  )}
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </section>
    </>
  );
}
