import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "How CDL Truck Driving Schools Fill Every Cohort | AA Digital Network",
  description: "Students are searching CDL school near me now, under new eligibility and English rules. Here is the compliant bilingual funnel we build so they enrol with you.",
  alternates: { canonical: `https://aa-digital-network-website.pages.dev/blog/how-cdl-truck-driving-schools-fill-every-cohort` },
  openGraph: { title: "How CDL Truck Driving Schools Fill Every Cohort | AA Digital Network", description: "Students are searching CDL school near me now, under new eligibility and English rules. Here is the compliant bilingual funnel we build so they enrol with you.", url: `https://aa-digital-network-website.pages.dev/blog/how-cdl-truck-driving-schools-fill-every-cohort`, type: "article", siteName: "AA Digital Network", images: [`https://aa-digital-network-website.pages.dev/images/blog/how-cdl-truck-driving-schools-fill-every-cohort.jpg`] },
};

import ArticleView from "@/components/ArticleView";
import { getArticle } from "@/data/articles";

const article = getArticle("how-cdl-truck-driving-schools-fill-every-cohort")!;

export default function Page() {
  return <ArticleView article={article} />;
}
