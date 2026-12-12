import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "How Muslim Families Find a Family Lawyer They Trust | AA Digital Network",
  description: "Nikah contracts, mahr, custody, mediation — families search in private and book the attorney they can find. Here is the funnel that wins that consultation.",
  alternates: { canonical: `https://aa-digital-network-website.pages.dev/blog/how-muslim-families-find-a-family-lawyer-they-trust` },
  openGraph: { title: "How Muslim Families Find a Family Lawyer They Trust | AA Digital Network", description: "Nikah contracts, mahr, custody, mediation — families search in private and book the attorney they can find. Here is the funnel that wins that consultation.", url: `https://aa-digital-network-website.pages.dev/blog/how-muslim-families-find-a-family-lawyer-they-trust`, type: "article", siteName: "AA Digital Network", images: [`https://aa-digital-network-website.pages.dev/images/blog/how-muslim-families-find-a-family-lawyer-they-trust.jpg`] },
};

import ArticleView from "@/components/ArticleView";
import { getArticle } from "@/data/articles";

const article = getArticle("how-muslim-families-find-a-family-lawyer-they-trust")!;

export default function Page() {
  return <ArticleView article={article} />;
}
