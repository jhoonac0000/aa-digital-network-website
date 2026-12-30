import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "How Bilingual DPC Practices Win Family Members | AA Digital Network",
  description: "Families are searching for a doctor who speaks their language at one clear family price. Here is the bilingual funnel we build so they join you.",
  alternates: { canonical: `https://aa-digital-network-website.pages.dev/blog/how-dpc-practices-win-family-members` },
  openGraph: { title: "How Bilingual DPC Practices Win Family Members | AA Digital Network", description: "Families are searching for a doctor who speaks their language at one clear family price. Here is the bilingual funnel we build so they join you.", url: `https://aa-digital-network-website.pages.dev/blog/how-dpc-practices-win-family-members`, type: "article", siteName: "AA Digital Network", images: [`https://aa-digital-network-website.pages.dev/images/blog/how-dpc-practices-win-family-members.jpg`] },
};

import ArticleView from "@/components/ArticleView";
import { getArticle } from "@/data/articles";

const article = getArticle("how-dpc-practices-win-family-members")!;

export default function Page() {
  return <ArticleView article={article} />;
}
