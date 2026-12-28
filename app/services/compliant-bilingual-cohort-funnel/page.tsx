import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Compliant Bilingual Cohort Funnel for CDL Truck Driving Schools | AA Digital Network",
  description: "CDL schools: we build start-date pages, bilingual inquiry pages, eligibility-first screening and English preparation so eligible students enrol with you.",
  alternates: { canonical: `https://aa-digital-network-website.pages.dev/services/compliant-bilingual-cohort-funnel` },
  openGraph: { title: "Compliant Bilingual Cohort Funnel for CDL Truck Driving Schools | AA Digital Network", description: "CDL schools: we build start-date pages, bilingual inquiry pages, eligibility-first screening and English preparation so eligible students enrol with you.", url: `https://aa-digital-network-website.pages.dev/services/compliant-bilingual-cohort-funnel`, type: "website", siteName: "AA Digital Network", images: [`https://aa-digital-network-website.pages.dev/og.png`] },
};

import ServicePage from "@/components/ServicePage";
import { getService } from "@/data/services";

const service = getService("compliant-bilingual-cohort-funnel")!;

export default function Page() {
  return <ServicePage service={service} />;
}
