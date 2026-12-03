import type { ReactNode } from "react";

/**
 * Alt sayfa açılışı: sola yaslı, dar ve büyük başlık, altında tek
 * paragraf. Eylemler varsa paragrafın altında.
 */
export function PageIntro({
  title,
  lead,
  children,
}: {
  title: ReactNode;
  lead?: ReactNode;
  children?: ReactNode;
}) {
  return (
    <header className="max-w-5xl">
      <h1 className="display-tight text-balance text-[clamp(3rem,11vw,7.5rem)] text-ink">
        {title}
      </h1>
      {lead && (
        <p className="mt-6 max-w-[58ch] text-lg leading-relaxed text-ink-2">
          {lead}
        </p>
      )}
      {children && <div className="mt-8 flex flex-wrap gap-2.5">{children}</div>}
    </header>
  );
}
