import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Ramadan Gift Funnel for Islamic Kids Learning Brands | AA Digital Network",
  description: "Islamic kids brands: we build Ramadan gift-finder, bundle pages and demo videos so parents and grandparents buy your mat or sound book.",
  alternates: { canonical: `https://aa-digital-network-website.pages.dev/services/ramadan-gift-funnel` },
  openGraph: { title: "Ramadan Gift Funnel for Islamic Kids Learning Brands | AA Digital Network", description: "Islamic kids brands: we build Ramadan gift-finder, bundle pages and demo videos so parents and grandparents buy your mat or sound book.", url: `https://aa-digital-network-website.pages.dev/services/ramadan-gift-funnel`, type: "website", siteName: "AA Digital Network", images: [`https://aa-digital-network-website.pages.dev/og.png`] },
};

import ServicePage from "@/components/ServicePage";
import { getService } from "@/data/services";

const service = getService("ramadan-gift-funnel")!;

export default function Page() {
  return <ServicePage service={service} />;
}
