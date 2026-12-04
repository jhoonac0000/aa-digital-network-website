import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "How Modest Bridal Boutiques Win More Appointments | AA Digital Network",
  description: "Brides search for a modest gown once — and book with the boutique that answers first. Here is the funnel that wins the appointment, the fitting and the sale.",
  alternates: { canonical: `https://aa-digital-network-website.pages.dev/blog/how-modest-bridal-boutiques-win-more-appointments` },
  openGraph: { title: "How Modest Bridal Boutiques Win More Appointments | AA Digital Network", description: "Brides search for a modest gown once — and book with the boutique that answers first. Here is the funnel that wins the appointment, the fitting and the sale.", url: `https://aa-digital-network-website.pages.dev/blog/how-modest-bridal-boutiques-win-more-appointments`, type: "article", siteName: "AA Digital Network", images: [`https://aa-digital-network-website.pages.dev/images/blog/how-modest-bridal-boutiques-win-more-appointments.jpg`] },
};

import ArticleView from "@/components/ArticleView";
import { getArticle } from "@/data/articles";

const article = getArticle("how-modest-bridal-boutiques-win-more-appointments")!;

export default function Page() {
  return <ArticleView article={article} />;
}
