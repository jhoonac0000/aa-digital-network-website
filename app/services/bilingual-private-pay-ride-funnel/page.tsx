import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Bilingual Private-Pay Ride Funnel for NEMT Operators | AA Digital Network",
  description: "NEMT operators: we build local pages, bilingual landing pages, standing-order inquiries and a facility packet so private-pay families ride with you.",
  alternates: { canonical: `https://aa-digital-network-website.pages.dev/services/bilingual-private-pay-ride-funnel` },
  openGraph: { title: "Bilingual Private-Pay Ride Funnel for NEMT Operators | AA Digital Network", description: "NEMT operators: we build local pages, bilingual landing pages, standing-order inquiries and a facility packet so private-pay families ride with you.", url: `https://aa-digital-network-website.pages.dev/services/bilingual-private-pay-ride-funnel`, type: "website", siteName: "AA Digital Network", images: [`https://aa-digital-network-website.pages.dev/og.png`] },
};

import ServicePage from "@/components/ServicePage";
import { getService } from "@/data/services";

const service = getService("bilingual-private-pay-ride-funnel")!;

export default function Page() {
  return <ServicePage service={service} />;
}
