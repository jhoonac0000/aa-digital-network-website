import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Halal Life Protection Funnel | AA Digital Network",
  description: "Halal Life Protection Funnel for Muslim life-insurance agents and brokers — local SEO, faith-aware pages and consultation bookings that win families.",
  alternates: { canonical: `https://aa-digital-network-website.pages.dev/services/halal-life-protection-funnel` },
  openGraph: { title: "Halal Life Protection Funnel | AA Digital Network", description: "Halal Life Protection Funnel for Muslim life-insurance agents and brokers — local SEO, faith-aware pages and consultation bookings that win families.", url: `https://aa-digital-network-website.pages.dev/services/halal-life-protection-funnel`, type: "website", siteName: "AA Digital Network", images: [`https://aa-digital-network-website.pages.dev/og.png`] },
};

import ServicePage from "@/components/ServicePage";
import { getService } from "@/data/services";

const service = getService("halal-life-protection-funnel")!;

export default function Page() {
  return <ServicePage service={service} />;
}
