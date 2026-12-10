import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "How Muslim CPAs Fill Their Tax-Season Calendar Before the IRS Opens | AA Digital Network",
  description: "Tax season 2027 opens in late January — and Ramadan falls right in the middle of it. Here is the funnel that fills a CPA's calendar first.",
  alternates: { canonical: `https://aa-digital-network-website.pages.dev/blog/how-muslim-cpas-fill-their-tax-season-calendar` },
  openGraph: { title: "How Muslim CPAs Fill Their Tax-Season Calendar Before the IRS Opens | AA Digital Network", description: "Tax season 2027 opens in late January — and Ramadan falls right in the middle of it. Here is the funnel that fills a CPA's calendar first.", url: `https://aa-digital-network-website.pages.dev/blog/how-muslim-cpas-fill-their-tax-season-calendar`, type: "article", siteName: "AA Digital Network", images: [`https://aa-digital-network-website.pages.dev/images/blog/how-muslim-cpas-fill-their-tax-season-calendar.jpg`] },
};

import ArticleView from "@/components/ArticleView";
import { getArticle } from "@/data/articles";

const article = getArticle("how-muslim-cpas-fill-their-tax-season-calendar")!;

export default function Page() {
  return <ArticleView article={article} />;
}
