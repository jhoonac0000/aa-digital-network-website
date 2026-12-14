import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "How Small Businesses Get Their Suspended Google Profile Back | AA Digital Network",
  description: "Your shop vanished from Google Maps overnight. Here is the rescue case we build — diagnosis, fixes, evidence and one clean appeal — in your language.",
  alternates: { canonical: `https://aa-digital-network-website.pages.dev/blog/how-small-businesses-get-their-suspended-google-profile-back` },
  openGraph: { title: "How Small Businesses Get Their Suspended Google Profile Back | AA Digital Network", description: "Your shop vanished from Google Maps overnight. Here is the rescue case we build — diagnosis, fixes, evidence and one clean appeal — in your language.", url: `https://aa-digital-network-website.pages.dev/blog/how-small-businesses-get-their-suspended-google-profile-back`, type: "article", siteName: "AA Digital Network", images: [`https://aa-digital-network-website.pages.dev/images/blog/how-small-businesses-get-their-suspended-google-profile-back.jpg`] },
};

import ArticleView from "@/components/ArticleView";
import { getArticle } from "@/data/articles";

const article = getArticle("how-small-businesses-get-their-suspended-google-profile-back")!;

export default function Page() {
  return <ArticleView article={article} />;
}
