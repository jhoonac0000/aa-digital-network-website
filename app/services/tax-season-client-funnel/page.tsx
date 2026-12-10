import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Tax-Season Client Funnel | AA Digital Network",
  description: "Tax-Season Client Funnel for Muslim CPAs and tax preparers — local SEO, Tax Season 2027 pages and appointment bookings that fill the season.",
  alternates: { canonical: `https://aa-digital-network-website.pages.dev/services/tax-season-client-funnel` },
  openGraph: { title: "Tax-Season Client Funnel | AA Digital Network", description: "Tax-Season Client Funnel for Muslim CPAs and tax preparers — local SEO, Tax Season 2027 pages and appointment bookings that fill the season.", url: `https://aa-digital-network-website.pages.dev/services/tax-season-client-funnel`, type: "website", siteName: "AA Digital Network", images: [`https://aa-digital-network-website.pages.dev/og.png`] },
};

import ServicePage from "@/components/ServicePage";
import { getService } from "@/data/services";

const service = getService("tax-season-client-funnel")!;

export default function Page() {
  return <ServicePage service={service} />;
}
