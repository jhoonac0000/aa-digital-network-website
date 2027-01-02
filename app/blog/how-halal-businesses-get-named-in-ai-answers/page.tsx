import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "How Halal Businesses Get Named in AI Answers | AA Digital Network",
  description: "Customers ask ChatGPT instead of searching Google, and the answer names only a few businesses. Here is the visibility work we do so yours is one of them.",
  alternates: { canonical: `https://aa-digital-network-website.pages.dev/blog/how-halal-businesses-get-named-in-ai-answers` },
  openGraph: { title: "How Halal Businesses Get Named in AI Answers | AA Digital Network", description: "Customers ask ChatGPT instead of searching Google, and the answer names only a few businesses. Here is the visibility work we do so yours is one of them.", url: `https://aa-digital-network-website.pages.dev/blog/how-halal-businesses-get-named-in-ai-answers`, type: "article", siteName: "AA Digital Network", images: [`https://aa-digital-network-website.pages.dev/images/blog/how-halal-businesses-get-named-in-ai-answers.jpg`] },
};

import ArticleView from "@/components/ArticleView";
import { getArticle } from "@/data/articles";

const article = getArticle("how-halal-businesses-get-named-in-ai-answers")!;

export default function Page() {
  return <ArticleView article={article} />;
}
