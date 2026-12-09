import Image from "next/image";

/**
 * Logo + yazı logosu. Logo beyaz zeminli bir PNG; koyu zeminde
 * kare beyaz plaka içinde durur.
 */
export function Logo({
  size = 32,
  withText = true,
  className = "",
}: {
  size?: number;
  withText?: boolean;
  className?: string;
}) {
  return (
    <span className={`flex items-center gap-3 ${className}`}>
      <span
        className="flex shrink-0 items-center justify-center bg-white"
        style={{ width: size, height: size }}
      >
        <Image
          src="/logo.png"
          alt=""
          width={size}
          height={size}
          priority
          className="object-contain"
          style={{ width: size * 0.86, height: size * 0.86 }}
        />
      </span>
      {withText && (
        <span className="leading-none whitespace-nowrap">
          <span className="font-[family-name:var(--font-display)] text-[17px] font-semibold tracking-[0.01em] text-ink">
            Anatolia Aero Design
          </span>
        </span>
      )}
    </span>
  );
}
