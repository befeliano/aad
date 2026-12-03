"use client";

import { S, useT } from "@/lib/i18n";
import { PageIntro } from "./PageIntro";

/** /galeri sayfa başlığı */
export function GaleriBaslik() {
  const t = useT();
  return <PageIntro title={t(S.galeri.baslik)} lead={t(S.galeri.lead)} />;
}
