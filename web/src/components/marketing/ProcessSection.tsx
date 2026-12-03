"use client";

import { useProcessSteps } from "@/lib/content";
import { S, useT } from "@/lib/i18n";
import { SectionHeading } from "./SectionHeading";

export function ProcessSection() {
  const t = useT();
  const steps = useProcessSteps();

  /* Gerçek bir sıra (fikirden uçuşa) olduğu için numaralı */
  return (
    <section id="surec" className="scroll-mt-20 bg-bg-1">
      <div className="mx-auto max-w-7xl px-4 py-20 sm:px-8 sm:py-28">
        <SectionHeading title={t(S.surec.baslik)} kicker={t(S.surec.kicker)} />

        <ol className="mt-12 grid gap-px overflow-hidden rounded-md bg-line md:grid-cols-2 lg:grid-cols-4">
          {steps.map((s) => (
            <li key={s.n} className="bg-bg-1 py-6 pr-6 md:bg-bg md:p-7">
              <div className="display tabular text-5xl text-accent">{s.n}</div>
              <h3 className="mt-4 text-lg font-bold text-ink">{s.t}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-ink-2">{s.d}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
