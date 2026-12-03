"use client";

import Link from "next/link";
import { Mail, MapPin } from "lucide-react";
import { Logo } from "@/components/ui/Logo";
import { SocialIcon } from "@/components/ui/SocialIcon";
import { TEAM, SOCIALS } from "@/lib/constants";
import { S, useT } from "@/lib/i18n";

/**
 * Altbilgi.
 *
 * `yil` sunucudan geliyor: bileşen istemci tarafında çalıştığı için
 * render sırasında `new Date()` çağırmak hem react-hooks/purity
 * kuralına takılır hem de sunucu/istemci çıktısını ayırabilir.
 */
export function SiteFooter({ yil }: { yil: number }) {
  const t = useT();

  const link = "text-hull-ink-2 transition-colors hover:text-white";

  return (
    <footer className="on-photo bg-hull text-hull-ink">
      <div className="mx-auto max-w-7xl px-4 pb-[calc(3rem+env(safe-area-inset-bottom))] pt-16 sm:px-8">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <Logo size={36} />
            <p className="mt-5 max-w-[44ch] text-[15px] leading-relaxed text-hull-ink-2">
              {t(S.footer.aciklama)}
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              {SOCIALS.map((s) => (
                <a
                  key={s.key}
                  href={s.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  title={s.handle}
                  className="flex size-11 items-center justify-center rounded border border-hull-line text-hull-ink-2 transition-colors hover:border-white hover:text-white"
                >
                  <SocialIcon name={s.key} size={18} />
                </a>
              ))}
            </div>
          </div>

          <nav aria-label={t(S.footer.site)} className="md:col-span-3">
            <h2 className="mb-4 text-sm font-semibold text-white">{t(S.footer.site)}</h2>
            <ul className="space-y-2.5 text-[15px]">
              <li><Link href="/filo" className={link}>{t(S.nav.filo)}</Link></li>
              <li><Link href="/#basarilar" className={link}>{t(S.nav.basarilar)}</Link></li>
              <li><Link href="/galeri" className={link}>{t(S.nav.galeri)}</Link></li>
              <li><Link href="/sponsorluk" className={link}>{t(S.nav.sponsorluk)}</Link></li>
              <li><Link href="/katil" className={link}>{t(S.nav.katil)}</Link></li>
              <li><Link href="/iletisim" className={link}>{t(S.nav.iletisim)}</Link></li>
              <li><Link href="/giris" className={link}>{t(S.nav.giris)}</Link></li>
            </ul>
          </nav>

          <div className="md:col-span-4">
            <h2 className="mb-4 text-sm font-semibold text-white">{t(S.footer.iletisim)}</h2>
            <ul className="space-y-3.5 text-[15px] text-hull-ink-2">
              <li className="flex gap-2.5">
                <MapPin size={16} className="mt-1 shrink-0" />
                <span>
                  {t(S.hero.universite)}
                  <br />
                  {TEAM.address}
                </span>
              </li>
              <li className="flex gap-2.5">
                <Mail size={16} className="mt-1 shrink-0" />
                <a href={`mailto:${TEAM.email}`} className={`break-all ${link}`}>
                  {TEAM.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col justify-between gap-2 border-t border-hull-line pt-6 text-sm text-hull-ink-2 sm:flex-row">
          <span>
            © {yil} {TEAM.name}, {t(S.hero.universite)}
          </span>
          <span>{t(S.footer.sehir)}, {TEAM.founded}</span>
        </div>
      </div>
    </footer>
  );
}
