import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "GBP Rescue — Suspended Google Business Profile Reinstatement | AA Digital Network",
  description: "Suspended Google Business Profile? GBP Rescue diagnoses, fixes and appeals for you — evidence pack included, guidance in Urdu, Punjabi or English.",
  alternates: { canonical: `https://aa-digital-network-website.pages.dev/services/google-business-profile-rescue` },
  openGraph: { title: "GBP Rescue — Suspended Google Business Profile Reinstatement | AA Digital Network", description: "Suspended Google Business Profile? GBP Rescue diagnoses, fixes and appeals for you — evidence pack included, guidance in Urdu, Punjabi or English.", url: `https://aa-digital-network-website.pages.dev/services/google-business-profile-rescue`, type: "website", siteName: "AA Digital Network", images: [`https://aa-digital-network-website.pages.dev/og.png`] },
};

import ServicePage from "@/components/ServicePage";
import { getService } from "@/data/services";

const service = getService("google-business-profile-rescue")!;

export default function Page() {
  return <ServicePage service={service} />;
}
