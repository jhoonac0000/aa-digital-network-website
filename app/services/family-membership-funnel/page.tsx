import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Family Membership Funnel for Direct Primary Care Practices | AA Digital Network",
  description: "DPC practices: we build local pages, bilingual family-membership pages, discovery-call booking and an employer pack so families join your panel.",
  alternates: { canonical: `https://aa-digital-network-website.pages.dev/services/family-membership-funnel` },
  openGraph: { title: "Family Membership Funnel for Direct Primary Care Practices | AA Digital Network", description: "DPC practices: we build local pages, bilingual family-membership pages, discovery-call booking and an employer pack so families join your panel.", url: `https://aa-digital-network-website.pages.dev/services/family-membership-funnel`, type: "website", siteName: "AA Digital Network", images: [`https://aa-digital-network-website.pages.dev/og.png`] },
};

import ServicePage from "@/components/ServicePage";
import { getService } from "@/data/services";

const service = getService("family-membership-funnel")!;

export default function Page() {
  return <ServicePage service={service} />;
}
