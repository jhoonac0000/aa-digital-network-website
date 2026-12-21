import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Prayer Room B2B Quote Funnel for Wudu Station and Multi-Faith Room Suppliers | AA Digital Network",
  description: "Wudu suppliers: we build sector pages, a readiness check and a quote funnel so hospital, university and airport estates teams request quotes from you.",
  alternates: { canonical: `https://aa-digital-network-website.pages.dev/services/prayer-room-b2b-quote-funnel` },
  openGraph: { title: "Prayer Room B2B Quote Funnel for Wudu Station and Multi-Faith Room Suppliers | AA Digital Network", description: "Wudu suppliers: we build sector pages, a readiness check and a quote funnel so hospital, university and airport estates teams request quotes from you.", url: `https://aa-digital-network-website.pages.dev/services/prayer-room-b2b-quote-funnel`, type: "website", siteName: "AA Digital Network", images: [`https://aa-digital-network-website.pages.dev/og.png`] },
};

import ServicePage from "@/components/ServicePage";
import { getService } from "@/data/services";

const service = getService("prayer-room-b2b-quote-funnel")!;

export default function Page() {
  return <ServicePage service={service} />;
}
