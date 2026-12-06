import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Halal Stay Direct-Booking Funnel | AA Digital Network",
  description: "Halal Stay Direct-Booking Funnel for Muslim-friendly Airbnb and Vrbo hosts — your own booking website, property pages, local SEO and a WhatsApp reply funnel.",
  alternates: { canonical: `https://aa-digital-network-website.pages.dev/services/halal-stay-direct-booking-funnel` },
  openGraph: { title: "Halal Stay Direct-Booking Funnel | AA Digital Network", description: "Halal Stay Direct-Booking Funnel for Muslim-friendly Airbnb and Vrbo hosts — your own booking website, property pages, local SEO and a WhatsApp reply funnel.", url: `https://aa-digital-network-website.pages.dev/services/halal-stay-direct-booking-funnel`, type: "website", siteName: "AA Digital Network", images: [`https://aa-digital-network-website.pages.dev/og.png`] },
};

import ServicePage from "@/components/ServicePage";
import { getService } from "@/data/services";

const service = getService("halal-stay-direct-booking-funnel")!;

export default function Page() {
  return <ServicePage service={service} />;
}
