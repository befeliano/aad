/**
 * Bölüm başlığı: üstte kalın lacivert çizgi, solda dar ve büyük başlık,
 * sağda bölümün ne anlattığını söyleyen tek cümle.
 */
export function SectionHeading({
  title,
  kicker,
  id,
}: {
  title: string;
  kicker?: string;
  id?: string;
}) {
  return (
    <div className="grid gap-4 border-t-2 border-ink pt-5 sm:pt-6 lg:grid-cols-12 lg:gap-8">
      <h2
        id={id}
        className="display-tight text-[clamp(3rem,11vw,6.5rem)] text-ink lg:col-span-7"
      >
        {title}
      </h2>
      {kicker && (
        <p className="max-w-[40ch] text-lg leading-snug text-ink-2 lg:col-span-5 lg:pt-3">
          {kicker}
        </p>
      )}
    </div>
  );
}
