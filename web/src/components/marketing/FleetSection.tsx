"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { FLEET } from "@/lib/constants";
import { useFleet } from "@/lib/content";
import { S, useT } from "@/lib/i18n";
import { SectionHeading } from "./SectionHeading";

const SPOT = "anzu";

/**
 * Güncel platform — antrasit bant.
 * Uçak kendi zemininde, kutusuz (CAD görüntüsünden ayrılmış kesim);
 * yanında mono teknik künye.
 */
export function FleetSection() {
  const t = useT();
  const fleet = useFleet();
  const ac = fleet.find((a) => a.slug === SPOT) ?? fleet[0];
  const specs = (ac.specs ?? []).filter(
    (s) => s.value && s.label !== "Yıl" && s.label !== "Year"
  );

  return (
    <section
      id="filo"
      aria-labelledby="filo-h"
      className="tone-dark tile"
    >
      <div className="wrap grid gap-10 lg:grid-cols-12 lg:items-start lg:gap-6">
        <div className="lg:col-span-6">
          <SectionHeading id="filo-h" title={`${t(S.ana.platformH2)}: ${ac.name}`} />
          <div className="relative mt-10 aspect-[1289/660] w-full">
            <Image
              src="/images/aircraft/anzu-cutout.webp"
              alt={t(S.ana.renderAlt)}
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-contain"
            />
          </div>
          <p className="mt-8 max-w-[58ch] text-[16px] leading-relaxed text-ink-2">
            {ac.desc}
          </p>
        </div>

        <div className="lg:col-span-6 lg:col-start-7">
          <p className="text-[14px] font-semibold text-ink-2">
            {t(S.ana.teknikKunye)}
          </p>
          <dl className="mt-4 border-t border-line-2">
            <SpecRow k={t(S.ana.gorev)} v={ac.role} />
            <SpecRow k={t(S.ana.durum)} v={ac.codename} accent />
            {specs.map((s) => (
              <SpecRow key={s.label} k={s.label} v={s.value} />
            ))}
          </dl>
          <Link
            href="/filo"
            className="group mt-6 inline-flex min-h-11 items-center gap-2 text-[15px] font-semibold text-ink"
          >
            <span className="link">
              {t(S.ana.tumFilo)} · {FLEET.length} {t(S.ana.platformSayisi)}
            </span>
            <ArrowRight
              size={16}
              aria-hidden="true"
              className="transition-transform group-hover:translate-x-0.5"
            />
          </Link>
        </div>
      </div>
    </section>
  );
}

function SpecRow({ k, v, accent }: { k: string; v: string; accent?: boolean }) {
  return (
    <div className="grid grid-cols-[minmax(0,1fr)_auto] gap-4 border-b border-line py-2.5">
      <dt className="text-[14px] text-ink-3">{k}</dt>
      <dd className={`data text-right text-[14px] ${accent ? "text-accent" : "text-ink"}`}>
        {v}
      </dd>
    </div>
  );
}
