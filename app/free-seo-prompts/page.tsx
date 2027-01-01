import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Free SEO Prompts — 15 Copy-Paste Prompts | AA Digital Network",
  description: "15 free copy-paste SEO prompts for keyword research, titles, content briefs, FAQs, internal links, Google Business Profile and more. No sign-up.",
  alternates: { canonical: `https://aa-digital-network-website.pages.dev/free-seo-prompts` },
  openGraph: { title: "Free SEO Prompts — 15 Copy-Paste Prompts | AA Digital Network", description: "15 free copy-paste SEO prompts for keyword research, titles, content briefs, FAQs, internal links, Google Business Profile and more. No sign-up.", url: `https://aa-digital-network-website.pages.dev/free-seo-prompts`, type: "website", siteName: "AA Digital Network", images: [`https://aa-digital-network-website.pages.dev/og.png`] },
};

import Link from "next/link";
import JsonLd from "@/components/JsonLd";
import CopyPrompt from "@/components/CopyPrompt";
import WhatsAppCta from "@/components/WhatsAppCta";

const PROMPTS: { title: string; use: string; text: string }[] = [
  {
    title: "1. Keyword ideas from one seed word",
    use: "Start here when you only have a rough topic.",
    text: "Act as an SEO keyword researcher. My business is [what you sell] in [city/country] for [who buys]. From the seed topic \"[seed keyword]\", give me 30 keyword ideas grouped by intent: ready-to-buy, comparing options, and learning. For each keyword add one line on why a real customer would search it. No invented search volumes.",
  },
  {
    title: "2. Check the search intent",
    use: "Before writing, so the page matches what searchers actually want.",
    text: "For the keyword \"[keyword]\", tell me the search intent: is the searcher trying to buy, compare, learn, or find a place? What kind of page usually wins for this search — a service page, a guide, a list, or a product page? List the 5 questions that page must answer in the first screen.",
  },
  {
    title: "3. Title tag and meta description",
    use: "For any page that needs a better Google listing.",
    text: "Write 5 title tags (under 60 characters) and 5 meta descriptions (under 155 characters) for this page: [paste page topic or URL text]. Target keyword: [keyword]. City if local: [city]. Make them honest — no clickbait, no fake promises, no ALL CAPS. Mark the one you recommend and say why in one line.",
  },
  {
    title: "4. Content brief for a writer",
    use: "Hand this brief to a writer or use it yourself.",
    text: "Create a content brief for an article targeting \"[keyword]\" for [audience]. Include: search intent, a working title, H2/H3 outline, the main question to answer in the first 100 words, 5 sub-questions to cover, 3 internal-link ideas, and what NOT to include. Keep it practical — no filler sections.",
  },
  {
    title: "5. FAQ section that earns its place",
    use: "Real questions, short honest answers.",
    text: "For a page about [topic] targeting [audience], write 6 FAQs a real customer would ask before buying or booking. Answer each in 40-60 words, plain language, no sales talk. If an answer depends on price or location, say so honestly instead of inventing numbers.",
  },
  {
    title: "6. Internal linking plan",
    use: "Connect your pages so Google and visitors find the important ones.",
    text: "Here are my pages: [paste list of page titles/URLs]. My most important page is [main page]. Suggest internal links: which pages should link to it, with natural anchor text (not the exact keyword every time), and where in the text the link fits. Also flag any page that links nowhere.",
  },
  {
    title: "7. Google Business Profile description",
    use: "For local businesses that want calls from Google Maps.",
    text: "Write a Google Business Profile description (under 750 characters) for [business name], a [type of business] in [city] serving [areas]. Services: [list]. Tone: friendly and specific. Mention what makes us different: [real difference]. No keyword stuffing, no fake claims like \"best in city\".",
  },
  {
    title: "8. Reply to Google reviews",
    use: "Polite replies that also help local SEO.",
    text: "Write a short reply to this Google review for my [type of business] in [city]: \"[paste review]\". Thank the customer by name if given, mention the service they used naturally, and invite them back. If the review is negative, apologise once, state what we will fix, and offer a phone/WhatsApp contact. Under 60 words.",
  },
  {
    title: "9. Blog outline from a customer question",
    use: "Turn one real question into a useful article.",
    text: "A customer asked: \"[paste question]\". Turn it into a blog outline for [audience]: a clear title, the direct answer in the first paragraph, 4-6 H2 sections, one practical checklist, and a soft closing that points to [service/page]. Mark where a photo or example would help.",
  },
  {
    title: "10. Product or service description",
    use: "Descriptions that sell without exaggerating.",
    text: "Write a 120-word description for [product/service]. Buyer: [who]. Main benefit: [benefit]. Details: [size/price/what is included]. Tone: clear and warm. Use the keyword \"[keyword]\" once, naturally. Do not invent features, awards, or customer numbers.",
  },
  {
    title: "11. Image alt text in bulk",
    use: "Accessibility and image search, done properly.",
    text: "Write alt text (under 125 characters each) for these images on a page about [topic]: 1) [describe image] 2) [describe image] 3) [describe image]. Describe what is actually in each image for someone who cannot see it. Do not start with \"image of\" and do not stuff keywords.",
  },
  {
    title: "12. Local landing page sections",
    use: "One honest page per city or area you serve.",
    text: "Plan a landing page for [service] in [city]. Sections: headline with city + service, who it is for, what is included, areas covered, how booking works, 4 local FAQs, and a call/WhatsApp call-to-action. Tell me what must be genuinely different from my other city pages so it is not a copy-paste duplicate.",
  },
  {
    title: "13. Competitor gap check",
    use: "See what ranking pages cover that yours does not.",
    text: "Compare my page [paste your text or outline] with what a searcher for \"[keyword]\" needs. List: questions they answer that I do not, sections I should add, claims I make without proof, and anything I can cut. Do not tell me to copy a competitor — tell me how to be more useful.",
  },
  {
    title: "14. Turn Search Console queries into fixes",
    use: "Use the long, question-style searches people already type.",
    text: "These are real queries from my Google Search Console with impressions but few clicks: [paste queries]. Group them by topic. For each group, tell me: which existing page should answer it, what direct answer to add near the top, and whether a new page is justified. Prioritise by impressions.",
  },
  {
    title: "15. Plain-English page audit",
    use: "A quick second pair of eyes on one page.",
    text: "Audit this page text like an honest SEO consultant: [paste page text]. Check: one clear topic, title/H1 match, first paragraph answers the search, headings in logical order, readable sentences, a clear next step for the visitor. Give me the 5 fixes that matter most, in order, with example rewrites. No ranking guarantees.",
  },
];

const FAQS = [
  {
    q: "Are these prompts really free?",
    a: "Yes. All 15 prompts are on this page — copy them, use them in ChatGPT, Gemini, Claude or any AI tool, and keep them. No sign-up and no email required.",
  },
  {
    q: "Will these prompts rank my website on Google?",
    a: "No prompt can guarantee rankings, and anyone who promises that is not being honest. These prompts help you do the real work faster — better keywords, clearer pages, useful FAQs. Rankings still depend on your site, your competition and the quality of what you publish.",
  },
  {
    q: "What do I replace in the square brackets?",
    a: "Every [bracket] is a placeholder for your own details — your business, city, keyword or page text. The more specific and honest your inputs, the more useful the output. Never paste passwords or customer private data into an AI tool.",
  },
  {
    q: "Can you just do the SEO for me?",
    a: "Yes — that is our day job. Message us on WhatsApp with your website address and we will reply with honest first advice, free, before any quote.",
  },
];

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQS.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
};

export default function FreeSeoPromptsPage() {
  return (
    <div className="wrap page">
      <JsonLd data={faqJsonLd} />
      <h1>Free SEO prompts — 15 copy-paste prompts</h1>
      <p className="lead">
        The same kind of prompts we use in our own SEO work, free for you: keyword research,
        titles, content briefs, FAQs, internal links, Google Business Profile and more.
        Replace the [brackets] with your details and paste into your favourite AI tool.
        No sign-up, no email, no ranking promises — just useful work, faster.
      </p>
      <p className="above-fold-cta">
        <WhatsAppCta message="Hi AA Digital Network, I used your free SEO prompts and would like help with my website SEO." label="Want us to do your SEO? Chat on WhatsApp — +92 333 7476228" />
      </p>

      {PROMPTS.map((p) => (
        <section key={p.title}>
          <h2>{p.title}</h2>
          <p>{p.use}</p>
          <CopyPrompt text={p.text} />
        </section>
      ))}

      <div className="cta-band">
        <h2>Prompts help. A plan finishes the job.</h2>
        <p>
          If you would rather hand the whole thing over — audit, keywords, pages and links —
          send us your website address on WhatsApp. The first reply is free, honest advice.
        </p>
        <WhatsAppCta message="Hi AA Digital Network, here is my website. Please give me your honest first advice on its SEO." label="Chat on WhatsApp — +92 333 7476228" />
      </div>

      <h2>Common questions</h2>
      {FAQS.map((f) => (
        <details className="faq" key={f.q}>
          <summary>{f.q}</summary>
          <p>{f.a}</p>
        </details>
      ))}

      <h2>More free help</h2>
      <p>
        <Link href="/free-website-check">Free Website SEO &amp; GEO Check →</Link>
        {" · "}
        <Link href="/services/white-label-seo">White-Label SEO →</Link>
        {" · "}
        <Link href="/tools">More free tools →</Link>
      </p>
    </div>
  );
}
