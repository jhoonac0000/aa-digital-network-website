import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "How Halal Caterers and Meal-Prep Kitchens Win More Orders | AA Digital Network",
  description: "Families search for a halal caterer once — and order from whoever quotes first. Here is the funnel that wins the quote, the event and the weekly subscriber.",
  alternates: { canonical: `https://aa-digital-network-website.pages.dev/blog/how-halal-caterers-and-meal-prep-kitchens-win-more-orders` },
  openGraph: { title: "How Halal Caterers and Meal-Prep Kitchens Win More Orders | AA Digital Network", description: "Families search for a halal caterer once — and order from whoever quotes first. Here is the funnel that wins the quote, the event and the weekly subscriber.", url: `https://aa-digital-network-website.pages.dev/blog/how-halal-caterers-and-meal-prep-kitchens-win-more-orders`, type: "article", siteName: "AA Digital Network", images: [`https://aa-digital-network-website.pages.dev/images/blog/how-halal-caterers-and-meal-prep-kitchens-win-more-orders.jpg`] },
};

import ArticleView from "@/components/ArticleView";
import { getArticle } from "@/data/articles";

const article = getArticle("how-halal-caterers-and-meal-prep-kitchens-win-more-orders")!;

export default function Page() {
  return <ArticleView article={article} />;
}
