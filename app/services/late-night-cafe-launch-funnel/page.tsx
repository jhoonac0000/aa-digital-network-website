import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Late-Night Café Launch & Local Funnel for Yemeni Coffee Houses and Muslim Chai Cafés | AA Digital Network",
  description: "Opening a Yemeni coffee house or chai café? We build your grand-opening and late-night local funnel — Google profile, local pages, Ramadan hours, reviews, videos.",
  alternates: { canonical: `https://aa-digital-network-website.pages.dev/services/late-night-cafe-launch-funnel` },
  openGraph: { title: "Late-Night Café Launch & Local Funnel for Yemeni Coffee Houses and Muslim Chai Cafés | AA Digital Network", description: "Opening a Yemeni coffee house or chai café? We build your grand-opening and late-night local funnel — Google profile, local pages, Ramadan hours, reviews, videos.", url: `https://aa-digital-network-website.pages.dev/services/late-night-cafe-launch-funnel`, type: "website", siteName: "AA Digital Network", images: [`https://aa-digital-network-website.pages.dev/og.png`] },
};

import ServicePage from "@/components/ServicePage";
import { getService } from "@/data/services";

const service = getService("late-night-cafe-launch-funnel")!;

export default function Page() {
  return <ServicePage service={service} />;
}
