import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "How Ziyarat Tour Operators Fill Every Group | AA Digital Network",
  description: "22 million pilgrims reached Karbala for Arbaeen 2026 — yet most small ziyarat operators are invisible on Google.",
  alternates: { canonical: `https://aa-digital-network-website.pages.dev/blog/how-ziyarat-tour-operators-fill-every-group` },
  openGraph: { title: "How Ziyarat Tour Operators Fill Every Group | AA Digital Network", description: "22 million pilgrims reached Karbala for Arbaeen 2026 — yet most small ziyarat operators are invisible on Google.", url: `https://aa-digital-network-website.pages.dev/blog/how-ziyarat-tour-operators-fill-every-group`, type: "article", siteName: "AA Digital Network", images: [`https://aa-digital-network-website.pages.dev/images/blog/how-ziyarat-tour-operators-fill-every-group.jpg`] },
};

import ArticleView from "@/components/ArticleView";
import { getArticle } from "@/data/articles";

const article = getArticle("how-ziyarat-tour-operators-fill-every-group")!;

export default function Page() {
  return <ArticleView article={article} />;
}
