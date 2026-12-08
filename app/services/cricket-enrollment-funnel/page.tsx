import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Cricket Enrollment Funnel | AA Digital Network",
  description: "Cricket Enrollment Funnel for Muslim-run youth cricket academies — local SEO, a free-trial booking page and coaching videos that fill every batch.",
  alternates: { canonical: `https://aa-digital-network-website.pages.dev/services/cricket-enrollment-funnel` },
  openGraph: { title: "Cricket Enrollment Funnel | AA Digital Network", description: "Cricket Enrollment Funnel for Muslim-run youth cricket academies — local SEO, a free-trial booking page and coaching videos that fill every batch.", url: `https://aa-digital-network-website.pages.dev/services/cricket-enrollment-funnel`, type: "website", siteName: "AA Digital Network", images: [`https://aa-digital-network-website.pages.dev/og.png`] },
};

import ServicePage from "@/components/ServicePage";
import { getService } from "@/data/services";

const service = getService("cricket-enrollment-funnel")!;

export default function Page() {
  return <ServicePage service={service} />;
}
