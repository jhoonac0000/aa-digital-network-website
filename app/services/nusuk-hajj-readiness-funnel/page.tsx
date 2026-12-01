import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Nusuk Hajj Readiness Funnel | AA Digital Network",
  description: "Done-for-you Nusuk readiness funnel for US, UK and Canadian Hajj travel agencies — pre-registration waitlist, step-by-step Nusuk guidance pages, package-tier comparison and a WhatsApp inquiry funnel.",
  alternates: { canonical: `https://aa-digital-network-website.pages.dev/services/nusuk-hajj-readiness-funnel` },
  openGraph: { title: "Nusuk Hajj Readiness Funnel | AA Digital Network", description: "Done-for-you Nusuk readiness funnel for US, UK and Canadian Hajj travel agencies — pre-registration waitlist, step-by-step Nusuk guidance pages, package-tier comparison and a WhatsApp inquiry funnel.", url: `https://aa-digital-network-website.pages.dev/services/nusuk-hajj-readiness-funnel`, type: "website", siteName: "AA Digital Network", images: [`https://aa-digital-network-website.pages.dev/og.png`] },
};

import ServicePage from "@/components/ServicePage";
import { getService } from "@/data/services";

const service = getService("nusuk-hajj-readiness-funnel")!;

export default function Page() {
  return <ServicePage service={service} />;
}
