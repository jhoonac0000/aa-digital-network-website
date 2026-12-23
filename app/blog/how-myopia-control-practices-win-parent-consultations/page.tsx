import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "How Myopia-Control Practices Win Parent Consultations | AA Digital Network",
  description: "Parents are searching for myopia control now. Here is the bilingual funnel we build so they find your practice and book a consultation.",
  alternates: { canonical: `https://aa-digital-network-website.pages.dev/blog/how-myopia-control-practices-win-parent-consultations` },
  openGraph: { title: "How Myopia-Control Practices Win Parent Consultations | AA Digital Network", description: "Parents are searching for myopia control now. Here is the bilingual funnel we build so they find your practice and book a consultation.", url: `https://aa-digital-network-website.pages.dev/blog/how-myopia-control-practices-win-parent-consultations`, type: "article", siteName: "AA Digital Network", images: [`https://aa-digital-network-website.pages.dev/images/blog/how-myopia-control-practices-win-parent-consultations.jpg`] },
};

import ArticleView from "@/components/ArticleView";
import { getArticle } from "@/data/articles";

const article = getArticle("how-myopia-control-practices-win-parent-consultations")!;

export default function Page() {
  return <ArticleView article={article} />;
}
