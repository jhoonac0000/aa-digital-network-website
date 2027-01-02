import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "AI Answer Visibility (GEO) for Halal & Local Businesses | AA Digital Network",
  description: "Halal and local businesses: we test what ChatGPT, Gemini and Perplexity say about your category, fix the facts and pages behind the answer, and re-test monthly.",
  alternates: { canonical: `https://aa-digital-network-website.pages.dev/services/ai-answer-visibility` },
  openGraph: { title: "AI Answer Visibility (GEO) for Halal & Local Businesses | AA Digital Network", description: "Halal and local businesses: we test what ChatGPT, Gemini and Perplexity say about your category, fix the facts and pages behind the answer, and re-test monthly.", url: `https://aa-digital-network-website.pages.dev/services/ai-answer-visibility`, type: "website", siteName: "AA Digital Network", images: [`https://aa-digital-network-website.pages.dev/og.png`] },
};

import ServicePage from "@/components/ServicePage";
import { getService } from "@/data/services";

const service = getService("ai-answer-visibility")!;

export default function Page() {
  return <ServicePage service={service} />;
}
