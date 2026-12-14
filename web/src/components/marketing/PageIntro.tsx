import type { ReactNode } from "react";

/**
 * Alt sayfa girişi: kırmızı çizgi, sayfa başlığı (h1), açıklama.
 * Ortalanmış değil; sarmalın sol kenarına yaslı.
 */
export function PageIntro({
  title,
  lead,
  children,
}: {
  title: string;
  lead?: string;
  children?: ReactNode;
}) {
  return (
    <header className="wrap pt-[calc(var(--header-h)+env(safe-area-inset-top)+56px)] pb-14 sm:pt-[calc(var(--header-h)+env(safe-area-inset-top)+88px)] sm:pb-20">
      <span className="rule" aria-hidden="true" />
      <h1 className="h1 max-w-[20ch] text-ink !text-[clamp(2.25rem,4.4vw,3.75rem)]">
        {title}
      </h1>
      {lead && <p className="lead mt-6">{lead}</p>}
      {children}
    </header>
  );
}
