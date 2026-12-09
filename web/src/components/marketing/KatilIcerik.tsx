"use client";

import { ArrowUpRight } from "lucide-react";
import { BASVURU_FORMU, TEAM } from "@/lib/constants";
import { useDepartments } from "@/lib/content";
import { S, useT } from "@/lib/i18n";
import { PageIntro } from "./PageIntro";
import { SectionHeading } from "./SectionHeading";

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
      <PageIntro title={`${t(S.katil.baslik1)} ${t(S.katil.baslik2).toLocaleLowerCase("tr")}`} lead={t(S.katil.p1)}>
        <a href="#basvuru" className="btn btn-primary mt-9">
          {t(S.katil.formBaslik)}
        </a>
      </PageIntro>

      <section aria-labelledby="katil-bilgi-h" className="section border-t border-line">
        <div className="wrap grid gap-12 lg:grid-cols-12 lg:gap-6">
          <div className="lg:col-span-5">
            <h2 id="katil-bilgi-h" className="text-[18px] font-semibold text-ink">
              {t(S.katil.basarilarBaslik).replace(/;$/, "")}
            </h2>
            <ul className="mt-4 border-t border-line">
              {[S.katil.basari1, S.katil.basari2, S.katil.basari3, S.katil.basari4].map((a) => (
                <li key={a[0]} className="border-b border-line py-3 text-[15.5px] text-ink">
                  {t(a)}
                </li>
              ))}
            </ul>
            <p className="mt-8 max-w-[58ch] text-[15.5px] leading-relaxed text-ink-2">{t(S.katil.p2)}</p>
            <p className="mt-4 max-w-[58ch] text-[15.5px] leading-relaxed text-ink-2">{t(S.katil.p3)}</p>
          </div>

          <ul className="border-t border-line lg:col-span-6 lg:col-start-7">
            {departments.map((d) => (
              <li key={d.key} className="border-b border-line py-5">
                <h3 className="text-[18px] font-semibold text-ink">{d.name}</h3>
                <p className="mt-1.5 text-[15px] leading-relaxed text-ink-2">{d.desc}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="basvuru" aria-labelledby="basvuru-h" className="section border-t border-line bg-bg-1">
        <div className="wrap grid gap-10 lg:grid-cols-12 lg:gap-6">
          <div className="lg:col-span-4">
            <SectionHeading id="basvuru-h" title={t(S.katil.formBaslik)} lead={t(S.katil.formAlt)} />
            <a
              href={BASVURU_FORMU}
              target="_blank"
              rel="noopener"
              className="btn btn-secondary mt-8"
            >
              {t(S.katil.yeniSekme)}
              <ArrowUpRight size={16} aria-hidden="true" />
            </a>
          </div>

          <div className="lg:col-span-8">
            <div className="border border-line bg-white">
              <iframe
                src={GOMULU_FORM}
                title={`${TEAM.name} — ${t(S.katil.formBaslik)}`}
                className="h-[1100px] w-full"
                loading="lazy"
              >
                {t(S.katil.yukleniyor)}
              </iframe>
            </div>
            <p className="mt-4 text-[14px] text-ink-3">
              {t(S.katil.gorunmuyor1)}{" "}
              <a href={BASVURU_FORMU} target="_blank" rel="noopener" className="text-ink underline underline-offset-4">
                {t(S.katil.baglanti)}
              </a>{" "}
              {t(S.katil.gorunmuyor2)}
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
