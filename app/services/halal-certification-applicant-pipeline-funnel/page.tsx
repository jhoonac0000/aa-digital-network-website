import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Halal Certification Applicant Pipeline Funnel for Certifying Bodies & Consultants | AA Digital Network",
  description: "Certifying bodies: we build scope pages, a cost estimator and outreach so qualified manufacturers apply to you.",
  alternates: { canonical: `https://aa-digital-network-website.pages.dev/services/halal-certification-applicant-pipeline-funnel` },
  openGraph: { title: "Halal Certification Applicant Pipeline Funnel for Certifying Bodies & Consultants | AA Digital Network", description: "Certifying bodies: we build scope pages, a cost estimator and outreach so qualified manufacturers apply to you.", url: `https://aa-digital-network-website.pages.dev/services/halal-certification-applicant-pipeline-funnel`, type: "website", siteName: "AA Digital Network", images: [`https://aa-digital-network-website.pages.dev/og.png`] },
};

import ServicePage from "@/components/ServicePage";
import { getService } from "@/data/services";

const service = getService("halal-certification-applicant-pipeline-funnel")!;

export default function Page() {
  return <ServicePage service={service} />;
}
