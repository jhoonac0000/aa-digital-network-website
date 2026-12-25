import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "How Swim Schools Fill Women-Only Off-Peak Blocks | AA Digital Network",
  description: "Women are searching for private, women-only swim lessons now. Here is the funnel we build so they find your pool and enrol for the term.",
  alternates: { canonical: `https://aa-digital-network-website.pages.dev/blog/how-swim-schools-fill-women-only-off-peak-blocks` },
  openGraph: { title: "How Swim Schools Fill Women-Only Off-Peak Blocks | AA Digital Network", description: "Women are searching for private, women-only swim lessons now. Here is the funnel we build so they find your pool and enrol for the term.", url: `https://aa-digital-network-website.pages.dev/blog/how-swim-schools-fill-women-only-off-peak-blocks`, type: "article", siteName: "AA Digital Network", images: [`https://aa-digital-network-website.pages.dev/images/blog/how-swim-schools-fill-women-only-off-peak-blocks.jpg`] },
};

import ArticleView from "@/components/ArticleView";
import { getArticle } from "@/data/articles";

const article = getArticle("how-swim-schools-fill-women-only-off-peak-blocks")!;

export default function Page() {
  return <ArticleView article={article} />;
}
