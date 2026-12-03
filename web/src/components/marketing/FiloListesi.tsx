"use client";

import { useFleet } from "@/lib/content";
import { S, useT } from "@/lib/i18n";
import { AircraftSprite } from "./AircraftSprite";
import { Reveal } from "@/components/ui/Reveal";

/**
 * /filo sayfasının gövdesi.
 *
 * Görsel yolları sunucuda okunup prop olarak geliyor; bileşenin kendisi
 * dile bağlı olduğu için istemcide çalışıyor.
 */
export function FiloListesi({
  images,
}: {
  images: Record<string, string | null>;
}) {
  const t = useT();
  const fleet = useFleet();

  return (
    <>
      <div className="space-y-8">
        {fleet.map((ac, i) => {
          const img = images[ac.slug] ?? null;
          const alt = `${ac.name} ${t(S.filo.ihaAlt)}`;
          const specs = (ac.specs ?? []).filter((spec) => spec.value.trim());
          const features = (ac.features ?? []).filter(
            (feature) => feature.t.trim() && feature.d.trim()
          );
          return (
            <Reveal key={ac.name} delay={Math.min(i, 3) * 70}>
              <article
                className="overflow-hidden rounded-md border border-line bg-bg-1"
              >
                {/* ÜST BÖLÜM */}
                <div className="grid gap-0 lg:grid-cols-[minmax(0,52%)_minmax(0,48%)]">
                  {/* Görsel */}
                  <div className="relative aspect-[16/10] overflow-hidden border-b border-line bg-bg-2 lg:border-b-0 lg:border-r">
                    {img ? (
                      // next/image bu dosyayı genişliğe göre önbelleğe alıyordu;
                      // Foton ana sayfadaki güncel kareden farklı görünüyordu.
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        key={img}
                        src={img}
                        alt={alt}
                        decoding="async"
                        className="absolute inset-0 size-full object-cover"
                      />
                    ) : ac.sprite ? (
                      <AircraftSprite
                        box={ac.sprite}
                        alt={alt}
                        className="size-full"
                      />
                    ) : (
                      <div
                        className="absolute inset-0"
                        style={{
                          background:
                            "radial-gradient(circle at 62% 32%, var(--accent-soft), transparent 62%)",
                        }}
                      />
                    )}
                    {ac.codename && (
                      <span
                        className={`eyebrow absolute left-4 top-3.5 !text-[10px] ${
                          img || ac.sprite
                            ? "rounded bg-black/60 px-2 py-1 !text-white"
                            : ""
                        }`}
                      >
                        {ac.codename}
                      </span>
                    )}
                  </div>

                  {/* Künye */}
                  <div className="p-6 sm:p-8">
                    <h2 className="display-tight text-5xl text-ink sm:text-6xl">
                      {ac.name}
                    </h2>
                    {ac.role && (
                      <p className="mt-2 font-semibold text-ink">{ac.role}</p>
                    )}
                    {ac.desc && (
                      <p className="mt-3 text-[15.5px] leading-relaxed text-ink-2">
                        {ac.desc}
                      </p>
                    )}
                    {specs.length > 0 && (
                      <div className="mt-5">
                        <table className="w-full border-collapse text-left text-sm tabular">
                          <thead>
                            <tr className="border-b border-line text-ink-3">
                              <th scope="col" className="py-1.5 pr-4 font-semibold">
                                {t(S.filo.specOzellik)}
                              </th>
                            </tr>
                          </thead>
                          <tbody>
                            {specs.map((spec) => (
                              <tr
                                key={spec.label}
                                className="border-b border-line/60 last:border-0"
                              >
                                <th
                                  scope="row"
                                  className="py-1.5 pr-4 font-medium text-ink-2"
                                >
                                  {spec.label}
                                </th>
                                <td className="py-1.5 text-ink">{spec.value}</td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    )}
                  </div>
                </div>

                {/* Alt bölüm: hava aracına özgü bilgiler */}
                {features.length > 0 && (
                  <div className="border-t border-line p-6 sm:p-8">
                    <ul className="grid gap-x-8 gap-y-5 sm:grid-cols-2 lg:grid-cols-3">
                      {features.map((feature) => (
                        <li key={feature.t}>
                          <span className="text-[15px] font-bold text-ink">
                            {feature.t}
                          </span>
                          <span className="mt-1 block text-sm leading-relaxed text-ink-2">
                            {feature.d}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </article>
            </Reveal>
          );
        })}
      </div>

    </>
  );
}
