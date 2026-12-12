import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Dignified Family-Law Consultation Funnel | AA Digital Network",
  description: "Dignified Family-Law Consultation Funnel for Muslim family-law attorneys — local SEO, faith-aware pages and confidential consultation bookings.",
  alternates: { canonical: `https://aa-digital-network-website.pages.dev/services/dignified-family-law-consultation-funnel` },
  openGraph: { title: "Dignified Family-Law Consultation Funnel | AA Digital Network", description: "Dignified Family-Law Consultation Funnel for Muslim family-law attorneys — local SEO, faith-aware pages and confidential consultation bookings.", url: `https://aa-digital-network-website.pages.dev/services/dignified-family-law-consultation-funnel`, type: "website", siteName: "AA Digital Network", images: [`https://aa-digital-network-website.pages.dev/og.png`] },
};

import ServicePage from "@/components/ServicePage";
import { getService } from "@/data/services";

const service = getService("dignified-family-law-consultation-funnel")!;

export default function Page() {
  return <ServicePage service={service} />;
}
