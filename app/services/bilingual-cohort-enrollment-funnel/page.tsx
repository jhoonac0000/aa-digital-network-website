import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Bilingual Cohort Enrollment Funnel for Healthcare Career Schools | AA Digital Network",
  description: "Healthcare career schools: we build program and start-date pages, bilingual inquiry pages and a callback funnel so learners enrol with you.",
  alternates: { canonical: `https://aa-digital-network-website.pages.dev/services/bilingual-cohort-enrollment-funnel` },
  openGraph: { title: "Bilingual Cohort Enrollment Funnel for Healthcare Career Schools | AA Digital Network", description: "Healthcare career schools: we build program and start-date pages, bilingual inquiry pages and a callback funnel so learners enrol with you.", url: `https://aa-digital-network-website.pages.dev/services/bilingual-cohort-enrollment-funnel`, type: "website", siteName: "AA Digital Network", images: [`https://aa-digital-network-website.pages.dev/og.png`] },
};

import ServicePage from "@/components/ServicePage";
import { getService } from "@/data/services";

const service = getService("bilingual-cohort-enrollment-funnel")!;

export default function Page() {
  return <ServicePage service={service} />;
}
