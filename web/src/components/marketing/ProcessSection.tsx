"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { useProcessSteps } from "@/lib/content";
import { S, useT } from "@/lib/i18n";
import { SectionHeading } from "./SectionHeading";

const VISUALS = [
  { src: "/images/aircraft/daban.png", alt: S.ana.surecAlt1, w: 1280, h: 825, contain: true },
  { src: "/images/gallery/07-montaj.jpg", alt: S.ana.surecAlt2, w: 2000, h: 1333 },
  { src: "/images/gallery/13-atolye.jpg", alt: S.ana.surecAlt3, w: 668, h: 395 },
  { src: "/images/gallery/01-pilot.jpeg", alt: S.ana.surecAlt4, w: 1600, h: 1068 },
];

type MomentApi = { destroy?: () => void };
type MomentsModule = { mount: (el: Element) => Promise<MomentApi | null> };
type MomentHost = HTMLElement & { __moment?: MomentApi; __moKill?: number };

/**
 * Süreç — sayfanın tek hareket anı (pinned chapters).
 *
 * Davranış Taste kitinin kendi modülünden geliyor (public/moments/):
 * geniş ve yeterince yüksek ekranda bölüm iki ekran boyunda, sahne
 * yapışkan kalır, kaydırdıkça adımlar sırayla açılır ve sağdaki tek
 * kadrajda görsel değişir. Telefonda, kısa ekranda, azaltılmış harekette
 * ve betik yokken her adım görseliyle birlikte statik bir satırdır.
 *
 * Modül görselleri adımlardan sağdaki boş kadraja taşır; liste sabit
 * olduğu için React bu düğümleri yeniden sıralamaz, çakışma olmaz.
 */
export function ProcessSection() {
  const t = useT();
  const steps = useProcessSteps();
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current as MomentHost | null;
    if (!el) return;
    // StrictMode efekti hemen yeniden çalıştırır: bekleyen kapatmayı iptal et,
    // modül aynı öğeye bir kez bağlanır (moments.js mount'u idempotent).
    clearTimeout(el.__moKill);
    (window as unknown as { __momentsManual?: boolean }).__momentsManual = true;
    const url = "/moments/moments.js";
    import(/* webpackIgnore: true */ url)
      .then((m: MomentsModule) => (el.isConnected ? m.mount(el) : null))
      .catch(() => el.classList.add("mo-safe"));
    return () => {
      el.__moKill = window.setTimeout(() => el.__moment?.destroy?.(), 0);
    };
  }, []);

  return (
    <section
      ref={ref}
      id="surec"
      aria-labelledby="surec-h"
      data-moment="pinned-chapters"
      style={{ "--h": 2 } as React.CSSProperties}
      className="tile"
    >
      <div className="wrap mo-pc__grid">
        <div className="mo-pc__text">
          <SectionHeading id="surec-h" title={t(S.ana.surecH2)} />
          <ol className="mo-pc__steps">
            {steps.map((s, i) => {
              const v = VISUALS[i];
              return (
                <li key={s.n} className="mo-pc__step">
                  <h3>
                    <span className="data mr-3 text-[13px] text-ink-3">{s.n}</span>
                    {s.t}
                  </h3>
                  <p>{s.d}</p>
                  {v && (
                    <figure
                      className="mo-pc__visual"
                      style={v.contain ? { background: "#313d4b" } : undefined}
                    >
                      <Image
                        src={v.src}
                        alt={t(v.alt)}
                        width={v.w}
                        height={v.h}
                        sizes="(min-width: 640px) 50vw, 100vw"
                        style={v.contain ? { objectFit: "contain" } : undefined}
                      />
                    </figure>
                  )}
                </li>
              );
            })}
          </ol>
        </div>
        <div className="mo-pc__visuals" />
      </div>
    </section>
  );
}
