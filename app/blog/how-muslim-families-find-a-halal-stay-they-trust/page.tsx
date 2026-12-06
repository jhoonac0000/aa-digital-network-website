import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "How Muslim Families Find a Halal Stay They Can Trust | AA Digital Network",
  description: "Families search for a Muslim-friendly stay once — and book with the host who answers first. Here is the funnel that wins the direct booking.",
  alternates: { canonical: `https://aa-digital-network-website.pages.dev/blog/how-muslim-families-find-a-halal-stay-they-trust` },
  openGraph: { title: "How Muslim Families Find a Halal Stay They Can Trust | AA Digital Network", description: "Families search for a Muslim-friendly stay once — and book with the host who answers first. Here is the funnel that wins the direct booking.", url: `https://aa-digital-network-website.pages.dev/blog/how-muslim-families-find-a-halal-stay-they-trust`, type: "article", siteName: "AA Digital Network", images: [`https://aa-digital-network-website.pages.dev/images/blog/how-muslim-families-find-a-halal-stay-they-trust.jpg`] },
};

import ArticleView from "@/components/ArticleView";
import { getArticle } from "@/data/articles";

const article = getArticle("how-muslim-families-find-a-halal-stay-they-trust")!;

export default function Page() {
  return <ArticleView article={article} />;
}
