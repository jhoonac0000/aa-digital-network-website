import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "How Muslim Pharmacies Win Patients Who Transfer | AA Digital Network",
  description: "Her pharmacy closed — and 3,000 patients are searching for a new one tonight. Here is the funnel that wins the transfer.",
  alternates: { canonical: `https://aa-digital-network-website.pages.dev/blog/how-muslim-pharmacies-win-patients-who-transfer` },
  openGraph: { title: "How Muslim Pharmacies Win Patients Who Transfer | AA Digital Network", description: "Her pharmacy closed — and 3,000 patients are searching for a new one tonight. Here is the funnel that wins the transfer.", url: `https://aa-digital-network-website.pages.dev/blog/how-muslim-pharmacies-win-patients-who-transfer`, type: "article", siteName: "AA Digital Network", images: [`https://aa-digital-network-website.pages.dev/images/blog/how-muslim-pharmacies-win-patients-who-transfer.jpg`] },
};

import ArticleView from "@/components/ArticleView";
import { getArticle } from "@/data/articles";

const article = getArticle("how-muslim-pharmacies-win-patients-who-transfer")!;

export default function Page() {
  return <ArticleView article={article} />;
}
