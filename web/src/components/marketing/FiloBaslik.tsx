"use client";

import { S, useT } from "@/lib/i18n";
import { PageIntro } from "./PageIntro";

/** /filo sayfa başlığı — dile bağlı olduğu için ayrı istemci bileşeni */
export function FiloBaslik() {
  const t = useT();
  return (
    <PageIntro
      title={`${t(S.filo.sayfaBaslik1)} ${t(S.filo.sayfaBaslik2)}`}
      lead={t(S.filo.sayfaLead)}
    />
  );
}
