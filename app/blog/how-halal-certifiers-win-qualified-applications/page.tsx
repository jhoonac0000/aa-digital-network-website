import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "How Halal Certifiers Win Qualified Applications | AA Digital Network",
  description: "Manufacturers are searching halal certification cost now, ahead of export deadlines. Here is the funnel we build so they apply to you.",
  alternates: { canonical: `https://aa-digital-network-website.pages.dev/blog/how-halal-certifiers-win-qualified-applications` },
  openGraph: { title: "How Halal Certifiers Win Qualified Applications | AA Digital Network", description: "Manufacturers are searching halal certification cost now, ahead of export deadlines. Here is the funnel we build so they apply to you.", url: `https://aa-digital-network-website.pages.dev/blog/how-halal-certifiers-win-qualified-applications`, type: "article", siteName: "AA Digital Network", images: [`https://aa-digital-network-website.pages.dev/images/blog/how-halal-certifiers-win-qualified-applications.jpg`] },
};

import ArticleView from "@/components/ArticleView";
import { getArticle } from "@/data/articles";

const article = getArticle("how-halal-certifiers-win-qualified-applications")!;

export default function Page() {
  return <ArticleView article={article} />;
}
