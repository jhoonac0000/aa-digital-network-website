import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Faith-Aware Dream Home Funnel | AA Digital Network",
  description: "Faith-Aware Dream Home Funnel for Muslim-friendly custom home builders — local SEO, faith-aware pages and consultation bookings that win the build.",
  alternates: { canonical: `https://aa-digital-network-website.pages.dev/services/faith-aware-dream-home-funnel` },
  openGraph: { title: "Faith-Aware Dream Home Funnel | AA Digital Network", description: "Faith-Aware Dream Home Funnel for Muslim-friendly custom home builders — local SEO, faith-aware pages and consultation bookings that win the build.", url: `https://aa-digital-network-website.pages.dev/services/faith-aware-dream-home-funnel`, type: "website", siteName: "AA Digital Network", images: [`https://aa-digital-network-website.pages.dev/og.png`] },
};

import ServicePage from "@/components/ServicePage";
import { getService } from "@/data/services";

const service = getService("faith-aware-dream-home-funnel")!;

export default function Page() {
  return <ServicePage service={service} />;
}
