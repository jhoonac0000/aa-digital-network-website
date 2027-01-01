import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Real Estate AI Front Desk | AA Digital Network",
  description: "Real estate teams: a 24/7 WhatsApp front desk answering price, photos and location instantly, booking site visits with reminders and following up every lead.",
  alternates: { canonical: `https://aa-digital-network-website.pages.dev/services/real-estate-ai-front-desk` },
  openGraph: { title: "Real Estate AI Front Desk | AA Digital Network", description: "Real estate teams: a 24/7 WhatsApp front desk answering price, photos and location instantly, booking site visits with reminders and following up every lead.", url: `https://aa-digital-network-website.pages.dev/services/real-estate-ai-front-desk`, type: "website", siteName: "AA Digital Network", images: [`https://aa-digital-network-website.pages.dev/og.png`] },
};

import ServicePage from "@/components/ServicePage";
import { getService } from "@/data/services";

const service = getService("real-estate-ai-front-desk")!;

export default function Page() {
  return <ServicePage service={service} />;
}
