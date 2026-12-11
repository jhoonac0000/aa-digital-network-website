import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "How Muslim Families Find Halal Life Protection They Trust | AA Digital Network",
  description: "Thousands of Muslim families want scholar-reviewed term life — and almost no agent is findable on Google. Here is the funnel that wins the consultation.",
  alternates: { canonical: `https://aa-digital-network-website.pages.dev/blog/how-muslim-families-find-halal-life-protection` },
  openGraph: { title: "How Muslim Families Find Halal Life Protection They Trust | AA Digital Network", description: "Thousands of Muslim families want scholar-reviewed term life — and almost no agent is findable on Google. Here is the funnel that wins the consultation.", url: `https://aa-digital-network-website.pages.dev/blog/how-muslim-families-find-halal-life-protection`, type: "article", siteName: "AA Digital Network", images: [`https://aa-digital-network-website.pages.dev/images/blog/how-muslim-families-find-halal-life-protection.jpg`] },
};

import ArticleView from "@/components/ArticleView";
import { getArticle } from "@/data/articles";

const article = getArticle("how-muslim-families-find-halal-life-protection")!;

export default function Page() {
  return <ArticleView article={article} />;
}
