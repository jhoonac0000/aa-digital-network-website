import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "How Bilingual ABA Clinics Win Family Intakes | AA Digital Network",
  description: "Urdu- and Arabic-speaking parents are searching for ABA care that understands their family. Here is the intake funnel we build so they find your clinic.",
  alternates: { canonical: `https://aa-digital-network-website.pages.dev/blog/how-bilingual-aba-clinics-win-family-intakes` },
  openGraph: { title: "How Bilingual ABA Clinics Win Family Intakes | AA Digital Network", description: "Urdu- and Arabic-speaking parents are searching for ABA care that understands their family. Here is the intake funnel we build so they find your clinic.", url: `https://aa-digital-network-website.pages.dev/blog/how-bilingual-aba-clinics-win-family-intakes`, type: "article", siteName: "AA Digital Network", images: [`https://aa-digital-network-website.pages.dev/images/blog/how-bilingual-aba-clinics-win-family-intakes.jpg`] },
};

import ArticleView from "@/components/ArticleView";
import { getArticle } from "@/data/articles";

const article = getArticle("how-bilingual-aba-clinics-win-family-intakes")!;

export default function Page() {
  return <ArticleView article={article} />;
}
