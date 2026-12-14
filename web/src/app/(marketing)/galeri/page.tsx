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
    <>
      <GaleriBaslik />
      <div className="wrap pb-32">
        <GaleriClient local={local} />
      </div>
    </>
  );
}
