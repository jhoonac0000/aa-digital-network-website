import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Qurbani Reservation Funnel for Halal Farms and Slaughterhouses | AA Digital Network",
  description: "Halal farms: we build Qurbani package pages, online deposit booking and trust videos so families reserve early with your farm.",
  alternates: { canonical: `https://aa-digital-network-website.pages.dev/services/qurbani-reservation-funnel` },
  openGraph: { title: "Qurbani Reservation Funnel for Halal Farms and Slaughterhouses | AA Digital Network", description: "Halal farms: we build Qurbani package pages, online deposit booking and trust videos so families reserve early with your farm.", url: `https://aa-digital-network-website.pages.dev/services/qurbani-reservation-funnel`, type: "website", siteName: "AA Digital Network", images: [`https://aa-digital-network-website.pages.dev/og.png`] },
};

import ServicePage from "@/components/ServicePage";
import { getService } from "@/data/services";

const service = getService("qurbani-reservation-funnel")!;

export default function Page() {
  return <ServicePage service={service} />;
}
