import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Halal Pharmacy Transfer Funnel | AA Digital Network",
  description: "Halal Pharmacy Transfer Funnel for Muslim-owned independent pharmacies — local SEO, a 2-minute transfer page and trust videos that win patients.",
  alternates: { canonical: `https://aa-digital-network-website.pages.dev/services/halal-pharmacy-transfer-funnel` },
  openGraph: { title: "Halal Pharmacy Transfer Funnel | AA Digital Network", description: "Halal Pharmacy Transfer Funnel for Muslim-owned independent pharmacies — local SEO, a 2-minute transfer page and trust videos that win patients.", url: `https://aa-digital-network-website.pages.dev/services/halal-pharmacy-transfer-funnel`, type: "website", siteName: "AA Digital Network", images: [`https://aa-digital-network-website.pages.dev/og.png`] },
};

import ServicePage from "@/components/ServicePage";
import { getService } from "@/data/services";

const service = getService("halal-pharmacy-transfer-funnel")!;

export default function Page() {
  return <ServicePage service={service} />;
}
