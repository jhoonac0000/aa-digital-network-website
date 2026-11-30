import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Ziyarat Group Booking Funnel | AA Digital Network",
  description: "Group-booking funnel for small and mid-size Shia ziyarat tour operators — local SEO, Google Business Profile and a landing page for every Karbala and Najaf trip.",
  alternates: { canonical: `https://aa-digital-network-website.pages.dev/services/ziyarat-group-booking-funnel` },
  openGraph: { title: "Ziyarat Group Booking Funnel | AA Digital Network", description: "Group-booking funnel for small and mid-size Shia ziyarat tour operators — local SEO, Google Business Profile and a landing page for every Karbala and Najaf trip.", url: `https://aa-digital-network-website.pages.dev/services/ziyarat-group-booking-funnel`, type: "website", siteName: "AA Digital Network", images: [`https://aa-digital-network-website.pages.dev/og.png`] },
};

import ServicePage from "@/components/ServicePage";
import { getService } from "@/data/services";

const service = getService("ziyarat-group-booking-funnel")!;

export default function Page() {
  return <ServicePage service={service} />;
}
