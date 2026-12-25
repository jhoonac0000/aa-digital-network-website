import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Books & Digital Products — AA Digital Network",
  description: "AA Digital Network books and digital products: an Islamic kids book and a Ramadan Planner 2027, currently in production. Honest previews, no fake listings.",
  alternates: { canonical: `https://aa-digital-network-website.pages.dev/books` },
  openGraph: { title: "Books & Digital Products — AA Digital Network", description: "AA Digital Network books and digital products: an Islamic kids book and a Ramadan Planner 2027, currently in production. Honest previews, no fake listings.", url: `https://aa-digital-network-website.pages.dev/books`, type: "website", siteName: "AA Digital Network", images: [`https://aa-digital-network-website.pages.dev/og.png`] },
};

import WhatsAppCta from "@/components/WhatsAppCta";

export default function BooksPage() {
  return (
    <div className="wrap page">
      <h1>Books &amp; digital products</h1>
      <p className="lead">
        Our first children&apos;s Islamic books are ready — in Hindi, Urdu and English,
        with Arabic duas in the original. Each book has a launch price, and readers who
        receive a promo code can download their copy free.
      </p>
      <div className="grid">
        <div className="card">
          <img src="/books/ramadan-activity-cover.jpg" alt="Ramadan Activity Book for Kids cover with mosque, crescent moon and lanterns" style={{ width: "100%", aspectRatio: "3 / 4", objectFit: "cover", objectPosition: "top", borderRadius: "8px", display: "block", marginBottom: "0.8rem" }} />
          <h3>Ramadan Activity Book for Kids</h3>
          <p>
            A 7-day starter journey for ages 4–8: one good deed every day, a Ramadan quiz,
            a good-deed tracker and a colouring page. Hindi, Urdu and English editions.
          </p>
          <p className="small"><strong>Launch price: $5.99</strong> — free download with a promo code.</p>
          <p><a className="btn btn-primary" href="https://readnest.rf.gd" target="_blank" rel="noopener noreferrer">Download with promo code</a></p>
        </div>
        <div className="card">
          <img src="/books/islamic-stories-cover.jpg" alt="30 Short Islamic Stories for Kids cover with mosque, palm tree and crescent moon" style={{ width: "100%", aspectRatio: "3 / 4", objectFit: "cover", objectPosition: "top", borderRadius: "8px", display: "block", marginBottom: "0.8rem" }} />
          <h3>30 Short Islamic Stories for Kids — Part 1</h3>
          <p>
            The first 10 original moral stories for ages 4–8: honesty, kindness, patience,
            sharing and dua — each ending with a simple lesson. Hindi, Urdu and English editions.
          </p>
          <p className="small"><strong>Launch price: $6.99</strong> — free download with a promo code.</p>
          <p><a className="btn btn-primary" href="https://readnest.rf.gd" target="_blank" rel="noopener noreferrer">Download with promo code</a></p>
        </div>
        <div className="card">
          <img src="/books/my-first-duas-cover.jpg" alt="My First Duas Book cover with open book and lanterns" style={{ width: "100%", aspectRatio: "3 / 4", objectFit: "cover", objectPosition: "top", borderRadius: "8px", display: "block", marginBottom: "0.8rem" }} />
          <h3>My First Duas Book</h3>
          <p>
            12 everyday duas for ages 4–8 with Arabic text and meaning: waking up, eating,
            entering the home and masjid, dua for parents and for knowledge.
            Hindi, Urdu and English editions.
          </p>
          <p className="small"><strong>Launch price: $4.99</strong> — free download with a promo code.</p>
          <p><a className="btn btn-primary" href="https://readnest.rf.gd" target="_blank" rel="noopener noreferrer">Download with promo code</a></p>
        </div>
      </div>
      <p className="lead">
        Promo-code download is live on our books platform, ReadNest. If you received a
        code from our YouTube channel, the Noor website or the Quran app, use it there
        to download free — and message us on WhatsApp if you need help.
      </p>
      <div className="grid">
        <div className="card">
          <h3>Ramadan Planner 2027</h3>
          <p>
            A printable planner for Ramadan: daily tracking, goals, and reflection pages.
            Planned price: $9.95. Planned release: December 2026 – January 2027.
          </p>
          <p className="small">
            <strong>Status:</strong> In production — sample pages will appear here as they are ready.
          </p>
        </div>
        <div className="card">
          <h3>The Honest Coin</h3>
          <p>
            Our first illustrated storybook for children. A little boy finds a shiny coin
            in the market — and learns that keeping a trust safe is worth more than any
            treasure. A fully original story about honesty, told simply for young hearts —
            never repackaged website articles. English launch edition, with a Roman-Urdu
            edition planned. Planned price: $12.95.
          </p>
          <p className="small">
            <strong>Coming January 2027</strong> — in production now. The first story spread
            will appear here as a free sample, and you can ask to be notified on WhatsApp
            when it launches.
          </p>
        </div>
      </div>
      <div className="cta-band">
        <h2>Get notified when a product launches</h2>
        <p>Message us on WhatsApp and tell us which product you want to hear about.</p>
        <WhatsAppCta message="Hi AA Digital Network, please notify me when your books/products launch." />
      </div>
    </div>
  );
}
