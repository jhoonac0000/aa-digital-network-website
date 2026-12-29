import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "How Small NEMT Operators Win Private-Pay Riders | AA Digital Network",
  description: "Families are searching wheelchair transportation near me now, and choosing by language. Here is the bilingual funnel we build so they ride with you.",
  alternates: { canonical: `https://aa-digital-network-website.pages.dev/blog/how-nemt-operators-win-private-pay-riders` },
  openGraph: { title: "How Small NEMT Operators Win Private-Pay Riders | AA Digital Network", description: "Families are searching wheelchair transportation near me now, and choosing by language. Here is the bilingual funnel we build so they ride with you.", url: `https://aa-digital-network-website.pages.dev/blog/how-nemt-operators-win-private-pay-riders`, type: "article", siteName: "AA Digital Network", images: [`https://aa-digital-network-website.pages.dev/images/blog/how-nemt-operators-win-private-pay-riders.jpg`] },
};

import ArticleView from "@/components/ArticleView";
import { getArticle } from "@/data/articles";

const article = getArticle("how-nemt-operators-win-private-pay-riders")!;

export default function Page() {
  return <ArticleView article={article} />;
}
