import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "How Muslim Cricket Academies Win More Enrollments | AA Digital Network",
  description: "One child pays about $3,000 a year — and parents try two or three academies in a month. Here is the funnel that wins the trial booking.",
  alternates: { canonical: `https://aa-digital-network-website.pages.dev/blog/how-muslim-cricket-academies-win-more-enrollments` },
  openGraph: { title: "How Muslim Cricket Academies Win More Enrollments | AA Digital Network", description: "One child pays about $3,000 a year — and parents try two or three academies in a month. Here is the funnel that wins the trial booking.", url: `https://aa-digital-network-website.pages.dev/blog/how-muslim-cricket-academies-win-more-enrollments`, type: "article", siteName: "AA Digital Network", images: [`https://aa-digital-network-website.pages.dev/images/blog/how-muslim-cricket-academies-win-more-enrollments.jpg`] },
};

import ArticleView from "@/components/ArticleView";
import { getArticle } from "@/data/articles";

const article = getArticle("how-muslim-cricket-academies-win-more-enrollments")!;

export default function Page() {
  return <ArticleView article={article} />;
}
