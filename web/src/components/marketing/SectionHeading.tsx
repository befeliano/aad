/**
 * Bölüm başlığı: kısa kırmızı çizgi, başlık, isteğe bağlı açıklama.
 * Numara ve üst etiket yok — başlık kendi ağırlığını taşıyor.
 */
export function SectionHeading({
  id,
  title,
  lead,
  className = "",
}: {
  id?: string;
  title: string;
  lead?: string;
  className?: string;
}) {
  return (
    <div className={className}>
      <span className="rule" aria-hidden="true" />
      <h2 id={id} className="h2 max-w-[22ch] text-ink">
        {title}
      </h2>
      {lead && <p className="lead mt-5">{lead}</p>}
    </div>
  );
}
