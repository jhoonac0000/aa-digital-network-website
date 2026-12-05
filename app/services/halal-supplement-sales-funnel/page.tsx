import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Halal Supplement Sales Funnel | AA Digital Network",
  description: "Halal Supplement Sales Funnel for small halal vitamin brands — certification-story product pages, local SEO, subscription funnel and TikTok creator content.",
  alternates: { canonical: `https://aa-digital-network-website.pages.dev/services/halal-supplement-sales-funnel` },
  openGraph: { title: "Halal Supplement Sales Funnel | AA Digital Network", description: "Halal Supplement Sales Funnel for small halal vitamin brands — certification-story product pages, local SEO, subscription funnel and TikTok creator content.", url: `https://aa-digital-network-website.pages.dev/services/halal-supplement-sales-funnel`, type: "website", siteName: "AA Digital Network", images: [`https://aa-digital-network-website.pages.dev/og.png`] },
};

import ServicePage from "@/components/ServicePage";
import { getService } from "@/data/services";

const service = getService("halal-supplement-sales-funnel")!;

export default function Page() {
  return <ServicePage service={service} />;
}
