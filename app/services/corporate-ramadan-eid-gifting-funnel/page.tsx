import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Corporate Ramadan–Eid Gifting Funnel for Halal Gift Brands | AA Digital Network",
  description: "Small halal gift brand? We build your corporate Ramadan–Eid funnel — bulk page, HR outreach, quote funnel and sample-box offer, ready for January.",
  alternates: { canonical: `https://aa-digital-network-website.pages.dev/services/corporate-ramadan-eid-gifting-funnel` },
  openGraph: { title: "Corporate Ramadan–Eid Gifting Funnel for Halal Gift Brands | AA Digital Network", description: "Small halal gift brand? We build your corporate Ramadan–Eid funnel — bulk page, HR outreach, quote funnel and sample-box offer, ready for January.", url: `https://aa-digital-network-website.pages.dev/services/corporate-ramadan-eid-gifting-funnel`, type: "website", siteName: "AA Digital Network", images: [`https://aa-digital-network-website.pages.dev/og.png`] },
};

import ServicePage from "@/components/ServicePage";
import { getService } from "@/data/services";

const service = getService("corporate-ramadan-eid-gifting-funnel")!;

export default function Page() {
  return <ServicePage service={service} />;
}
