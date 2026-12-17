import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "How Women-Only Pelvic Health Practices Win More Bookings | AA Digital Network",
  description: "Women search privately for a female pelvic-health physiotherapist they can trust. Here is the dignified funnel we build so they find and book you.",
  alternates: { canonical: `https://aa-digital-network-website.pages.dev/blog/how-women-only-pelvic-health-practices-win-more-bookings` },
  openGraph: { title: "How Women-Only Pelvic Health Practices Win More Bookings | AA Digital Network", description: "Women search privately for a female pelvic-health physiotherapist they can trust. Here is the dignified funnel we build so they find and book you.", url: `https://aa-digital-network-website.pages.dev/blog/how-women-only-pelvic-health-practices-win-more-bookings`, type: "article", siteName: "AA Digital Network", images: [`https://aa-digital-network-website.pages.dev/images/blog/how-women-only-pelvic-health-practices-win-more-bookings.jpg`] },
};

import ArticleView from "@/components/ArticleView";
import { getArticle } from "@/data/articles";

const article = getArticle("how-women-only-pelvic-health-practices-win-more-bookings")!;

export default function Page() {
  return <ArticleView article={article} />;
}
