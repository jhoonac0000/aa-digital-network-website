import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "How Muslim Families Find a Custom Home Builder They Trust | AA Digital Network",
  description: "One signed custom build is a $400k–$1M+ project — and families decide in a single evening search. Here is the funnel that wins the site visit.",
  alternates: { canonical: `https://aa-digital-network-website.pages.dev/blog/how-muslim-families-find-a-custom-home-builder-they-trust` },
  openGraph: { title: "How Muslim Families Find a Custom Home Builder They Trust | AA Digital Network", description: "One signed custom build is a $400k–$1M+ project — and families decide in a single evening search. Here is the funnel that wins the site visit.", url: `https://aa-digital-network-website.pages.dev/blog/how-muslim-families-find-a-custom-home-builder-they-trust`, type: "article", siteName: "AA Digital Network", images: [`https://aa-digital-network-website.pages.dev/images/blog/how-muslim-families-find-a-custom-home-builder-they-trust.jpg`] },
};

import ArticleView from "@/components/ArticleView";
import { getArticle } from "@/data/articles";

const article = getArticle("how-muslim-families-find-a-custom-home-builder-they-trust")!;

export default function Page() {
  return <ArticleView article={article} />;
}
