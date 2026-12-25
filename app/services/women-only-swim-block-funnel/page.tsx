import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Women-Only Swim Block Funnel for Independent Swim Schools | AA Digital Network",
  description: "Swim schools: we launch a women-only off-peak block — privacy-first pages, waitlist and term enrollment — so empty hours fill.",
  alternates: { canonical: `https://aa-digital-network-website.pages.dev/services/women-only-swim-block-funnel` },
  openGraph: { title: "Women-Only Swim Block Funnel for Independent Swim Schools | AA Digital Network", description: "Swim schools: we launch a women-only off-peak block — privacy-first pages, waitlist and term enrollment — so empty hours fill.", url: `https://aa-digital-network-website.pages.dev/services/women-only-swim-block-funnel`, type: "website", siteName: "AA Digital Network", images: [`https://aa-digital-network-website.pages.dev/og.png`] },
};

import ServicePage from "@/components/ServicePage";
import { getService } from "@/data/services";

const service = getService("women-only-swim-block-funnel")!;

export default function Page() {
  return <ServicePage service={service} />;
}
