"use client";

import Link from "next/link";
import { S, useT } from "@/lib/i18n";

export function SponsorCTA() {
  const t = useT();

  return (
    <section className="mx-auto max-w-7xl px-4 py-20 sm:px-8 sm:py-28">
      <div className="grid gap-8 border-t-2 border-ink pt-6 lg:grid-cols-12">
        <h2 className="display-tight text-[clamp(2.75rem,9vw,6rem)] text-ink lg:col-span-7">
          {t(S.cta.baslik1)} {t(S.cta.baslik2)}
        </h2>
        <div className="lg:col-span-5 lg:pt-3">
          <p className="max-w-[42ch] text-lg leading-relaxed text-ink-2">
            {t(S.cta.metin)}
          </p>
          <div className="mt-7 flex flex-wrap gap-2.5">
            <Link href="/sponsorluk" className="btn btn-primary">
              {t(S.cta.sponsorOl)}
            </Link>
            <Link href="/iletisim" className="btn btn-ghost">
              {t(S.cta.iletisim)}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
