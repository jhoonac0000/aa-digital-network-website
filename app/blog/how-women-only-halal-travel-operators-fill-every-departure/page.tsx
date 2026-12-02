import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "How Women-Only Halal Travel Operators Fill Every Departure | AA Digital Network",
  description: "Every trip is waitlisted — yet most women-only halal operators are invisible on Google. Here is the funnel that fills their 2027 departures.",
  alternates: { canonical: `https://aa-digital-network-website.pages.dev/blog/how-women-only-halal-travel-operators-fill-every-departure` },
  openGraph: { title: "How Women-Only Halal Travel Operators Fill Every Departure | AA Digital Network", description: "Every trip is waitlisted — yet most women-only halal operators are invisible on Google. Here is the funnel that fills their 2027 departures.", url: `https://aa-digital-network-website.pages.dev/blog/how-women-only-halal-travel-operators-fill-every-departure`, type: "article", siteName: "AA Digital Network", images: [`https://aa-digital-network-website.pages.dev/images/blog/how-women-only-halal-travel-operators-fill-every-departure.jpg`] },
};

import ArticleView from "@/components/ArticleView";
import { getArticle } from "@/data/articles";

const article = getArticle("how-women-only-halal-travel-operators-fill-every-departure")!;

export default function Page() {
  return <ArticleView article={article} />;
}
