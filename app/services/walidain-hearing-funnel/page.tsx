import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Walidain Hearing Funnel for Bilingual Audiology Clinics | AA Digital Network",
  description: "Audiology clinics: we build local pages, bilingual family pages and screening booking so adult children book hearing tests for their parents with you.",
  alternates: { canonical: `https://aa-digital-network-website.pages.dev/services/walidain-hearing-funnel` },
  openGraph: { title: "Walidain Hearing Funnel for Bilingual Audiology Clinics | AA Digital Network", description: "Audiology clinics: we build local pages, bilingual family pages and screening booking so adult children book hearing tests for their parents with you.", url: `https://aa-digital-network-website.pages.dev/services/walidain-hearing-funnel`, type: "website", siteName: "AA Digital Network", images: [`https://aa-digital-network-website.pages.dev/og.png`] },
};

import ServicePage from "@/components/ServicePage";
import { getService } from "@/data/services";

const service = getService("walidain-hearing-funnel")!;

export default function Page() {
  return <ServicePage service={service} />;
}
