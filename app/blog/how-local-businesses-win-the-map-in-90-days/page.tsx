import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "How Local Businesses Win the Map in 90 Days | AA Digital Network",
  description: "Categories, tracking, service-plus-city pages, AI listings, reviews and local press — the 90-day checklist that puts a local business in the map pack.",
  alternates: { canonical: `https://aa-digital-network-website.pages.dev/blog/how-local-businesses-win-the-map-in-90-days` },
  openGraph: { title: "How Local Businesses Win the Map in 90 Days | AA Digital Network", description: "Categories, tracking, service-plus-city pages, AI listings, reviews and local press — the 90-day checklist that puts a local business in the map pack.", url: `https://aa-digital-network-website.pages.dev/blog/how-local-businesses-win-the-map-in-90-days`, type: "article", siteName: "AA Digital Network", images: [`https://aa-digital-network-website.pages.dev/images/blog/how-local-businesses-win-the-map-in-90-days.jpg`] },
};

import ArticleView from "@/components/ArticleView";
import { getArticle } from "@/data/articles";

const article = getArticle("how-local-businesses-win-the-map-in-90-days")!;

export default function Page() {
  return <ArticleView article={article} />;
}
