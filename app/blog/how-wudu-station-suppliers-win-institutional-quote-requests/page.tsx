import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "How Wudu Station Suppliers Win Institutional Quote Requests | AA Digital Network",
  description: "Hospitals, universities and airports are building prayer rooms now. Here is the B2B quote funnel we build so their estates teams find your wudu units first.",
  alternates: { canonical: `https://aa-digital-network-website.pages.dev/blog/how-wudu-station-suppliers-win-institutional-quote-requests` },
  openGraph: { title: "How Wudu Station Suppliers Win Institutional Quote Requests | AA Digital Network", description: "Hospitals, universities and airports are building prayer rooms now. Here is the B2B quote funnel we build so their estates teams find your wudu units first.", url: `https://aa-digital-network-website.pages.dev/blog/how-wudu-station-suppliers-win-institutional-quote-requests`, type: "article", siteName: "AA Digital Network", images: [`https://aa-digital-network-website.pages.dev/images/blog/how-wudu-station-suppliers-win-institutional-quote-requests.jpg`] },
};

import ArticleView from "@/components/ArticleView";
import { getArticle } from "@/data/articles";

const article = getArticle("how-wudu-station-suppliers-win-institutional-quote-requests")!;

export default function Page() {
  return <ArticleView article={article} />;
}
