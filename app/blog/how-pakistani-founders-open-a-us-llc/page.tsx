import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "How Pakistani Founders Open a US LLC Without the Confusion | AA Digital Network",
  description: "A Pakistani citizen can own a US LLC without an SSN or a US visit. State, EIN, address, banking and yearly costs, explained honestly.",
  alternates: { canonical: `https://aa-digital-network-website.pages.dev/blog/how-pakistani-founders-open-a-us-llc` },
  openGraph: { title: "How Pakistani Founders Open a US LLC Without the Confusion | AA Digital Network", description: "A Pakistani citizen can own a US LLC without an SSN or a US visit. State, EIN, address, banking and yearly costs, explained honestly.", url: `https://aa-digital-network-website.pages.dev/blog/how-pakistani-founders-open-a-us-llc`, type: "article", siteName: "AA Digital Network", images: [`https://aa-digital-network-website.pages.dev/images/blog/how-pakistani-founders-open-a-us-llc.jpg`] },
};

import ArticleView from "@/components/ArticleView";
import { getArticle } from "@/data/articles";

const article = getArticle("how-pakistani-founders-open-a-us-llc")!;

export default function Page() {
  return <ArticleView article={article} />;
}
