import type { Metadata } from "next";
import { GaleriBaslik } from "@/components/marketing/GaleriBaslik";
import { GaleriClient } from "@/components/marketing/GaleriClient";
import { galleryPhotos } from "@/lib/public-assets";

export const metadata: Metadata = {
  title: "Galeri",
  description:
    "Anatolia Aero Design takımından fotoğraflar, test uçuşları ve yarışma anları.",
};

export default function GaleriPage() {
  const local = galleryPhotos();

  return (
    <section className="relative pt-[calc(7rem+env(safe-area-inset-top))]">
      <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-8">
        <GaleriBaslik />

        <div className="mt-14">
          <GaleriClient local={local} />
        </div>
      </div>
    </section>
  );
}
