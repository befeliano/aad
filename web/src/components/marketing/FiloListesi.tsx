"use client";

import { useEffect, useState } from "react";
import { useFleet } from "@/lib/content";
import { S, useT } from "@/lib/i18n";
import { AircraftSprite } from "./AircraftSprite";

/**
 * /filo sayfasının gövdesi: solda yapışkan uçak dizini, sağda her uçak
 * için görsel ve mono teknik künye. Görsel yolları sunucuda okunup
 * prop olarak geliyor.
 */
export function FiloListesi({
  images,
}: {
  images: Record<string, string | null>;
}) {
  const t = useT();
  const fleet = useFleet();
  const [current, setCurrent] = useState(fleet[0]?.slug);

  /* Dizinde görünür uçağı işaretle */
  useEffect(() => {
    const els = fleet
      .map((ac) => document.getElementById(ac.slug))
      .filter((el): el is HTMLElement => !!el);
    const io = new IntersectionObserver(
      (entries) => {
        const vis = entries.filter((e) => e.isIntersecting);
        if (vis.length) setCurrent(vis[0].target.id);
      },
      { rootMargin: "-30% 0px -60% 0px" }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [fleet]);

  return (
    <div className="wrap grid gap-10 border-t border-line pb-32 lg:grid-cols-12 lg:gap-6">
      {/* Dizin */}
      <nav
        aria-label={t(S.filo.baslik)}
        className="hidden lg:col-span-3 lg:block"
      >
        <ol className="sticky top-[calc(var(--header-h)+32px)] pt-10">
          {fleet.map((ac) => {
            const on = ac.slug === current;
            return (
              <li key={ac.slug}>
                <a
                  href={`#${ac.slug}`}
                  aria-current={on ? "true" : undefined}
                  className={`flex min-h-9 items-center gap-3 text-[14.5px] transition-colors ${
                    on ? "font-semibold text-ink" : "text-ink-3 hover:text-ink"
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className={`h-[2px] w-4 ${on ? "bg-accent" : "bg-line-2"}`}
                  />
                  {ac.name}
                </a>
              </li>
            );
          })}
        </ol>
      </nav>

      <div className="lg:col-span-9">
        {fleet.map((ac) => {
          const img = images[ac.slug] ?? null;
          const alt = `${ac.name} ${t(S.filo.ihaAlt)}`;
          const specs = (ac.specs ?? []).filter((spec) => spec.value.trim());
          const cutout = img?.endsWith(".png");

          return (
            <article
              key={ac.slug}
              id={ac.slug}
              aria-labelledby={`${ac.slug}-h`}
              className="scroll-mt-[calc(var(--header-h)+16px)] grid gap-x-6 gap-y-6 border-b border-line py-12 sm:py-16 md:grid-cols-9"
            >
              {/* Ad sol üstte, görsel altında, künye sağda */}
              <header className="md:col-span-9">
                <h2 id={`${ac.slug}-h`} className="h2 text-ink">
                  {ac.name}
                </h2>
                <p className="data mt-2 text-[13px] text-ink-3">
                  {ac.role}
                  {ac.codename && ac.codename !== ac.role && (
                    <span className="text-accent"> · {ac.codename}</span>
                  )}
                </p>
              </header>

              <div className="md:col-span-5">
                <div className="relative aspect-[3/2] overflow-hidden bg-bg-2">
                  {img ? (
                    // next/image bu dosyayı genişliğe göre önbelleğe alıyordu;
                    // Foton ana sayfadaki güncel kareden farklı görünüyordu.
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      key={img}
                      src={img}
                      alt={alt}
                      loading="lazy"
                      decoding="async"
                      className={`absolute inset-0 size-full ${
                        cutout ? "object-contain p-4" : "object-cover"
                      }`}
                    />
                  ) : ac.sprite ? (
                    <AircraftSprite box={ac.sprite} alt={alt} className="size-full" />
                  ) : null}
                </div>
              </div>

              <div className="md:col-span-4">
                {ac.desc && (
                  <p className="text-[15.5px] leading-relaxed text-ink-2">{ac.desc}</p>
                )}
                {specs.length > 0 && (
                  <dl className={`border-t border-line-2 ${ac.desc ? "mt-6" : ""}`}>
                    {specs.map((spec) => (
                      <div
                        key={spec.label}
                        className="grid grid-cols-[minmax(0,1fr)_auto] gap-4 border-b border-line py-2.5"
                      >
                        <dt className="text-[14px] text-ink-3">{spec.label}</dt>
                        <dd className="data text-right text-[13.5px] text-ink">
                          {spec.value}
                        </dd>
                      </div>
                    ))}
                  </dl>
                )}
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
