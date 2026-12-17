import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Dignified Pelvic Health Booking Funnel for Women-Only Physiotherapy Practices | AA Digital Network",
  description: "Women-only pelvic-health practice? We build your dignified booking funnel — privacy-first pages, Google profile, confidential booking, clinician videos.",
  alternates: { canonical: `https://aa-digital-network-website.pages.dev/services/dignified-pelvic-health-booking-funnel` },
  openGraph: { title: "Dignified Pelvic Health Booking Funnel for Women-Only Physiotherapy Practices | AA Digital Network", description: "Women-only pelvic-health practice? We build your dignified booking funnel — privacy-first pages, Google profile, confidential booking, clinician videos.", url: `https://aa-digital-network-website.pages.dev/services/dignified-pelvic-health-booking-funnel`, type: "website", siteName: "AA Digital Network", images: [`https://aa-digital-network-website.pages.dev/og.png`] },
};

import ServicePage from "@/components/ServicePage";
import { getService } from "@/data/services";

const service = getService("dignified-pelvic-health-booking-funnel")!;

export default function Page() {
  return <ServicePage service={service} />;
}
