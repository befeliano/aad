"use client";

import Link from "next/link";
import { Logo } from "@/components/ui/Logo";
import { SocialIcon } from "@/components/ui/SocialIcon";
import { TEAM, SOCIALS } from "@/lib/constants";
import { S, useT } from "@/lib/i18n";

/**
 * Altbilgi — antrasit, bir ton açık zemin (sponsorluk bandından ayrışsın).
 *
 * `yil` sunucudan geliyor: bileşen istemci tarafında çalıştığı için
 * render sırasında `new Date()` çağırmak hem react-hooks/purity
 * kuralına takılır hem de sunucu/istemci çıktısını ayırabilir.
 */
export function SiteFooter({ yil }: { yil: number }) {
  const t = useT();

  const links = [
    { href: "/filo", k: S.nav.filo },
    { href: "/#basarilar", k: S.nav.basarilar },
    { href: "/galeri", k: S.nav.galeri },
    { href: "/sponsorluk", k: S.nav.sponsorluk },
    { href: "/katil", k: S.nav.katil },
    { href: "/iletisim", k: S.nav.iletisim },
    { href: "/giris", k: S.nav.giris },
  ];

  return (
    <footer className="closing tone-dark !bg-bg-1">
      <div className="wrap grid gap-12 pt-20 pb-10 lg:grid-cols-12 lg:gap-6">
        <div className="lg:col-span-6">
          <Logo size={44} withText={false} />
          <p className="mt-6 font-[family-name:var(--font-display)] text-[20px] font-semibold text-ink">Anatolia Aero Design</p>
          <p className="mt-1 text-[13px] text-ink-3">ESTÜ İHA Takımı</p>
          <p className="mt-5 max-w-[46ch] text-[15px] leading-relaxed text-ink-2">
            {t(S.footer.aciklama)}
          </p>
          <address className="mt-6 text-[15px] leading-relaxed text-ink-2 not-italic">
            {t(S.hero.universite)}
            <br />
            {TEAM.address}
          </address>
          <a
            href={`mailto:${TEAM.email}`}
            className="data mt-2 inline-flex min-h-11 items-center text-[14px] break-all text-ink"
          >
            <span className="link">{TEAM.email}</span>
          </a>
        </div>

        <div className="lg:col-span-6 lg:col-start-7">
          <p className="text-[13px] font-semibold text-ink-3">{t(S.footer.site)}</p>
          <ul className="mt-3 grid grid-cols-2 gap-x-6">
            {links.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  className="inline-flex min-h-11 items-center text-[15px] text-ink-2 transition-colors hover:text-ink"
                >
                  <span className="link">{t(l.k)}</span>
                </Link>
              </li>
            ))}
          </ul>
          <ul className="mt-8 flex gap-1" aria-label={t(S.footer.iletisim)}>
            {SOCIALS.map((s) => (
              <li key={s.key}>
                <a
                  href={s.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  title={`${s.label} · ${s.handle}`}
                  className="flex size-11 items-center justify-center border border-line-2 text-ink-2 transition-colors hover:border-ink-2 hover:text-ink"
                >
                  <SocialIcon name={s.key} size={17} />
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="flex flex-col gap-2 pt-6 text-[13px] text-ink-3 sm:flex-row sm:justify-between lg:col-span-12">
          <span>
            © {yil} {TEAM.fullName}
          </span>
          <span className="data">
            {t(S.hero.kurulus)} {TEAM.founded} · {t(S.footer.sehir)}
          </span>
        </div>
      </div>
    </footer>
  );
}
