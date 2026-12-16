import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Bilingual Speech Booking Funnel for Urdu and Arabic Speech Therapists | AA Digital Network",
  description: "Urdu or Arabic speech therapist? We build your bilingual booking funnel — language pages, Google profile, parent consultation funnel and therapist videos.",
  alternates: { canonical: `https://aa-digital-network-website.pages.dev/services/bilingual-speech-booking-funnel` },
  openGraph: { title: "Bilingual Speech Booking Funnel for Urdu and Arabic Speech Therapists | AA Digital Network", description: "Urdu or Arabic speech therapist? We build your bilingual booking funnel — language pages, Google profile, parent consultation funnel and therapist videos.", url: `https://aa-digital-network-website.pages.dev/services/bilingual-speech-booking-funnel`, type: "website", siteName: "AA Digital Network", images: [`https://aa-digital-network-website.pages.dev/og.png`] },
};

import ServicePage from "@/components/ServicePage";
import { getService } from "@/data/services";

const service = getService("bilingual-speech-booking-funnel")!;

export default function Page() {
  return <ServicePage service={service} />;
}
