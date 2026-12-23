import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Bilingual Parent Funnel for Myopia-Control Optometry Practices | AA Digital Network",
  description: "Myopia-control practices: we build bilingual parent pages and explainer videos so families find your program and book consultations.",
  alternates: { canonical: `https://aa-digital-network-website.pages.dev/services/bilingual-parent-funnel` },
  openGraph: { title: "Bilingual Parent Funnel for Myopia-Control Optometry Practices | AA Digital Network", description: "Myopia-control practices: we build bilingual parent pages and explainer videos so families find your program and book consultations.", url: `https://aa-digital-network-website.pages.dev/services/bilingual-parent-funnel`, type: "website", siteName: "AA Digital Network", images: [`https://aa-digital-network-website.pages.dev/og.png`] },
};

import ServicePage from "@/components/ServicePage";
import { getService } from "@/data/services";

const service = getService("bilingual-parent-funnel")!;

export default function Page() {
  return <ServicePage service={service} />;
}
