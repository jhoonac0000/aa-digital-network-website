import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Halal Catering & Meal-Prep Order Funnel | AA Digital Network",
  description: "Halal Catering & Meal-Prep Order Funnel for halal caterers and meal-prep kitchens — a page for every event, instant-quote and WhatsApp orders.",
  alternates: { canonical: `https://aa-digital-network-website.pages.dev/services/halal-catering-meal-prep-order-funnel` },
  openGraph: { title: "Halal Catering & Meal-Prep Order Funnel | AA Digital Network", description: "Halal Catering & Meal-Prep Order Funnel for halal caterers and meal-prep kitchens — a page for every event, instant-quote and WhatsApp orders.", url: `https://aa-digital-network-website.pages.dev/services/halal-catering-meal-prep-order-funnel`, type: "website", siteName: "AA Digital Network", images: [`https://aa-digital-network-website.pages.dev/og.png`] },
};

import ServicePage from "@/components/ServicePage";
import { getService } from "@/data/services";

const service = getService("halal-catering-meal-prep-order-funnel")!;

export default function Page() {
  return <ServicePage service={service} />;
}
