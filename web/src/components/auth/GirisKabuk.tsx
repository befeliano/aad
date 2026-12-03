"use client";

import Link from "next/link";
import { Suspense } from "react";
import { LoginForm } from "./LoginForm";
import { Logo } from "@/components/ui/Logo";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { LangToggle } from "@/components/ui/LangToggle";
import { S, useT } from "@/lib/i18n";

/** Giriş sayfasının kabuğu — metinler dile bağlı olduğu için istemcide */
export function GirisKabuk() {
  const t = useT();

  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden px-4 pt-[max(4.5rem,env(safe-area-inset-top))] pb-10">
      <div className="absolute right-4 top-[max(1rem,env(safe-area-inset-top))] z-10 flex items-center gap-2">
        <LangToggle />
        <ThemeToggle />
      </div>

      <div className="relative w-full max-w-md">
        <div className="mb-8">
          <Link href="/" aria-label={t(S.giris.anaSayfaEtiket)}>
            <Logo size={40} />
          </Link>
        </div>

        <div className="rounded-md border-t-2 border-ink bg-bg-1 p-5 sm:p-8">
          <h1 className="display-tight text-5xl text-ink">
            {t(S.giris.baslik)}
          </h1>
          <p className="mt-2 text-[15px] text-ink-2">{t(S.giris.alt)}</p>

          <Suspense>
            <LoginForm />
          </Suspense>
        </div>

        <p className="mt-6 text-sm text-ink-3">
          <Link href="/" className="hover:text-ink">
            {t(S.giris.anaSayfa)}
          </Link>
        </p>
      </div>
    </main>
  );
}
