import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "How Bilingual Audiology Clinics Win Hearing Patients | AA Digital Network",
  description: "Adult children search for an audiologist who speaks their parents' language. Here is the bilingual funnel we build so they book with your clinic.",
  alternates: { canonical: `https://aa-digital-network-website.pages.dev/blog/how-bilingual-audiology-clinics-win-hearing-patients` },
  openGraph: { title: "How Bilingual Audiology Clinics Win Hearing Patients | AA Digital Network", description: "Adult children search for an audiologist who speaks their parents' language. Here is the bilingual funnel we build so they book with your clinic.", url: `https://aa-digital-network-website.pages.dev/blog/how-bilingual-audiology-clinics-win-hearing-patients`, type: "article", siteName: "AA Digital Network", images: [`https://aa-digital-network-website.pages.dev/images/blog/how-bilingual-audiology-clinics-win-hearing-patients.jpg`] },
};

import ArticleView from "@/components/ArticleView";
import { getArticle } from "@/data/articles";

const article = getArticle("how-bilingual-audiology-clinics-win-hearing-patients")!;

export default function Page() {
  return <ArticleView article={article} />;
}
