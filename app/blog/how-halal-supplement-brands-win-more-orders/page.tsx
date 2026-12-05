import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "How Halal Supplement Brands Win More Orders | AA Digital Network",
  description: "Buyers search for halal vitamins once — and order from the brand that proves its halal story first. Here is the funnel that wins the order and the refill.",
  alternates: { canonical: `https://aa-digital-network-website.pages.dev/blog/how-halal-supplement-brands-win-more-orders` },
  openGraph: { title: "How Halal Supplement Brands Win More Orders | AA Digital Network", description: "Buyers search for halal vitamins once — and order from the brand that proves its halal story first. Here is the funnel that wins the order and the refill.", url: `https://aa-digital-network-website.pages.dev/blog/how-halal-supplement-brands-win-more-orders`, type: "article", siteName: "AA Digital Network", images: [`https://aa-digital-network-website.pages.dev/images/blog/how-halal-supplement-brands-win-more-orders.jpg`] },
};

import ArticleView from "@/components/ArticleView";
import { getArticle } from "@/data/articles";

const article = getArticle("how-halal-supplement-brands-win-more-orders")!;

export default function Page() {
  return <ArticleView article={article} />;
}
