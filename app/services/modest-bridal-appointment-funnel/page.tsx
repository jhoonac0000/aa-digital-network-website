import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Modest Bridal Appointment Funnel | AA Digital Network",
  description: "Modest Bridal Appointment Funnel for modest bridal boutiques and nikkah-dress ateliers — privacy-first appointment pages, local SEO and a WhatsApp reply funnel.",
  alternates: { canonical: `https://aa-digital-network-website.pages.dev/services/modest-bridal-appointment-funnel` },
  openGraph: { title: "Modest Bridal Appointment Funnel | AA Digital Network", description: "Modest Bridal Appointment Funnel for modest bridal boutiques and nikkah-dress ateliers — privacy-first appointment pages, local SEO and a WhatsApp reply funnel.", url: `https://aa-digital-network-website.pages.dev/services/modest-bridal-appointment-funnel`, type: "website", siteName: "AA Digital Network", images: [`https://aa-digital-network-website.pages.dev/og.png`] },
};

import ServicePage from "@/components/ServicePage";
import { getService } from "@/data/services";

const service = getService("modest-bridal-appointment-funnel")!;

export default function Page() {
  return <ServicePage service={service} />;
}
