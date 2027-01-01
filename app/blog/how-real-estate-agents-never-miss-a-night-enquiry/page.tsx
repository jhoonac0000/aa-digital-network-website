import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "How Real Estate Agents Never Miss a Night Enquiry | AA Digital Network",
  description: "Buyers message at night and visit with whoever replies first. Here is the AI front desk we configure so your agency answers in seconds and books the visit.",
  alternates: { canonical: `https://aa-digital-network-website.pages.dev/blog/how-real-estate-agents-never-miss-a-night-enquiry` },
  openGraph: { title: "How Real Estate Agents Never Miss a Night Enquiry | AA Digital Network", description: "Buyers message at night and visit with whoever replies first. Here is the AI front desk we configure so your agency answers in seconds and books the visit.", url: `https://aa-digital-network-website.pages.dev/blog/how-real-estate-agents-never-miss-a-night-enquiry`, type: "article", siteName: "AA Digital Network", images: [`https://aa-digital-network-website.pages.dev/images/blog/how-real-estate-agents-never-miss-a-night-enquiry.jpg`] },
};

import ArticleView from "@/components/ArticleView";
import { getArticle } from "@/data/articles";

const article = getArticle("how-real-estate-agents-never-miss-a-night-enquiry")!;

export default function Page() {
  return <ArticleView article={article} />;
}
