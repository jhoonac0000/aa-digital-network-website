import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "How Bilingual Speech Therapists Win More Bookings | AA Digital Network",
  description: "Parents are searching in Urdu and Arabic for a therapist who speaks their language. Here is the funnel we build so they find and book your practice.",
  alternates: { canonical: `https://aa-digital-network-website.pages.dev/blog/how-bilingual-speech-therapists-win-more-bookings` },
  openGraph: { title: "How Bilingual Speech Therapists Win More Bookings | AA Digital Network", description: "Parents are searching in Urdu and Arabic for a therapist who speaks their language. Here is the funnel we build so they find and book your practice.", url: `https://aa-digital-network-website.pages.dev/blog/how-bilingual-speech-therapists-win-more-bookings`, type: "article", siteName: "AA Digital Network", images: [`https://aa-digital-network-website.pages.dev/images/blog/how-bilingual-speech-therapists-win-more-bookings.jpg`] },
};

import ArticleView from "@/components/ArticleView";
import { getArticle } from "@/data/articles";

const article = getArticle("how-bilingual-speech-therapists-win-more-bookings")!;

export default function Page() {
  return <ArticleView article={article} />;
}
