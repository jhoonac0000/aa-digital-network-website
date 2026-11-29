import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "AI Receptionist Setup | AA Digital Network",
  description: "AI receptionist setup for small service businesses — 24/7 phone answering in Urdu, Arabic and English, appointments booked, missed calls followed up.",
  alternates: { canonical: `https://aa-digital-network-website.pages.dev/services/ai-receptionist-setup` },
  openGraph: { title: "AI Receptionist Setup | AA Digital Network", description: "AI receptionist setup for small service businesses — 24/7 phone answering in Urdu, Arabic and English, appointments booked, missed calls followed up.", url: `https://aa-digital-network-website.pages.dev/services/ai-receptionist-setup`, type: "website", siteName: "AA Digital Network", images: [`https://aa-digital-network-website.pages.dev/og.png`] },
};

import ServicePage from "@/components/ServicePage";
import { getService } from "@/data/services";

const service = getService("ai-receptionist-setup")!;

export default function Page() {
  return <ServicePage service={service} />;
}
