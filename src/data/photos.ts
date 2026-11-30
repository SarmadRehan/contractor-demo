import type { StaticImageData } from "next/image";

import additions from "@/assets/images/additions.jpg";
import bath from "@/assets/images/bathroom.jpg";
import commercial from "@/assets/images/commercial.jpg";
import electrical from "@/assets/images/electrical.jpg";
import flooring from "@/assets/images/flooring.jpg";
import kitchen from "@/assets/images/kitchen.jpg";
import measuring from "@/assets/images/measuring.jpg";
import outdoor from "@/assets/images/outdoor.jpg";
import painting from "@/assets/images/painting.jpg";
import roofing from "@/assets/images/roofing.jpg";
import type { ServiceId } from "@/lib/prospect";

/** Hero photo for links without kitchens; it suits any trade. */
export const measuringPhoto = measuring;

/** Unsplash photos, free under the Unsplash License; README.md lists each photo's page. */
export const servicePhotos: Record<ServiceId, StaticImageData> = {
  kitchen,
  bath,
  flooring,
  outdoor,
  roofing,
  additions,
  electrical,
  painting,
  commercial,
};
