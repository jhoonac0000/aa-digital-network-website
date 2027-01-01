import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "US LLC Registration for Pakistani Founders | AA Digital Network",
  description: "Guided US LLC setup from Pakistan: state filing, EIN without an SSN, registered agent, US business address and banking application support, with honest Urdu guidance.",
  alternates: { canonical: `https://aa-digital-network-website.pages.dev/services/us-llc-registration-pakistani-founders` },
  openGraph: { title: "US LLC Registration for Pakistani Founders | AA Digital Network", description: "Guided US LLC setup from Pakistan: state filing, EIN without an SSN, registered agent, US business address and banking application support, with honest Urdu guidance.", url: `https://aa-digital-network-website.pages.dev/services/us-llc-registration-pakistani-founders`, type: "website", siteName: "AA Digital Network", images: [`https://aa-digital-network-website.pages.dev/images/services/us-llc-registration-pakistani-founders-hero.jpg`] },
};

import ServicePage from "@/components/ServicePage";
import { getService } from "@/data/services";

const service = getService("us-llc-registration-pakistani-founders")!;

export default function Page() {
  return <ServicePage service={service} />;
}
