import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "How Healthcare Career Schools Fill Every Cohort | AA Digital Network",
  description: "Learners are searching CNA classes near me now, ahead of January cohorts. Here is the bilingual funnel we build so they enrol with you.",
  alternates: { canonical: `https://aa-digital-network-website.pages.dev/blog/how-healthcare-career-schools-fill-every-cohort` },
  openGraph: { title: "How Healthcare Career Schools Fill Every Cohort | AA Digital Network", description: "Learners are searching CNA classes near me now, ahead of January cohorts. Here is the bilingual funnel we build so they enrol with you.", url: `https://aa-digital-network-website.pages.dev/blog/how-healthcare-career-schools-fill-every-cohort`, type: "article", siteName: "AA Digital Network", images: [`https://aa-digital-network-website.pages.dev/images/blog/how-healthcare-career-schools-fill-every-cohort.jpg`] },
};

import ArticleView from "@/components/ArticleView";
import { getArticle } from "@/data/articles";

const article = getArticle("how-healthcare-career-schools-fill-every-cohort")!;

export default function Page() {
  return <ArticleView article={article} />;
}
