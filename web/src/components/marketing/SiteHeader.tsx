"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { Logo } from "@/components/ui/Logo";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { TurkishFlag } from "@/components/ui/TurkishMarks";
import { LangToggle } from "@/components/ui/LangToggle";
import { S, useT } from "@/lib/i18n";
import { UyeMenusu } from "./UyeMenusu";

/* Sponsorluk sağdaki birincil düğmede; menüde tekrar edilmiyor */
const NAV = [
  { href: "/filo", k: S.nav.filo },
  { href: "/#basarilar", k: S.nav.basarilar },
  { href: "/#departmanlar", k: S.nav.ekip },
  { href: "/galeri", k: S.nav.galeri },
  { href: "/katil", k: S.nav.katil },
  { href: "/iletisim", k: S.nav.iletisim },
];

/**
 * Düz header: cam/blur yok. Kaydırınca opak zemin ve alt çizgi.
 * Aktif sayfa kırmızı alt çizgiyle işaretlenir.
 */
export function SiteHeader() {
  const t = useT();
  const path = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const isActive = (href: string) =>
    !href.includes("#") && (path === href || path.startsWith(`${href}/`));

  return (
    <header
      className={`nav fixed inset-x-0 top-0 z-50 pt-[env(safe-area-inset-top)] transition-colors duration-200 ${
        scrolled || open
          ? "border-b border-line bg-bg"
          : "border-b border-transparent bg-bg"
      }`}
    >
      <a
        href="#icerik"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-[60] focus:bg-ink focus:px-4 focus:py-3 focus:text-bg"
      >
        İçeriğe geç
      </a>
      <div className="wrap flex h-[var(--header-h)] items-center justify-between gap-6">
        <Link
          href="/"
          aria-label={t(S.giris.anaSayfaEtiket)}
          onClick={() => {
            setOpen(false);
            if (window.location.pathname === "/") {
              window.scrollTo({ top: 0, behavior: "smooth" });
            }
          }}
        >
          <Logo />
        </Link>

        <nav aria-label={t(S.nav.menu)} className="hidden items-center xl:flex">
          {NAV.map((n) => {
            const on = isActive(n.href);
            return (
              <Link
                key={n.href}
                href={n.href}
                aria-current={on ? "page" : undefined}
                className={`relative flex min-h-11 items-center px-3 text-[14.5px] font-medium transition-colors ${
                  on ? "text-ink" : "text-ink-2 hover:text-ink"
                }`}
              >
                {t(n.k)}
                {on && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-3 bottom-1.5 h-[2px] bg-accent"
                  />
                )}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-1">
          <TurkishFlag className="mr-2 hidden h-4 w-6 shrink-0 sm:block" title="Türkiye" />
          <LangToggle className="hidden sm:flex" />
          <ThemeToggle className="hidden sm:flex" />
          <UyeMenusu />
          <Link href="/sponsorluk" className="btn btn-primary btn-sm ml-2 hidden md:inline-flex">
            {t(S.ana.sponsorOlun)}
          </Link>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="flex size-11 items-center justify-center text-ink xl:hidden"
            aria-label={t(S.nav.menu)}
            aria-expanded={open}
            aria-controls="mobil-menu"
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {open && (
        <div
          id="mobil-menu"
          className="h-[calc(100dvh-var(--header-h)-env(safe-area-inset-top))] overflow-y-auto border-t border-line bg-bg xl:hidden"
        >
          <nav className="wrap flex flex-col pt-4 pb-[max(1.5rem,env(safe-area-inset-bottom))]">
            {[...NAV, { href: "/sponsorluk", k: S.nav.sponsorluk }].map((n) => (
              <Link
                key={n.href}
                href={n.href}
                onClick={() => setOpen(false)}
                className="flex min-h-14 items-center border-b border-line text-[20px] font-semibold text-ink"
              >
                {t(n.k)}
              </Link>
            ))}
            <div className="mt-6 flex items-center gap-4">
              <TurkishFlag className="h-4 w-6 shrink-0" title="Türkiye" />
              <LangToggle />
              <ThemeToggle />
            </div>
            <UyeMenusu mobil />
          </nav>
        </div>
      )}
    </header>
  );
}
