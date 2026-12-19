import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Confidential Recovery Intake Funnel for Muslim-Friendly Addiction Recovery Programs | AA Digital Network",
  description: "Muslim-friendly recovery program with open slots? We build your confidential intake funnel — local pages, Google profile, family guide, private callback.",
  alternates: { canonical: `https://aa-digital-network-website.pages.dev/services/confidential-recovery-intake-funnel` },
  openGraph: { title: "Confidential Recovery Intake Funnel for Muslim-Friendly Addiction Recovery Programs | AA Digital Network", description: "Muslim-friendly recovery program with open slots? We build your confidential intake funnel — local pages, Google profile, family guide, private callback.", url: `https://aa-digital-network-website.pages.dev/services/confidential-recovery-intake-funnel`, type: "website", siteName: "AA Digital Network", images: [`https://aa-digital-network-website.pages.dev/og.png`] },
};

import ServicePage from "@/components/ServicePage";
import { getService } from "@/data/services";

const service = getService("confidential-recovery-intake-funnel")!;

export default function Page() {
  return <ServicePage service={service} />;
}
