import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "How Hajj Travel Agencies Fill Their Groups | AA Digital Network",
  description: "40,000+ Americans applied for Hajj in 2023 — only about 4,000 went. Here is the funnel that puts your agency first when families choose.",
  alternates: { canonical: `https://aa-digital-network-website.pages.dev/blog/how-hajj-travel-agencies-fill-their-groups` },
  openGraph: { title: "How Hajj Travel Agencies Fill Their Groups | AA Digital Network", description: "40,000+ Americans applied for Hajj in 2023 — only about 4,000 went. Here is the funnel that puts your agency first when families choose.", url: `https://aa-digital-network-website.pages.dev/blog/how-hajj-travel-agencies-fill-their-groups`, type: "article", siteName: "AA Digital Network", images: [`https://aa-digital-network-website.pages.dev/images/blog/how-hajj-travel-agencies-fill-their-groups.jpg`] },
};

import ArticleView from "@/components/ArticleView";
import { getArticle } from "@/data/articles";

const article = getArticle("how-hajj-travel-agencies-fill-their-groups")!;

export default function Page() {
  return <ArticleView article={article} />;
}
