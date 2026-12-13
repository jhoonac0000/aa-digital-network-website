import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "How Halal Grocers and Butchers Win Pre-Orders on WhatsApp | AA Digital Network",
  description: "Your regulars already message “keep two kilos aside”. Here is the WhatsApp pre-order system that turns the queue into booked pickups before Ramadan.",
  alternates: { canonical: `https://aa-digital-network-website.pages.dev/blog/how-halal-grocers-and-butchers-win-pre-orders-on-whatsapp` },
  openGraph: { title: "How Halal Grocers and Butchers Win Pre-Orders on WhatsApp | AA Digital Network", description: "Your regulars already message “keep two kilos aside”. Here is the WhatsApp pre-order system that turns the queue into booked pickups before Ramadan.", url: `https://aa-digital-network-website.pages.dev/blog/how-halal-grocers-and-butchers-win-pre-orders-on-whatsapp`, type: "article", siteName: "AA Digital Network", images: [`https://aa-digital-network-website.pages.dev/images/blog/how-halal-grocers-and-butchers-win-pre-orders-on-whatsapp.jpg`] },
};

import ArticleView from "@/components/ArticleView";
import { getArticle } from "@/data/articles";

const article = getArticle("how-halal-grocers-and-butchers-win-pre-orders-on-whatsapp")!;

export default function Page() {
  return <ArticleView article={article} />;
}
