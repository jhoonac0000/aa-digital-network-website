import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "How Yemeni Coffee Houses Win Late-Night Customers | AA Digital Network",
  description: "Yemeni coffee houses own the late-night hours nobody else wants. Here is the launch and local funnel we build so your city finds your café at 11 p.m.",
  alternates: { canonical: `https://aa-digital-network-website.pages.dev/blog/how-yemeni-coffee-houses-win-late-night-customers` },
  openGraph: { title: "How Yemeni Coffee Houses Win Late-Night Customers | AA Digital Network", description: "Yemeni coffee houses own the late-night hours nobody else wants. Here is the launch and local funnel we build so your city finds your café at 11 p.m.", url: `https://aa-digital-network-website.pages.dev/blog/how-yemeni-coffee-houses-win-late-night-customers`, type: "article", siteName: "AA Digital Network", images: [`https://aa-digital-network-website.pages.dev/images/blog/how-yemeni-coffee-houses-win-late-night-customers.jpg`] },
};

import ArticleView from "@/components/ArticleView";
import { getArticle } from "@/data/articles";

const article = getArticle("how-yemeni-coffee-houses-win-late-night-customers")!;

export default function Page() {
  return <ArticleView article={article} />;
}
