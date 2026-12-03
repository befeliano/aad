"use client";

import { BASVURU_FORMU, TEAM } from "@/lib/constants";
import { useDepartments } from "@/lib/content";
import { S, useT } from "@/lib/i18n";
import { PageIntro } from "./PageIntro";

/**
 * Gömülü Google Forms başvuru sayfası.
 *
 * Form Google tarafında barındırılıyor; cevaplar takımın form
 * hesabına düşüyor. Gömme için `?embedded=true` gerekiyor — Google
 * bu parametre olmadan kendi başlık ve altbilgisini de basıyor.
 *
 * iframe engellenirse (tarayıcı ayarı, kurumsal ağ) altındaki bağlantı
 * formu yeni sekmede açar; kimse başvuramadan kalmaz.
 */
const GOMULU_FORM = `${BASVURU_FORMU}?embedded=true`;

export function KatilIcerik() {
  const t = useT();
  const departments = useDepartments();

  return (
    <>
      {/* Başlık */}
      <section className="mx-auto max-w-7xl px-4 pb-16 pt-[calc(7rem+env(safe-area-inset-top))] sm:px-8 sm:pt-[calc(8rem+env(safe-area-inset-top))]">
        <PageIntro
          title={`${t(S.katil.baslik1)} ${t(S.katil.baslik2)}`}
          lead={t(S.katil.p1)}
        >
          <a href="#basvuru" className="btn btn-primary">
            {t(S.katil.formBaslik)}
          </a>
        </PageIntro>
        <div className="mt-10 max-w-[62ch] text-[16.5px]">
          <p className="mt-5 font-semibold text-ink">
            {t(S.katil.basarilarBaslik)}
          </p>
          <ul className="mt-2 list-disc space-y-1 pl-5 leading-relaxed text-ink-2 marker:text-accent">
            {[S.katil.basari1, S.katil.basari2, S.katil.basari3, S.katil.basari4].map(
              (achievement) => (
                <li key={t(achievement)}>
                  <strong>{t(achievement)}</strong>
                </li>
              )
            )}
          </ul>
          <p className="mt-4 leading-relaxed text-ink-2">
            {t(S.katil.p2)}
          </p>
          <p className="mt-4 leading-relaxed text-ink-2">
            {t(S.katil.p3)}
          </p>
        </div>

        {/* Alt ekipler */}
        <ul className="mt-14 grid gap-x-6 sm:grid-cols-2 lg:grid-cols-3">
          {departments.map((d) => (
            <li key={d.key} className="border-t border-line py-5">
              <h2 className="display text-2xl text-ink">{d.name}</h2>
              <p className="mt-1.5 text-[15px] leading-relaxed text-ink-2">
                {d.desc}
              </p>
            </li>
          ))}
        </ul>
      </section>

      {/* Form */}
      <section id="basvuru" className="scroll-mt-16 bg-bg-1">
        <div className="mx-auto max-w-4xl px-4 py-16 sm:px-8 sm:py-20">
          <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 className="display-tight text-5xl text-ink">
                {t(S.katil.formBaslik)}
              </h2>
              <p className="mt-2 text-[15px] text-ink-2">{t(S.katil.formAlt)}</p>
            </div>
            <a
              href={BASVURU_FORMU}
              target="_blank"
              rel="noopener"
              className="btn btn-ghost"
            >
              {t(S.katil.yeniSekme)}
            </a>
          </div>

          <div className="overflow-hidden rounded-md border border-line bg-white">
            <iframe
              src={GOMULU_FORM}
              title={`${TEAM.name} — ${t(S.katil.formBaslik)}`}
              className="h-[1100px] w-full"
              loading="lazy"
            >
              {t(S.katil.yukleniyor)}
            </iframe>
          </div>

          <p className="mt-4 text-sm text-ink-3">
            {t(S.katil.gorunmuyor1)}{" "}
            <a
              href={BASVURU_FORMU}
              target="_blank"
              rel="noopener"
              className="text-accent underline underline-offset-2"
            >
              {t(S.katil.baglanti)}
            </a>{" "}
            {t(S.katil.gorunmuyor2)}
          </p>
        </div>
      </section>
    </>
  );
}
