import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Faith-Aware ABA Family Intake Funnel for Bilingual Autism Clinics | AA Digital Network",
  description: "Bilingual ABA clinic with open slots? We build your family intake funnel — Urdu/Arabic pages, Google profile, parent guide, callback booking.",
  alternates: { canonical: `https://aa-digital-network-website.pages.dev/services/faith-aware-aba-family-intake-funnel` },
  openGraph: { title: "Faith-Aware ABA Family Intake Funnel for Bilingual Autism Clinics | AA Digital Network", description: "Bilingual ABA clinic with open slots? We build your family intake funnel — Urdu/Arabic pages, Google profile, parent guide, callback booking.", url: `https://aa-digital-network-website.pages.dev/services/faith-aware-aba-family-intake-funnel`, type: "website", siteName: "AA Digital Network", images: [`https://aa-digital-network-website.pages.dev/og.png`] },
};

import ServicePage from "@/components/ServicePage";
import { getService } from "@/data/services";

const service = getService("faith-aware-aba-family-intake-funnel")!;

export default function Page() {
  return <ServicePage service={service} />;
}
