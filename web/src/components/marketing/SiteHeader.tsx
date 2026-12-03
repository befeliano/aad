"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { Logo } from "@/components/ui/Logo";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { LangToggle } from "@/components/ui/LangToggle";
import { S, useT } from "@/lib/i18n";
import { UyeMenusu } from "./UyeMenusu";

const NAV = [
  { href: "/filo", k: S.nav.filo },
  { href: "/#basarilar", k: S.nav.basarilar },
  { href: "/#departmanlar", k: S.nav.ekip },
  { href: "/galeri", k: S.nav.galeri },
  { href: "/sponsorluk", k: S.nav.sponsorluk },
  { href: "/katil", k: S.nav.katil },
  { href: "/iletisim", k: S.nav.iletisim },
];

export function SiteHeader() {
  const t = useT();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const yol = usePathname();
  // Ana sayfanın tepesinde menü fotoğrafın üstünde duruyor
  const fotoUstu = yol === "/" && !scrolled && !open;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 pt-[env(safe-area-inset-top)] transition-all duration-500 ${
        fotoUstu
          ? "on-photo border-b border-transparent"
          : scrolled || open
            ? "border-b border-line bg-bg/90 backdrop-blur-xl"
            : "border-b border-transparent"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-8">
        <Link 
          href="/" 
          aria-label={t(S.giris.anaSayfaEtiket)}
          onClick={() => {
            if (window.location.pathname === "/") {
              window.scrollTo({ top: 0, behavior: "smooth" });
            }
          }}
        >
          <Logo />
        </Link>

        <nav className="hidden items-center gap-0.5 lg:flex">
          {NAV.map((n) => (
            <Link
              key={n.href}
              href={n.href}
              aria-current={yol === n.href ? "page" : undefined}
              className="rounded px-3 py-2 text-[15px] font-medium text-ink-2 transition-colors hover:text-ink aria-[current=page]:text-ink aria-[current=page]:underline aria-[current=page]:decoration-accent aria-[current=page]:decoration-2 aria-[current=page]:underline-offset-[6px]"
            >
              {t(n.k)}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <LangToggle className="hidden sm:flex" />
          <ThemeToggle />
          <UyeMenusu />
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="flex size-10 items-center justify-center rounded border border-line text-ink lg:hidden"
            aria-label={t(S.nav.menu)}
            aria-expanded={open}
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {open && (
        <div className="max-h-[min(70dvh,calc(100dvh-4rem-env(safe-area-inset-top)))] overflow-y-auto border-t border-line bg-bg/95 backdrop-blur-xl lg:hidden">
          <nav className="flex flex-col px-4 pt-2 pb-[max(1rem,env(safe-area-inset-bottom))]">
            {NAV.map((n) => (
              <Link
                key={n.href}
                href={n.href}
                onClick={() => setOpen(false)}
                className="border-b border-line px-1 py-3.5 text-lg font-medium text-ink last:border-0"
              >
                {t(n.k)}
              </Link>
            ))}
            <LangToggle className="mt-3 self-start sm:hidden" />
            <UyeMenusu mobil />
          </nav>
        </div>
      )}
    </header>
  );
}
