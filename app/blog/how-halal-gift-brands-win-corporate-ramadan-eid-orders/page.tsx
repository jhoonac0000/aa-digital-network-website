import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "How Halal Gift Brands Win Corporate Ramadan and Eid Orders | AA Digital Network",
  description: "One employer order can equal weeks of consumer sales. Here is the B2B funnel we build so HR teams can find, trust and buy from your brand.",
  alternates: { canonical: `https://aa-digital-network-website.pages.dev/blog/how-halal-gift-brands-win-corporate-ramadan-eid-orders` },
  openGraph: { title: "How Halal Gift Brands Win Corporate Ramadan and Eid Orders | AA Digital Network", description: "One employer order can equal weeks of consumer sales. Here is the B2B funnel we build so HR teams can find, trust and buy from your brand.", url: `https://aa-digital-network-website.pages.dev/blog/how-halal-gift-brands-win-corporate-ramadan-eid-orders`, type: "article", siteName: "AA Digital Network", images: [`https://aa-digital-network-website.pages.dev/images/blog/how-halal-gift-brands-win-corporate-ramadan-eid-orders.jpg`] },
};

import ArticleView from "@/components/ArticleView";
import { getArticle } from "@/data/articles";

const article = getArticle("how-halal-gift-brands-win-corporate-ramadan-eid-orders")!;

export default function Page() {
  return <ArticleView article={article} />;
}
