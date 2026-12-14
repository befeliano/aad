"use client";

import Link from "next/link";
import Image from "next/image";
import { Suspense } from "react";
import { LoginForm } from "./LoginForm";
import { Logo } from "@/components/ui/Logo";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { LangToggle } from "@/components/ui/LangToggle";
import { S, useT } from "@/lib/i18n";

/**
 * Giriş sayfasının kabuğu — metinler dile bağlı olduğu için istemcide.
 * Geniş ekranda sol yarı takım fotoğrafı, sağ yarı form.
 */
export function GirisKabuk() {
  const t = useT();

  return (
    <main className="grid min-h-svh lg:grid-cols-2">
      <div className="relative hidden bg-bg-2 lg:block">
        <Image
          src="/images/team/takim3.jpg"
          alt={t(S.ekip.fotoAlt)}
          fill
          priority
          sizes="50vw"
          className="object-cover"
        />
      </div>

      <div className="flex flex-col px-4 pt-[max(1rem,env(safe-area-inset-top))] pb-10 sm:px-10">
        <div className="flex items-center justify-between">
          <Link href="/" aria-label={t(S.giris.anaSayfaEtiket)}>
            <Logo size={36} />
          </Link>
          <div className="flex items-center gap-1">
            <LangToggle />
            <ThemeToggle />
          </div>
        </div>

        <div className="mx-auto flex w-full max-w-sm flex-1 flex-col justify-center py-16">
          <span className="rule" aria-hidden="true" />
          <h1 className="h2 text-ink">{t(S.giris.baslik)}</h1>
          <p className="mt-3 text-[15px] text-ink-2">
            {t(S.giris.eyebrow)} · {t(S.giris.alt)}
          </p>

          <Suspense>
            <LoginForm />
          </Suspense>

          <Link href="/" className="mt-8 inline-flex min-h-11 items-center text-[14px] text-ink-3 hover:text-ink">
            {t(S.giris.anaSayfa)}
          </Link>
        </div>
      </div>
    </main>
  );
}
