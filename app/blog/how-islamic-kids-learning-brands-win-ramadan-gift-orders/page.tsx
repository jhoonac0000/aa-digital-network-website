import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "How Islamic Kids Learning Brands Win Ramadan Gift Orders | AA Digital Network",
  description: "Grandparents are searching for Ramadan gifts now. Here is the gift funnel we build so they find your prayer mat or sound book first.",
  alternates: { canonical: `https://aa-digital-network-website.pages.dev/blog/how-islamic-kids-learning-brands-win-ramadan-gift-orders` },
  openGraph: { title: "How Islamic Kids Learning Brands Win Ramadan Gift Orders | AA Digital Network", description: "Grandparents are searching for Ramadan gifts now. Here is the gift funnel we build so they find your prayer mat or sound book first.", url: `https://aa-digital-network-website.pages.dev/blog/how-islamic-kids-learning-brands-win-ramadan-gift-orders`, type: "article", siteName: "AA Digital Network", images: [`https://aa-digital-network-website.pages.dev/images/blog/how-islamic-kids-learning-brands-win-ramadan-gift-orders.jpg`] },
};

import ArticleView from "@/components/ArticleView";
import { getArticle } from "@/data/articles";

const article = getArticle("how-islamic-kids-learning-brands-win-ramadan-gift-orders")!;

export default function Page() {
  return <ArticleView article={article} />;
}
