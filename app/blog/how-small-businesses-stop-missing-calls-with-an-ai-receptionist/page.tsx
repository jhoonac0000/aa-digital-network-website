import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "How Small Businesses Stop Missing Calls | AA Digital Network",
  description: "Your phone misses 62% of calls — and most callers never ring back. Here is the AI receptionist setup that answers in Urdu, Arabic and English.",
  alternates: { canonical: `https://aa-digital-network-website.pages.dev/blog/how-small-businesses-stop-missing-calls-with-an-ai-receptionist` },
  openGraph: { title: "How Small Businesses Stop Missing Calls | AA Digital Network", description: "Your phone misses 62% of calls — and most callers never ring back. Here is the AI receptionist setup that answers in Urdu, Arabic and English.", url: `https://aa-digital-network-website.pages.dev/blog/how-small-businesses-stop-missing-calls-with-an-ai-receptionist`, type: "article", siteName: "AA Digital Network", images: [`https://aa-digital-network-website.pages.dev/images/blog/how-small-businesses-stop-missing-calls-with-an-ai-receptionist.jpg`] },
};

import ArticleView from "@/components/ArticleView";
import { getArticle } from "@/data/articles";

const article = getArticle("how-small-businesses-stop-missing-calls-with-an-ai-receptionist")!;

export default function Page() {
  return <ArticleView article={article} />;
}
