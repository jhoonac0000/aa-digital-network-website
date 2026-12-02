import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Sisterhood Travel Booking Funnel | AA Digital Network",
  description: "Sisterhood Travel Booking Funnel for women-only halal travel operators — a page for every trip, waitlist and deposit capture, and a fast WhatsApp reply funnel.",
  alternates: { canonical: `https://aa-digital-network-website.pages.dev/services/sisterhood-travel-booking-funnel` },
  openGraph: { title: "Sisterhood Travel Booking Funnel | AA Digital Network", description: "Sisterhood Travel Booking Funnel for women-only halal travel operators — a page for every trip, waitlist and deposit capture, and a fast WhatsApp reply funnel.", url: `https://aa-digital-network-website.pages.dev/services/sisterhood-travel-booking-funnel`, type: "website", siteName: "AA Digital Network", images: [`https://aa-digital-network-website.pages.dev/og.png`] },
};

import ServicePage from "@/components/ServicePage";
import { getService } from "@/data/services";

const service = getService("sisterhood-travel-booking-funnel")!;

export default function Page() {
  return <ServicePage service={service} />;
}
