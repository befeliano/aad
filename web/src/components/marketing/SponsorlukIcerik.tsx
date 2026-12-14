"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { SectionHeading } from "./SectionHeading";
import { PageIntro } from "./PageIntro";
import { SPONSOR_PDF } from "./Hero";
import { ACHIEVEMENTS, TEAM, TAKIM_ISTATISTIK } from "@/lib/constants";
import { useSponsorReasons, useSponsors, useTeamLeads } from "@/lib/content";
import { S, useT } from "@/lib/i18n";

/** /sponsorluk sayfasının tamamı — sayfa yalnızca metadata için sunucuda kalır */
export function SponsorlukIcerik() {
  const t = useT();
  const reasons = useSponsorReasons();
  const sponsors = useSponsors();
  const leads = useTeamLeads();

  /* Birincilikler rank ile seçiliyor (`highlight` alanı veride yok) */
  const firsts = ACHIEVEMENTS.filter((a) => a.rank === "1").sort(
    (a, b) => Number(b.year) - Number(a.year)
  );

  const kunye = [
    { k: t(S.sponsor.birincilik), v: TAKIM_ISTATISTIK.birincilik },
    { k: t(S.sponsor.derece), v: TAKIM_ISTATISTIK.derece },
    { k: t(S.sponsor.uye), v: TAKIM_ISTATISTIK.uye },
    { k: t(S.sponsor.mezun), v: TAKIM_ISTATISTIK.mezun },
    { k: t(S.sponsor.kurulus), v: TAKIM_ISTATISTIK.kurulus },
  ];

  const gorunurluk = [
    { t: S.sponsor.gorunurluk1t, d: S.sponsor.gorunurluk1d },
    { t: S.sponsor.gorunurluk2t, d: S.sponsor.gorunurluk2d },
    { t: S.sponsor.gorunurluk3t, d: S.sponsor.gorunurluk3d },
    { t: S.sponsor.gorunurluk4t, d: S.sponsor.gorunurluk4d },
  ];

  const tiers = ([1, 2, 3] as const)
    .map((tier) => sponsors.filter((s) => s.tier === tier))
    .filter((g) => g.length > 0);

  return (
    <>
      <PageIntro title={t(S.sponsor.eyebrow)} lead={t(S.sponsor.lead)}>
        <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          <a href={SPONSOR_PDF} className="btn btn-primary" download>
            {t(S.sponsor.dosyaIndir)}
            <ArrowRight size={16} aria-hidden="true" />
          </a>
          <Link href="/iletisim" className="btn btn-secondary">
            {t(S.sponsor.gorusmeTalep)}
          </Link>
        </div>
      </PageIntro>

      {/* Künye */}
      <div className="wrap">
        <dl className="grid grid-cols-2 border-y border-line sm:grid-cols-5">
          {kunye.map((r) => (
            <div
              key={r.k}
              className="border-b border-line py-6 pr-4 sm:border-b-0 sm:border-r sm:pl-5 sm:first:pl-0 sm:last:border-r-0"
            >
              <dt className="text-[13px] text-ink-3">{r.k}</dt>
              <dd className="data mt-1.5 text-[24px] text-ink">{r.v}</dd>
            </div>
          ))}
        </dl>
      </div>

      {/* Neden katkı */}
      <section aria-labelledby="neden-h" className="section">
        <div className="wrap grid gap-12 lg:grid-cols-12 lg:gap-6">
          <div className="lg:col-span-4">
            <SectionHeading id="neden-h" title={t(S.sponsor.nedenBaslik)} lead={t(S.sponsor.nedenKicker)} />
          </div>
          <ol className="border-t border-line lg:col-span-7 lg:col-start-6">
            {reasons.map((r, i) => (
              <li
                key={r.t}
                className="grid grid-cols-[3rem_minmax(0,1fr)] gap-x-4 border-b border-line py-6"
              >
                <span className="data pt-0.5 text-[14px] text-ink-3">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3 className="text-[18px] font-semibold text-ink">{r.t}</h3>
                  <p className="mt-2 max-w-[60ch] text-[15.5px] leading-relaxed text-ink-2">
                    {r.d}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Görünürlük */}
      <section aria-labelledby="gorunurluk-h" className="section border-t border-line bg-bg-1">
        <div className="wrap grid gap-12 lg:grid-cols-12 lg:gap-6">
          <div className="lg:col-span-5">
            <SectionHeading id="gorunurluk-h" title={t(S.sponsor.gorunurlukBaslik)} />
            <dl className="mt-10 border-t border-line">
              {gorunurluk.map((g) => (
                <div key={g.t[0]} className="border-b border-line py-5">
                  <dt className="text-[17px] font-semibold text-ink">{t(g.t)}</dt>
                  <dd className="mt-1.5 text-[15px] leading-relaxed text-ink-2">{t(g.d)}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="photo relative aspect-[4/3] lg:col-span-6 lg:col-start-7 lg:aspect-auto">
            <Image
              src="/images/team/takim1.jpg"
              alt={t(S.ekip.fotoAlt)}
              fill
              sizes="(min-width: 1024px) 48vw, 100vw"
              className="object-cover"
            />
          </div>
        </div>
      </section>

      {/* Birincilikler */}
      <section aria-labelledby="birincilik-h" className="section">
        <div className="wrap grid gap-12 lg:grid-cols-12 lg:gap-6">
          <div className="lg:col-span-4">
            <SectionHeading id="birincilik-h" title={t(S.sponsor.basariSerit)} />
          </div>
          <table className="w-full border-collapse text-left lg:col-span-7 lg:col-start-6">
            <caption className="sr-only">{t(S.sponsor.basariSerit)}</caption>
            <tbody className="border-t border-line-2">
              {firsts.map((a) => (
                <tr key={a.year + a.title[0]} className="border-b border-line">
                  <td className="data w-[5rem] py-5 text-[14px] text-ink-3">{a.year}</td>
                  <td className="py-5 pr-4 text-[17px] text-ink">{t(a.title)}</td>
                  <td className="py-5 text-right text-[15px] font-semibold whitespace-nowrap text-accent">
                    {t(a.detail)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Destekçiler — kademe ve sıra constants.ts'teki SPONSORS_2025'te */}
      <section aria-labelledby="destekci-h" className="section border-t border-line">
        <div className="wrap">
          <SectionHeading id="destekci-h" title={t(S.sponsor.destekciBaslik)} lead={t(S.sponsor.destekciKicker)} />
          <div className="mt-12 border-t border-line-2">
            {tiers.map((grup) => (
              <div
                key={grup[0].tier}
                className="grid gap-4 border-b border-line py-6 lg:grid-cols-12 lg:gap-6"
              >
                <p className="text-[14px] font-semibold text-ink-2 lg:col-span-3">
                  {grup[0].role}
                </p>
                <ul
                  className={`grid gap-px bg-line lg:col-span-9 ${
                    grup[0].tier === 1
                      ? "grid-cols-1 sm:grid-cols-2"
                      : grup[0].tier === 2
                        ? "grid-cols-2 sm:grid-cols-3"
                        : "grid-cols-2 sm:grid-cols-5"
                  }`}
                >
                  {grup.map((s) => (
                    <li
                      key={s.name}
                      title={s.name}
                      className={`flex items-center justify-center bg-white px-5 ${
                        grup[0].tier === 1 ? "h-32" : grup[0].tier === 2 ? "h-24" : "h-20"
                      }`}
                    >
                      {s.logo ? (
                        <Image
                          src={s.logo}
                          alt={s.name}
                          width={grup[0].tier === 1 ? 320 : 200}
                          height={grup[0].tier === 1 ? 128 : 80}
                          className={`w-auto object-contain ${
                            grup[0].tier === 1 ? "max-h-20" : grup[0].tier === 2 ? "max-h-14" : "max-h-10"
                          }`}
                        />
                      ) : (
                        <span className="text-[17px] font-semibold text-[#111315]">{s.name}</span>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Kapanış */}
      <section aria-labelledby="kapanis-h" className="tone-dark section">
        <div className="wrap grid gap-12 lg:grid-cols-12 lg:gap-6">
          <div className="lg:col-span-6">
            <SectionHeading id="kapanis-h" title={t(S.sponsor.kapanisBaslik)} lead={t(S.sponsor.kapanisMetin)} />
            <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <a href={SPONSOR_PDF} className="btn btn-primary" download>
                {t(S.sponsor.dosyaIndir)}
                <ArrowRight size={16} aria-hidden="true" />
              </a>
              <a href={`mailto:${TEAM.email}?subject=${encodeURIComponent(t(S.sponsor.mailKonu))}`} className="btn btn-secondary">
                {TEAM.email}
              </a>
            </div>
          </div>
          <dl className="border-t border-line-2 lg:col-span-4 lg:col-start-9">
            {leads.map((l) => (
              <div key={l.name} className="border-b border-line py-4">
                <dt className="text-[13px] text-ink-3">{l.role}</dt>
                <dd className="mt-1 text-[16px] font-semibold text-ink">
                  {l.name}
                  {l.email && (
                    <a href={`mailto:${l.email}`} className="data mt-1 block text-[13.5px] font-normal break-all text-ink-2">
                      <span className="link">{l.email}</span>
                    </a>
                  )}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
    </>
  );
}
