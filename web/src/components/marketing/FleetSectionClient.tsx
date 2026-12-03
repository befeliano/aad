"use client";

import Link from "next/link";
import { useFleet } from "@/lib/content";
import { S, useT } from "@/lib/i18n";
import { AircraftSprite } from "./AircraftSprite";
import { SectionHeading } from "./SectionHeading";

/**
 * Ana sayfadaki filo bölümünün metin gövdesi.
 *
 * Görsel yolları sunucuda (FleetSection) dosya sisteminden okunup
 * prop olarak geliyor; burada yalnızca dile bağlı içerik var.
 */
export function FleetSectionClient({
  images,
}: {
  images: Record<string, string | null>;
}) {
  const t = useT();
  const fleet = useFleet();

  return (
    <section
      id="filo"
      className="relative mx-auto max-w-7xl scroll-mt-20 px-4 py-20 sm:px-8 sm:py-28"
    >
      <SectionHeading title={t(S.filo.baslik)} kicker={t(S.filo.kicker)} />

      <div className="mt-8 grid gap-6 lg:grid-cols-12 lg:gap-8">
        <div className="max-w-[62ch] space-y-4 text-[16.5px] leading-relaxed text-ink-2 lg:col-span-7">
          <p>{t(S.filo.tanim1)}</p>
          <p>{t(S.filo.tanim2)}</p>
        </div>
        <div className="lg:col-span-5 lg:pt-1">
          <Link href="/filo" className="btn btn-ghost">
            {t(S.filo.tumFilo)}
          </Link>
        </div>
      </div>

      {/* Hangar: fotoğraf, altında künye */}
      <ul className="mt-14 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
        {fleet.map((ac) => {
          const img = images[ac.slug] ?? null;
          const alt = `${ac.name} ${t(S.filo.ihaAlt)}`;
          return (
            <li key={ac.slug}>
              <Link href="/filo" className="group block">
                {/* Fotoğraf animasyon katmanının dışında.
                    Kaydırma efekti (opacity + transform) next/image
                    katmanına eski kareyi yapıştırıyordu. */}
                <div className="relative aspect-[16/10] overflow-hidden rounded-md bg-bg-2">
                  {img ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      key={img}
                      src={img}
                      alt={alt}
                      decoding="async"
                      className="absolute inset-0 size-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  ) : ac.sprite ? (
                    <AircraftSprite box={ac.sprite} alt={alt} className="size-full" />
                  ) : null}
                </div>
                <div className="mt-4 flex items-baseline justify-between gap-4 border-t border-line pt-3">
                  <h3 className="display-tight text-4xl text-ink group-hover:text-accent">
                    {ac.name}
                  </h3>
                  {ac.codename && (
                    <span className="tabular shrink-0 text-sm text-ink-3">
                      {ac.codename}
                    </span>
                  )}
                </div>
                {ac.role && (
                  <p className="mt-1 text-sm font-semibold text-ink">{ac.role}</p>
                )}
                {ac.desc && (
                  <p className="mt-2 line-clamp-3 text-[15px] leading-relaxed text-ink-2">
                    {ac.desc}
                  </p>
                )}
              </Link>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
