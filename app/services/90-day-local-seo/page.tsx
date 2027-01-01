import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "90-Day Local SEO Sprint | AA Digital Network",
  description: "Local businesses: a 90-day sprint fixing Google categories, call tracking, service-plus-city pages, AI listings and reviews so nearby customers find you first.",
  alternates: { canonical: `https://aa-digital-network-website.pages.dev/services/90-day-local-seo` },
  openGraph: { title: "90-Day Local SEO Sprint | AA Digital Network", description: "Local businesses: a 90-day sprint fixing Google categories, call tracking, service-plus-city pages, AI listings and reviews so nearby customers find you first.", url: `https://aa-digital-network-website.pages.dev/services/90-day-local-seo`, type: "website", siteName: "AA Digital Network", images: [`https://aa-digital-network-website.pages.dev/og.png`] },
};

import ServicePage from "@/components/ServicePage";
import { getService } from "@/data/services";

const service = getService("90-day-local-seo")!;

export default function Page() {
  return <ServicePage service={service} />;
}
