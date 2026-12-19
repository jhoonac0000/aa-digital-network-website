import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "How Muslim-Friendly Recovery Programs Win Confidential Intakes | AA Digital Network",
  description: "Muslim families search for recovery help in private, at night, without shame. Here is the confidential intake funnel we build so they find your program.",
  alternates: { canonical: `https://aa-digital-network-website.pages.dev/blog/how-muslim-friendly-recovery-programs-win-confidential-intakes` },
  openGraph: { title: "How Muslim-Friendly Recovery Programs Win Confidential Intakes | AA Digital Network", description: "Muslim families search for recovery help in private, at night, without shame. Here is the confidential intake funnel we build so they find your program.", url: `https://aa-digital-network-website.pages.dev/blog/how-muslim-friendly-recovery-programs-win-confidential-intakes`, type: "article", siteName: "AA Digital Network", images: [`https://aa-digital-network-website.pages.dev/images/blog/how-muslim-friendly-recovery-programs-win-confidential-intakes.jpg`] },
};

import ArticleView from "@/components/ArticleView";
import { getArticle } from "@/data/articles";

const article = getArticle("how-muslim-friendly-recovery-programs-win-confidential-intakes")!;

export default function Page() {
  return <ArticleView article={article} />;
}
