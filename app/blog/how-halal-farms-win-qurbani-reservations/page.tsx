import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "How Halal Farms Win Qurbani Reservations | AA Digital Network",
  description: "Families are reserving Qurbani online now. Here is the reservation funnel we build so they find your farm and pay a deposit early.",
  alternates: { canonical: `https://aa-digital-network-website.pages.dev/blog/how-halal-farms-win-qurbani-reservations` },
  openGraph: { title: "How Halal Farms Win Qurbani Reservations | AA Digital Network", description: "Families are reserving Qurbani online now. Here is the reservation funnel we build so they find your farm and pay a deposit early.", url: `https://aa-digital-network-website.pages.dev/blog/how-halal-farms-win-qurbani-reservations`, type: "article", siteName: "AA Digital Network", images: [`https://aa-digital-network-website.pages.dev/images/blog/how-halal-farms-win-qurbani-reservations.jpg`] },
};

import ArticleView from "@/components/ArticleView";
import { getArticle } from "@/data/articles";

const article = getArticle("how-halal-farms-win-qurbani-reservations")!;

export default function Page() {
  return <ArticleView article={article} />;
}
