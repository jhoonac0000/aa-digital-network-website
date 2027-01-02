export interface Service {
  slug: string; name: string; short: string;
  problem: string[]; audiences: string[]; deliverables: string[]; proof: string;
  priceLabel: string; priceNote: string;
  process: { title: string; text: string }[];
  faqs: { q: string; a: string }[]; related: string[]; isNew: boolean;
  image?: string; imageAlt?: string; imageCaption?: string;
  extraImages?: { after: string; src: string; alt: string; caption: string }[];
}

export const SERVICES: Service[] = [
  {
    "slug": "website-development",
    "name": "Website Development",
    "short": "Fast, SEO-ready websites for small businesses — built to bring enquiries, not just look good.",
    "problem": [
      "Most small business websites are either missing, outdated, or so slow that visitors leave before they read a single line. Every week without a proper website is a week of customers choosing a competitor who looks more trustworthy online.",
      "A good business website does three jobs: it explains what you do in seconds, it proves you are real, and it makes it easy to contact you. If your site fails any of these, it is costing you work."
    ],
    "audiences": [
      "Local shops and clinics",
      "Coaches and consultants",
      "Trades and home services",
      "Startups launching a first site"
    ],
    "deliverables": [
      "Mobile-first website, typically 5 to 10 pages, built around your services",
      "Clear contact and WhatsApp enquiry paths on every page",
      "On-page SEO basics: titles, descriptions, headings and sitemap",
      "Fast loading static pages — no heavy plugins slowing things down",
      "Your domain is included for the first year, registered in your own name — it always stays yours; from year two it renews under our care arrangement, and we remind you before it expires",
      "A short handover note so you know how to request changes"
    ],
    "proof": "Our own showcase site Noor Islamic Website is built on this same approach — original content, free tools, and steady Google indexing. We also built five demo business sites you can browse on the Work page.",
    "priceLabel": "Custom quote",
    "priceNote": "Price depends on pages, features and content. Message us on WhatsApp with your business type and we will give you a clear quote — no obligation.",
    "process": [
      {
        "title": "Tell us what you need",
        "text": "Message us on WhatsApp: your business, your services, and any site you like. We reply with questions, not a sales pitch."
      },
      {
        "title": "We build and you review",
        "text": "We build the site and share a preview link. You ask for changes and we refine until it feels right."
      },
      {
        "title": "Launch and support",
        "text": "We launch the site, submit it for indexing, and stay available for updates and small fixes."
      }
    ],
    "faqs": [
      {
        "q": "How long does a website take?",
        "a": "Most small business sites take one to two weeks from confirmed content. Larger sites take longer — we give you a timeline before we start."
      },
      {
        "q": "Do I own my website?",
        "a": "Yes. The site, its content and its domain are yours. We simply build and maintain them for you."
      },
      {
        "q": "Will my site show up on Google?",
        "a": "We build every site with SEO basics and submit it for indexing. Rankings take time and depend on competition — we never promise a position."
      },
      {
        "q": "Can you update my existing site?",
        "a": "Yes. We can rebuild it properly or improve what you have, depending on what makes more sense for you."
      }
    ],
    "related": [
      "ada-accessibility",
      "white-label-seo"
    ],
    "isNew": false
  },
  {
    "slug": "ad-videos",
    "name": "Digital Ad Videos",
    "short": "Short social media ad videos in Urdu and English that stop the scroll and explain your offer fast.",
    "problem": [
      "People skip most ads in the first three seconds. A shaky phone clip with no hook, no captions and no clear offer does not sell — it just gets scrolled past.",
      "A good ad video earns attention first and explains second: a strong opening, one clear message, and a visible next step. That is what we build."
    ],
    "audiences": [
      "Local shops and restaurants",
      "Online sellers and brands",
      "Clinics and service businesses",
      "Creators promoting a product"
    ],
    "deliverables": [
      "Short ad videos for Facebook, Instagram, TikTok and YouTube",
      "Voiceover plus on-screen text and captions in Urdu or English",
      "A strong opening hook in the first three seconds",
      "Ready-to-post formats for each platform you use"
    ],
    "proof": "We produce ad-style videos for our own channels and client demos, with voiceover-led editing rather than raw clips. Samples are on the Work page.",
    "priceLabel": "Custom quote",
    "priceNote": "Price depends on length, voiceover and number of versions. Tell us your product and platform on WhatsApp for a clear quote.",
    "process": [
      {
        "title": "Tell us the offer",
        "text": "Share your product, your audience and the one action you want viewers to take."
      },
      {
        "title": "Script, voice and edit",
        "text": "We write a short script, record the voiceover and edit the video with captions and music."
      },
      {
        "title": "Review and deliver",
        "text": "You review a preview, we revise, and you receive final files ready to post."
      }
    ],
    "faqs": [
      {
        "q": "Which languages do you support?",
        "a": "Urdu and English. Urdu videos use natural voiceover with on-screen text."
      },
      {
        "q": "How long are the videos?",
        "a": "Mostly 30 to 60 seconds — the length that works best for social feeds. Longer versions are possible on request."
      },
      {
        "q": "Do you write the script?",
        "a": "Yes. We write a short, simple script around your offer and confirm it with you before recording."
      },
      {
        "q": "Can I ask for changes?",
        "a": "Yes — revisions are part of the process. We refine until the video says what you want it to say."
      }
    ],
    "related": [
      "video-editing",
      "website-development"
    ],
    "isNew": false
  },
  {
    "slug": "guest-posting",
    "name": "Guest Posting & Backlinks",
    "short": "Real guest posts on real sites — original articles that earn backlinks and referral traffic.",
    "problem": [
      "Buying cheap backlink packages usually means spammy sites, copied content and links that disappear. Google ignores most of them, and some can hurt your site.",
      "Real backlinks come from real articles on real sites that accept genuine contributions. That takes outreach, original writing and patience — which is exactly what this service does."
    ],
    "audiences": [
      "SEO agencies needing placements",
      "Site owners building authority",
      "Bloggers and niche brands",
      "Businesses investing in long-term SEO"
    ],
    "deliverables": [
      "Outreach to relevant, real websites in your niche",
      "A fully original article written for the host site",
      "Placement report with the live link once published",
      "Only free or fairly priced placements — no link farms, no copied content"
    ],
    "proof": "Our own site Noor grew its early presence through the same approach: original articles, honest outreach, and no shortcuts. We apply the same standard to client placements.",
    "priceLabel": "Custom quote",
    "priceNote": "Price depends on the site, article length and niche. Message us on WhatsApp with your site and target topics for a quote.",
    "process": [
      {
        "title": "Share your site and topics",
        "text": "Tell us your website, niche and the topics you want covered."
      },
      {
        "title": "Outreach and writing",
        "text": "We contact relevant sites and write an original article tailored to each one."
      },
      {
        "title": "Placement report",
        "text": "When a post goes live, you receive the link and a short report. No placement, no charge for that placement."
      }
    ],
    "faqs": [
      {
        "q": "Are the links permanent?",
        "a": "Placements are on real sites and normally stay live. If a link is removed, tell us and we will look into a replacement."
      },
      {
        "q": "Do you use AI-spun or copied content?",
        "a": "No. Every article is written originally for the host site. Copied content helps nobody."
      },
      {
        "q": "How long does a placement take?",
        "a": "Outreach and editorial review take time — usually a few weeks per placement. We report progress honestly."
      },
      {
        "q": "Do you guarantee rankings?",
        "a": "No. Backlinks support SEO, but rankings depend on many factors. We promise real work, not positions."
      }
    ],
    "related": [
      "white-label-seo",
      "website-development"
    ],
    "isNew": false
  },
  {
    "slug": "ada-accessibility",
    "name": "ADA Accessibility Audits",
    "short": "Website accessibility audits and fixes to WCAG 2.2 AA — clearer for every visitor, stronger for your business.",
    "problem": [
      "Millions of people browse with screen readers, keyboards, or low vision. If your site has poor contrast, missing labels or keyboard traps, those visitors simply cannot use it — and in the US, inaccessible sites also attract demand letters.",
      "An audit finds the real barriers on your site, page by page, and fixes them in priority order. It does not make legal claims — it makes your site genuinely easier to use."
    ],
    "audiences": [
      "US small and mid-size businesses",
      "Clinics and professional practices",
      "Restaurants and local services",
      "Agencies serving US clients"
    ],
    "deliverables": [
      "A full accessibility scan report with every issue listed and explained",
      "Fixes for the issues found, in priority order — critical issues first",
      "A plain-language summary you can share with your team",
      "Optional monthly monitoring so new issues are caught early"
    ],
    "proof": "We start with a free scan report for US businesses — you see the actual issues on your site before you pay anything. That report is the proof of the work.",
    "priceLabel": "Audit + fix from $499–$899",
    "priceNote": "One-time audit and fix starts at $499 depending on site size. Monthly monitoring is $99–$199 per month. Request a free scan first and decide with the facts in front of you.",
    "process": [
      {
        "title": "Free scan report",
        "text": "Share your website. We run a full scan and send you the real issues found — free, no obligation."
      },
      {
        "title": "Audit and fix",
        "text": "We work through the issues in priority order and verify the fixes with a re-scan."
      },
      {
        "title": "Monitor monthly (optional)",
        "text": "Monthly monitoring catches new issues as your site changes, with a short report each month."
      }
    ],
    "faqs": [
      {
        "q": "Will this make my site lawsuit-proof?",
        "a": "No — and nobody honest can promise that. What we do is improve your site toward WCAG 2.2 AA and keep monitoring it, which genuinely reduces risk and helps real visitors."
      },
      {
        "q": "What standard do you audit against?",
        "a": "WCAG 2.2 AA — the widely used accessibility standard for websites."
      },
      {
        "q": "How long does a fix take?",
        "a": "Most small business sites take one to two weeks, depending on how many issues the scan finds."
      },
      {
        "q": "What if my site changes later?",
        "a": "That is what monthly monitoring is for. New pages and plugins can introduce new issues, and we catch them early."
      }
    ],
    "related": [
      "website-development",
      "medical-billing-leads"
    ],
    "isNew": false
  },
  {
    "slug": "medical-billing-leads",
    "name": "Medical Billing Lead Generation",
    "short": "Researched leads for US medical billing services — practices that actually need billing help.",
    "problem": [
      "Medical billing companies waste hours chasing practices that already have billing solved, or that are too small to be a fit. Cold lists without research burn time and morale.",
      "Good lead generation starts with fit: the right practice size, the right specialty, and a real reason to talk. We research first, then hand over leads worth calling."
    ],
    "audiences": [
      "Medical billing companies",
      "Revenue cycle management firms",
      "Healthcare BPO providers",
      "Consultants serving US practices"
    ],
    "deliverables": [
      "Researched lead lists matched to your ideal practice profile",
      "Practice details that matter: specialty, size signals and contact routes",
      "Leads delivered in a clean sheet, ready for your outreach team",
      "A short note on why each lead fits, where it is clear"
    ],
    "proof": "We run the same research discipline across our outreach lines: named prospects, verified details, and no bulk-scraped junk. Ask for a small sample list first and judge the quality yourself.",
    "priceLabel": "Custom quote",
    "priceNote": "Price depends on volume and research depth. Message us on WhatsApp with your ideal practice profile for a quote.",
    "process": [
      {
        "title": "Define your ideal practice",
        "text": "Tell us the specialties, sizes and states you serve best."
      },
      {
        "title": "Research and verify",
        "text": "We research and verify practices against that profile and build your list."
      },
      {
        "title": "Deliver and refine",
        "text": "You receive the list, work it, and tell us what converts — we refine the next batch around that."
      }
    ],
    "faqs": [
      {
        "q": "Are the leads verified?",
        "a": "We verify the practice details we list. Contact details change over time, so we note the verification date on every batch."
      },
      {
        "q": "Do you do the outreach too?",
        "a": "This service is lead research and lists. Outreach support can be discussed separately if you need it."
      },
      {
        "q": "How many leads can I get?",
        "a": "That depends on your niche and geography. We tell you honestly what volume is realistic before you pay."
      },
      {
        "q": "What do you need from me to start?",
        "a": "Your ideal practice profile: specialties, practice sizes, and any states you do or do not serve."
      }
    ],
    "related": [
      "ada-accessibility",
      "guest-posting"
    ],
    "isNew": false
  },
  {
    "slug": "automation",
    "name": "AI Automation",
    "short": "Practical AI and workflow automation that answers leads fast, books appointments and removes repetitive work — running day and night, not just office hours.",
    "problem": [
      "Small teams lose work in the gaps: a lead waits hours for a reply, a missed call never gets a message back, appointments are confirmed by hand, and the same data is typed into three places. Each gap quietly costs customers.",
      "Good automation closes one gap at a time: a new enquiry gets an instant, useful reply, a missed call triggers a message, reminders go out on their own, and routine jobs run in the background. It does not replace your team — it stops work from slipping through."
    ],
    "audiences": [
      "Clinics, salons and appointment businesses",
      "Home services and trades",
      "Coaches, consultants and small agencies",
      "Creators and teams posting on a schedule"
    ],
    "deliverables": [
      "Speed-to-lead: new form, message or missed-call enquiries get an instant reply and are logged for follow-up",
      "Website AI chatbot that answers common questions, captures details and points visitors to booking",
      "Appointment reminders and no-show recovery, plus review requests after completed work",
      "Routine workflows: posting schedules, email sequences, and form-to-sheet or CRM entries",
      "A documented workflow built for your exact task, with notes on what triggers it and what can fail",
      "Hosting set up so your automation keeps running day and night — not on a personal laptop"
    ],
    "proof": "We run our own publishing and outreach workflows on automation — including a YouTube Shorts scheduler that uploads from a queue sheet. We build for clients the way we build for ourselves.",
    "priceLabel": "Custom quote",
    "priceNote": "Every job starts with a free audit: we look at the manual work, name the one workflow worth automating first, and quote it plainly. Hosting costs are explained before you pay anything.",
    "process": [
      {
        "title": "Free audit first",
        "text": "Tell us the manual job that eats your time. We check it and name the first workflow worth building — if automation will not help, we say so."
      },
      {
        "title": "We build and test",
        "text": "We build the workflow and test it with real data before it touches your customers."
      },
      {
        "title": "Handover and monthly care",
        "text": "You get the workflow plus notes, and monthly care keeps it running, fixed and improved as your tools change."
      }
    ],
    "faqs": [
      {
        "q": "Which tools do you use?",
        "a": "n8n, Zapier or Make — whichever fits your job and budget. We explain the cheapest honest option for your case, including what the tool itself costs."
      },
      {
        "q": "Does it stop if a computer is switched off?",
        "a": "No. Client workflows run on cloud hosting, not on a personal computer, so they keep working day and night."
      },
      {
        "q": "What if a workflow breaks?",
        "a": "Tools change and logins expire — that is normal. Monthly care covers monitoring and fixes, and every handover includes notes on common failures."
      },
      {
        "q": "Do you guarantee more sales or bookings?",
        "a": "No. Automation makes sure enquiries are answered fast and nothing slips through — results still depend on your offer, prices and market. We promise real work, not outcomes."
      },
      {
        "q": "Can you automate social posting?",
        "a": "Yes — scheduled posting from a sheet is one of the most common jobs, and one we run ourselves daily."
      }
    ],
    "related": [
      "video-editing",
      "website-development"
    ],
    "isNew": false
  },
  {
    "slug": "video-editing",
    "name": "Short-Form Video Editing",
    "short": "Reels and Shorts edited to hold attention — clean cuts, captions, hooks and pacing that fit each platform.",
    "problem": [
      "Raw footage rarely performs. Long pauses, no captions, and a slow opening lose viewers before your message lands — especially with sound off, which is how many people watch.",
      "Good short-form editing is invisible: tight cuts, readable captions, a hook in the first seconds, and pacing that matches the platform. That is the whole service."
    ],
    "audiences": [
      "Creators posting Reels and Shorts",
      "Small businesses doing social video",
      "Coaches and educators",
      "Agencies needing editing capacity"
    ],
    "deliverables": [
      "Edited vertical videos ready for Reels, Shorts and TikTok",
      "Captions burned in, in a clean readable style",
      "Hook-first openings and tight pacing",
      "Revisions until the video feels right"
    ],
    "proof": "We edit short-form video for our own channels, where pacing and captions decide whether a viewer stays. Samples are on the Work page.",
    "priceLabel": "Custom quote",
    "priceNote": "Price depends on video count, length and turnaround. Share a sample clip on WhatsApp for a clear quote.",
    "process": [
      {
        "title": "Send your footage",
        "text": "Share your raw clips and tell us the message and platform."
      },
      {
        "title": "We edit and caption",
        "text": "We cut, caption and pace the video for that platform's audience."
      },
      {
        "title": "Review and final files",
        "text": "You review, we revise, and you receive final files ready to post."
      }
    ],
    "faqs": [
      {
        "q": "What footage do you need?",
        "a": "Raw clips from your phone or camera are fine. Tell us the key message and we handle the rest."
      },
      {
        "q": "Do you add captions?",
        "a": "Yes — captions are included, styled to be readable on small screens."
      },
      {
        "q": "How fast is delivery?",
        "a": "Most single videos take a few days. Larger batches get a schedule we agree on first."
      },
      {
        "q": "Can you match my existing style?",
        "a": "Yes. Share a video you like and we will match its pacing and caption style."
      }
    ],
    "related": [
      "ad-videos",
      "automation"
    ],
    "isNew": false
  },
  {
    "slug": "white-label-seo",
    "name": "White-Label SEO",
    "short": "SEO done under your agency's brand — reports, content and links your clients see as yours.",
    "problem": [
      "Small agencies lose SEO work because hiring an in-house specialist is expensive, and freelancers vary wildly in quality. Clients still ask for SEO every week.",
      "White-label SEO solves this quietly: we do the work, you keep the client relationship, and every report carries your brand. Your clients never need to know we exist."
    ],
    "audiences": [
      "Web design agencies",
      "Marketing freelancers",
      "Small digital agencies",
      "Consultants adding SEO to their offer"
    ],
    "deliverables": [
      "Monthly SEO work: on-page fixes, content guidance and link building",
      "White-label reports under your agency's brand",
      "Clear monthly summaries you can forward to clients",
      "Honest communication about what is improving and what is not"
    ],
    "proof": "Our own site Noor is our working proof: original content, steady indexing, and a clean technical setup — the same standard we apply to white-label work.",
    "priceLabel": "Custom quote",
    "priceNote": "Monthly retainers depend on the client's site and goals. Tell us your client type on WhatsApp and we will scope it.",
    "process": [
      {
        "title": "Tell us about your client",
        "text": "Share the client's site, niche and goals — under NDA if you need one."
      },
      {
        "title": "We plan and execute",
        "text": "We agree a monthly scope, then do the work: fixes, content direction and outreach."
      },
      {
        "title": "You report to your client",
        "text": "You receive a branded monthly report to forward. We stay behind the scenes."
      }
    ],
    "faqs": [
      {
        "q": "Will my clients know about you?",
        "a": "No. All reports and communication are under your brand. We never contact your clients directly."
      },
      {
        "q": "What SEO work do you actually do?",
        "a": "On-page improvements, content direction, and genuine outreach-based links. No link farms, no copied content, no ranking guarantees."
      },
      {
        "q": "Can I start with one client?",
        "a": "Yes. Start with one client, judge the quality, and scale from there."
      },
      {
        "q": "How do you report results?",
        "a": "A monthly branded report: what was done, what changed, and what is next. Plain language, no vanity metrics."
      }
    ],
    "related": [
      "guest-posting",
      "website-development"
    ],
    "isNew": false
  },
  {
    "slug": "grant-prospect-research",
    "name": "Grant Prospect Research",
    "short": "A researched shortlist of grants your organisation can actually win — matched to your mission, budget and eligibility.",
    "problem": [
      "Nonprofits and community organisations waste weeks applying for grants they were never eligible for, or never find the funders that would have said yes. Grant databases are huge, and most of their listings are noise for any one organisation.",
      "Good prospect research flips this: instead of spraying applications, you start from a short, honest list of funders whose priorities, sizes and deadlines genuinely fit you — and you apply where you have a real chance."
    ],
    "audiences": [
      "Nonprofits and charities",
      "Community organisations",
      "Schools and education projects",
      "Faith-based and social initiatives"
    ],
    "deliverables": [
      "A researched prospect list matched to your mission, location and budget range",
      "A short profile for each funder: what they fund, typical grant size, and deadlines",
      "Past-award review: what each funder actually funded recently, from public records where available",
      "Priority ranking — prospects ordered by fit, so you apply in the right order",
      "Eligibility notes in plain language — why each prospect fits, and any gap to close",
      "A deadline calendar so you never miss a window"
    ],
    "proof": "This service is research, not promises: every prospect comes with the reason it fits and the source of the information, so you can verify each one yourself before applying.",
    "priceLabel": "From $500",
    "priceNote": "Research packs start at $500 depending on scope and geography. Message us on WhatsApp with your mission and location for an exact quote.",
    "process": [
      {
        "title": "Share your mission and needs",
        "text": "Tell us what you do, where you work, and what funding you need it for."
      },
      {
        "title": "We research and shortlist",
        "text": "We search funder databases and public sources, then shortlist only the prospects that genuinely fit."
      },
      {
        "title": "You receive the prospect pack",
        "text": "You get the list, funder profiles and deadline calendar — ready for your team to apply."
      }
    ],
    "faqs": [
      {
        "q": "Does this include writing the grant proposal?",
        "a": "No — this service is research and shortlisting. Proposal drafting support is available separately under Research Support Services."
      },
      {
        "q": "How many prospects will I get?",
        "a": "That depends on your niche and geography. We tell you the realistic number before you pay — a short honest list beats a long useless one."
      },
      {
        "q": "Can you guarantee I will win a grant?",
        "a": "No. Nobody can guarantee funding decisions. What we guarantee is careful, verifiable research behind every prospect."
      },
      {
        "q": "What do you need from me to start?",
        "a": "Your mission statement, location, budget range, and any funders you have already tried."
      }
    ],
    "related": [
      "research-support-services",
      "email-deliverability-audit"
    ],
    "isNew": true
  },
  {
    "slug": "email-deliverability-audit",
    "name": "Email Deliverability Audit",
    "short": "Find out exactly why your emails land in spam — and get a prioritised fix list to reach the inbox again.",
    "problem": [
      "Cold emails and newsletters that land in spam are not just ignored — they damage your sender reputation, so each next campaign performs worse. Most senders never learn why: a missing authentication record, a tired list, or a domain that looks untrustworthy to inbox providers.",
      "A deliverability audit tests what inbox providers actually see, finds the real causes, and gives you fixes in priority order — instead of guessing with new subject lines."
    ],
    "audiences": [
      "Businesses running cold outreach",
      "Newsletter and email marketers",
      "Agencies sending for clients",
      "Founders whose replies stopped coming"
    ],
    "deliverables": [
      "Authentication check: SPF, DKIM and DMARC records reviewed and explained",
      "Inbox placement tests across major providers",
      "List hygiene review: bounces, stale addresses and spam-trap risk",
      "Blacklist check across major lists, plus Google Postmaster Tools reputation review",
      "Sender reputation review, warm-up guidance for new or damaged domains, and a prioritised fix list"
    ],
    "proof": "The audit starts from evidence, not opinion: real test results from real inboxes, with each issue explained in plain language and ranked by impact.",
    "priceLabel": "From $150",
    "priceNote": "Audits start at $150 for a single domain and sending setup. Multi-domain and agency setups are quoted on WhatsApp.",
    "process": [
      {
        "title": "Share your domain and setup",
        "text": "Tell us your sending domain, tools and what changed when deliverability dropped."
      },
      {
        "title": "We test and audit",
        "text": "We run authentication checks, placement tests and list reviews, and record the evidence."
      },
      {
        "title": "You receive the fix list",
        "text": "You get a prioritised report: what to fix first, how to fix it, and what to re-test after."
      }
    ],
    "faqs": [
      {
        "q": "Will you fix everything for me?",
        "a": "The audit gives you the prioritised fix list with instructions. Hands-on implementation can be arranged as a separate scope."
      },
      {
        "q": "How long does an audit take?",
        "a": "Most single-domain audits take a few days, including placement tests."
      },
      {
        "q": "Do you need access to my email accounts?",
        "a": "No. We need your domain and sending setup details, not your inbox passwords."
      },
      {
        "q": "Can you guarantee inbox placement?",
        "a": "No — inbox providers make the final call. What we do is remove the technical and list problems that cause spam placement."
      }
    ],
    "related": [
      "grant-prospect-research",
      "automation"
    ],
    "isNew": true
  },
  {
    "slug": "urdu-ai-data-studio",
    "name": "Urdu AI Data Studio",
    "short": "Clean, quality-checked Urdu text and audio data for AI teams — built by people who actually read Urdu.",
    "problem": [
      "Urdu is a major world language, but good AI data for it is scarce, noisy, or machine-translated — and machine translation from English produces Urdu that no native speaker would write. Models trained on it sound wrong and fail on real users.",
      "Quality Urdu data needs native eyes: correct script, natural phrasing, and careful annotation. That is what this studio does — data built and checked by people who read and speak Urdu."
    ],
    "audiences": [
      "AI startups building Urdu features",
      "Research teams working on low-resource languages",
      "Voice and chatbot developers",
      "Edtech teams localising for Urdu speakers"
    ],
    "deliverables": [
      "Curated Urdu text datasets for your use case, with source notes",
      "Transcribed and annotated Urdu audio, checked by native reviewers",
      "Annotation and labelling to your guidelines",
      "A quality report: coverage, checks performed, and known limits"
    ],
    "proof": "Every batch ships with a quality report and a sample you can inspect before committing to volume. If the data does not read like real Urdu, you should not pay for it.",
    "priceLabel": "From $15/hour",
    "priceNote": "Studio work starts at $15 per hour. Larger datasets are quoted per project on WhatsApp after a short brief.",
    "process": [
      {
        "title": "Share your data brief",
        "text": "Tell us the task, the format you need, and the volume you are aiming for."
      },
      {
        "title": "We collect and annotate",
        "text": "We gather, transcribe or annotate the data to your guidelines, in Urdu, by native reviewers."
      },
      {
        "title": "Quality check and delivery",
        "text": "A second check runs before delivery, and you receive the data plus a quality report."
      }
    ],
    "faqs": [
      {
        "q": "Is the data machine-translated?",
        "a": "No. Machine translation is exactly the problem this studio avoids. Data is collected and checked in real Urdu."
      },
      {
        "q": "Who owns the delivered data?",
        "a": "You do, for the use agreed in your brief. We do not resell your commissioned dataset."
      },
      {
        "q": "What formats do you deliver?",
        "a": "Common formats for text and audio work — CSV, JSON, plain text and standard audio files. Tell us what your pipeline needs."
      },
      {
        "q": "Can you handle large volumes?",
        "a": "Yes, with a project quote. Start with a small paid sample batch and scale once the quality is proven."
      }
    ],
    "related": [
      "research-support-services",
      "automation"
    ],
    "isNew": true
  },
  {
    "slug": "research-support-services",
    "name": "Research Support Services",
    "short": "Honest, practical help for researchers — finding the gap, shaping the paper, and getting it submission-ready.",
    "problem": [
      "Many researchers know their field but get stuck on the same points: finding a genuine research gap, organising a literature survey, or turning good work into a paper that reads clearly. Supervisors are busy, and generic advice rarely fits your topic.",
      "Research support gives you structured help at the stage you are actually stuck on — from gap analysis to a clean, well-formatted draft — while the ideas and the authorship stay entirely yours."
    ],
    "audiences": [
      "Masters and PhD students",
      "Early-career researchers",
      "Independent researchers",
      "Teams preparing journal submissions"
    ],
    "deliverables": [
      "Research gap analysis for your topic, with the papers that define it",
      "Literature survey support: organised, summarised, and properly referenced",
      "Structure and clarity editing for drafts you have written",
      "Formatting help for journal or conference requirements"
    ],
    "proof": "This service is run by an MPhil IT researcher who has done this work, not by a content mill. Support is documented and transparent — you always know what was done and why.",
    "priceLabel": "Custom quote",
    "priceNote": "Every project is different, so pricing is quoted per project on WhatsApp after a short discussion of your topic and stage.",
    "process": [
      {
        "title": "Tell us your topic and stage",
        "text": "Share your field, your topic, and where you are stuck — gap, survey, draft, or formatting."
      },
      {
        "title": "We research and support",
        "text": "We work through that stage with you: sources, structure, and clear next steps."
      },
      {
        "title": "Review and refine",
        "text": "You review the work, we refine it, and you move forward with a stronger paper."
      }
    ],
    "faqs": [
      {
        "q": "Do you write the paper for me?",
        "a": "No. We support your research — gap analysis, surveys, structure and editing. The ideas, the work and the authorship are yours."
      },
      {
        "q": "Can you guarantee journal acceptance?",
        "a": "No, and nobody honest can. Peer review is independent. What we do is raise the quality of what you submit."
      },
      {
        "q": "Which fields do you cover?",
        "a": "Computing and IT are our home ground, especially applied and interdisciplinary topics. Ask about your field on WhatsApp and we will tell you honestly if we can help."
      },
      {
        "q": "Is my topic kept private?",
        "a": "Yes. Your topic, drafts and data are never shared or reused. Confidentiality is part of the service."
      }
    ],
    "related": [
      "grant-prospect-research",
      "urdu-ai-data-studio"
    ],
    "isNew": true
  },
  {
    "slug": "ai-virtual-try-on",
    "name": "AI Virtual Try-On",
    "short": "Done-for-you virtual try-on for fashion brands and clothing stores — your customers send a photo, pick a product, and see themselves wearing it.",
    "problem": [
      "Online clothing shoppers hesitate at the same question: how will this look on me? When they cannot picture it, they delay, ask questions your team answers one by one, or simply buy from a bigger store that shows them more.",
      "The large marketplaces now show shoppers AI try-on results — but the tools behind them are enterprise products or self-serve apps that get real garments wrong: colours shift, embroidery disappears, and modest clothing loses its coverage. Small and mid-size fashion brands are left showing flat product photos while the big platforms show the outfit on a person."
    ],
    "audiences": [
      "Abaya and modest fashion brands (UK, US, CA, AU)",
      "Suit and menswear stores",
      "Boutique clothing brands selling online",
      "Stores taking orders on WhatsApp or Instagram"
    ],
    "deliverables": [
      "Virtual try-on set up for your products — customer photo plus product photo becomes a realistic try-on image",
      "Every render checked by a person before it goes out: coverage, sleeves, hem and embroidery on modest garments",
      "A simple try-on section for your store, like the live demo on this page",
      "A WhatsApp-based flow for stores that sell through chat: customers send a photo, you send back their try-on",
      "Honest setup: any paid AI tool cost, if your volume needs one, is stated up front and stays in your name"
    ],
    "proof": "The samples on this page are real outputs from our own process: a plain customer photo and a product photo in, a photorealistic try-on out — including a modest abaya where the hijab and coverage are preserved. Judge the service by those results, not by promises.",
    "priceLabel": "Pilot $299–$499 one-time",
    "priceNote": "The pilot covers setup plus 10–20 of your products, so you can test try-on with real customers before committing. After that, an optional care plan is $99–$199 per month for new products, checks and updates. Before that, you get 1 free try-on — marked \"Sample — AA Digital Network\" — purely to check our quality; clean unmarked outputs are part of the paid setup. Send a photo and a product on WhatsApp to claim the free one.",
    "process": [
      {
        "title": "Send a photo and a product",
        "text": "Message us on WhatsApp with one customer-style photo and one product photo. We prepare that try-on free, so you see the real output quality first."
      },
      {
        "title": "Pilot setup",
        "text": "We set up try-on for 10–20 of your products, check every render by hand, and connect the flow to your store or WhatsApp ordering."
      },
      {
        "title": "Care plan (optional)",
        "text": "New products are added and checked each month, and the demo stays current as your catalogue changes."
      }
    ],
    "faqs": [
      {
        "q": "Is the try-on instant and automatic?",
        "a": "No — and we will not pretend otherwise. Each try-on is prepared with AI tools and checked by a person before it is sent, because automatic tools regularly get garments wrong. That checking is the service."
      },
      {
        "q": "Does it work for modest clothing and abayas?",
        "a": "That is exactly where we focus. Every modest-wear render is checked for hijab, sleeve and hem coverage and for embroidery detail before it goes out — the things generic try-on tools most often break."
      },
      {
        "q": "Will this reduce my returns?",
        "a": "We make no such promise. Try-on helps shoppers picture a product on themselves before ordering; what it does for your return rate depends on your products and customers."
      },
      {
        "q": "What happens to customer photos?",
        "a": "Photos are used only to prepare that customer's try-on. They are never published or reused in our demos — the samples on this page were created by us, for this page."
      },
      {
        "q": "What do I need to start?",
        "a": "Product photos of the items you want covered, and a WhatsApp number or store page where customers reach you. That is enough for the free sample."
      }
    ],
    "related": [
      "website-development",
      "ad-videos"
    ],
    "isNew": true
  },
  {
    "slug": "muslim-daycare-enrollment",
    "name": "Muslim Daycare Enrollment Funnel",
    "short": "Done-for-you enrollment funnel for Muslim daycares and Islamic preschools — local search, faith-aware pages and tour bookings that fill your places and your waitlist.",
    "problem": [
      "Parents choosing childcare search online first — \"Muslim daycare near me\", \"Islamic preschool near me\" — and most tour three or four centres within a single week. A centre that cannot be found on Google, or whose page never answers the faith questions, is simply never toured.",
      "Most Muslim daycares run on word of mouth and a thin directory listing. Generic childcare marketing exists, but it is written generically: it cannot speak credibly about halal meals, a prayer-time routine, Islamic identity, language-matched staff, or the safety and privacy questions Muslim parents ask before anything else."
    ],
    "audiences": [
      "Muslim daycare centres in the US, UK and Canada",
      "Islamic preschools and faith-based Montessori settings",
      "Licensed Muslim childminders with places to fill",
      "Centres carrying a waitlist they want to grow and manage"
    ],
    "deliverables": [
      "Google Business Profile and local SEO built around \"Muslim daycare near me\" searches",
      "Faith-aware landing pages: halal meals, prayer-time routine, Islamic environment and early learning, staff credentials and safety",
      "Tour-booking and waitlist funnel, with fast follow-up on every enquiry",
      "Trust-building short videos: a facility tour and a director introduction",
      "Children are filmed only with written parental consent — otherwise videos show the facility and staff only",
      "A free enrollment visibility audit before you pay anything"
    ],
    "proof": "We start with the free audit: we show you exactly what Muslim parents in your area see when they search — which centres they find, and why yours is or is not among them. You judge the funnel on that evidence before spending anything.",
    "priceLabel": "Funnel build $1,000–$2,000",
    "priceNote": "The one-time funnel build is $1,000–$2,000 depending on the size of your centre; ongoing management is $399–$699 per month. For scale: a single enrolled child typically pays a centre many times the monthly retainer in tuition over a year. Start with the free audit and decide with the facts in front of you.",
    "process": [
      {
        "title": "Free visibility audit",
        "text": "We search the way parents in your area search and report what they find — your profile, your pages, and the centres being found instead of you."
      },
      {
        "title": "We build the funnel",
        "text": "Profile, pages, tour booking and waitlist follow-up are built around the questions Muslim parents actually ask."
      },
      {
        "title": "Tours and monthly care",
        "text": "Enquiries are answered fast and tours get booked. Monthly care keeps your visibility growing and reports enquiries in plain numbers."
      }
    ],
    "faqs": [
      {
        "q": "Do you provide childcare or guarantee enrollments?",
        "a": "No. We are a marketing service, not a childcare provider, and nobody honest can guarantee enrollments. We bring qualified tour bookings and waitlist enquiries to licensed centres — the care, the licensing and the enrollment decisions stay entirely yours."
      },
      {
        "q": "Will you film the children at our centre?",
        "a": "Only with written consent from parents, arranged in advance. Most centres choose facility-and-staff-only videos: the rooms, the routine and the director's introduction build real trust without filming a single child, and privacy is protected throughout."
      },
      {
        "q": "What do parents actually search for?",
        "a": "\"Muslim daycare near me\" and \"Islamic preschool near me\" — plus the same searches with their city or neighbourhood added. We build your profile and pages around those searches and around the questions parents ask when they tour."
      },
      {
        "q": "How quickly will enquiries come?",
        "a": "Profile and page fixes can surface within weeks; local rankings build over months. We report enquiries and booked tours monthly in plain numbers, and we never promise a search position or a fixed number of enrollments."
      }
    ],
    "related": [
      "halal-wedding-booking",
      "website-development"
    ],
    "isNew": true,
    "image": "/images/services/muslim-daycare-enrollment-funnel-hero.jpg",
    "imageAlt": "Teacher wearing a hijab reading a picture book to toddlers in a bright Muslim preschool classroom with Arabic alphabet posters",
    "imageCaption": "Parents choose the centre they can picture their child in. A funnel starts by making your centre visible — and then shows the warmth, routine and safety parents are looking for.",
    "extraImages": [
      { "after": "problem", "src": "/images/services/muslim-daycare-enrollment-parent-search.jpg", "alt": "Muslim mother searching on her smartphone for a daycare near her home while her toddler plays beside her", "caption": "The search happens at home, on a phone, usually in the evening. If your centre is not in those results, the tour never happens." },
      { "after": "deliverables", "src": "/images/services/muslim-daycare-enrollment-tour-booking.jpg", "alt": "Daycare director showing a parent around a colourful play area during a centre tour", "caption": "The tour is where enrollment is decided. The funnel's job is to get the right parents through your door — prepared, and already trusting you." }
    ]
  },
  {
    "slug": "halal-wedding-booking",
    "name": "Halal Wedding Booking Funnel",
    "short": "Done-for-you booking funnel for Muslim wedding planners — local search, faith-aware pages and consultation bookings for nikah, mehndi and walima events.",
    "problem": [
      "Engaged couples search online first, and they book consultations with the planners they can find and trust. A Muslim planner who lives on referrals and Instagram alone never reaches the families who do not already know their name — and those families book someone else.",
      "Even when a planner is found, generic wedding pages lose the booking. Muslim families ask specific questions first — separate seating, prayer space, zabiha halal catering, alcohol-free venues, an imam's coordination — and a page that answers none of them gets scrolled past, however beautiful the photos are."
    ],
    "audiences": [
      "Muslim wedding planners in the US, UK and Canada",
      "Nikah and walima planning specialists",
      "Small, family-run planning studios",
      "Planners ready to grow beyond referrals"
    ],
    "deliverables": [
      "Google Business Profile and local SEO built around \"Muslim wedding planner near me\" searches",
      "Faith-aware landing pages: separate seating options, prayer space, halal catering, alcohol-free venues, modest bridal lounge, imam coordination",
      "Inquiry and consultation-booking funnel, with instant reply and polite follow-up",
      "Dignified short videos: venue films and a planner introduction",
      "Couples are filmed only with their written consent — never by default",
      "A free booking visibility audit before you pay anything"
    ],
    "proof": "We start with the free audit: what Muslim families in your city actually see when they search for a planner like you — and which planners they find instead. You judge the funnel on that evidence, not on our promises.",
    "priceLabel": "Funnel build $1,000–$2,000",
    "priceNote": "The one-time funnel build is $1,000–$2,000 depending on scope; ongoing management is $399–$699 per month. For scale: one full-service planning booking is typically worth several thousand dollars in fees, so a single extra booking can cover a year of management. Start with the free audit.",
    "process": [
      {
        "title": "Free booking visibility audit",
        "text": "We search the way couples in your city search and show you what they find — and where your enquiries are leaking away."
      },
      {
        "title": "We build the funnel",
        "text": "Profile, faith-aware pages and a consultation-booking path with instant replies, built around how Muslim families actually choose a planner."
      },
      {
        "title": "Consultations and monthly care",
        "text": "Enquiries turn into booked consultations, and monthly care keeps your visibility growing through engagement season and beyond, with plain reporting."
      }
    ],
    "faqs": [
      {
        "q": "Do you plan weddings or give religious rulings?",
        "a": "Neither. We are a marketing service: we bring qualified consultation bookings to experienced planners. The planning is yours, and religious questions belong to qualified scholars — we never issue rulings or speak on religious matters."
      },
      {
        "q": "Will you film our couples?",
        "a": "Only with their written consent, arranged in advance. Most planners start with venue films and a planner introduction: your work, your venues and your manner build the trust, and no couple's privacy is ever used without permission."
      },
      {
        "q": "How is this different from a generic wedding marketing agency?",
        "a": "The copy. Generic agencies cannot credibly write about separate seating, prayer timings, halal catering vetting or a modest bridal lounge. Those details are exactly what Muslim families check before booking a consultation — so they are written into every page we build."
      },
      {
        "q": "Can you guarantee bookings?",
        "a": "No, and you should be careful with anyone who does. We guarantee the work: visibility, faith-aware pages, a working booking funnel and honest monthly reporting of enquiries and consultations. Whether a consultation becomes a booking depends on your packages, prices and the conversation itself."
      }
    ],
    "related": [
      "muslim-daycare-enrollment",
      "instant-lead-response"
    ],
    "isNew": true,
    "image": "/images/services/halal-wedding-booking-funnel-hero.jpg",
    "imageAlt": "Elegant empty walima reception hall with white and gold decor, floral centrepieces and a decorated stage",
    "imageCaption": "Your work is beautiful — the funnel makes sure couples can find it, trust it, and book a consultation before they find someone else.",
    "extraImages": [
      { "after": "problem", "src": "/images/services/halal-wedding-booking-consultation.jpg", "alt": "Muslim wedding planner in a hijab showing an engaged couple a portfolio and booking calendar during a consultation", "caption": "The consultation is where bookings are won. Everything before it — search, pages, replies — exists to get the right couples into this chair." },
      { "after": "deliverables", "src": "/images/services/halal-wedding-booking-calendar.jpg", "alt": "Wedding planner's desk with an appointment calendar filling with booked consultations, a smartphone and a notebook", "caption": "A funnel you can see: enquiries answered in minutes, consultations in the calendar, and a follow-up for every couple who goes quiet." }
    ]
  },
  {
    "slug": "instant-lead-response",
    "name": "Instant Lead Response & Follow-Up",
    "short": "AI automation that replies to every new enquiry in about a minute, alerts you instantly, and follows up politely until the customer answers — so no lead quietly dies.",
    "problem": [
      "The research is blunt: a study by MIT and InsideSales found a lead contacted within five minutes is about 21 times more likely to qualify than one contacted after thirty minutes — and Velocify's study of millions of leads found first contact within one minute lifts conversion by roughly 391%. Yet the average business takes around 42 to 47 hours to send a first reply, and many leads never receive one at all.",
      "The gap is not effort — it is timing. Enquiries arrive while you are with a patient, on a roof, or asleep. An instant, useful reply closes the gap, an immediate alert lets you step in, and scheduled follow-ups make sure silence never means the end of the conversation."
    ],
    "audiences": [
      "Clinics, dentists and healthcare practices",
      "Real-estate, home-service and trades businesses",
      "Coaches, consultants and small agencies",
      "Any small team that lives on enquiries"
    ],
    "deliverables": [
      "Instant, personal reply to every new form or email enquiry — typically within about a minute",
      "An immediate alert to you on every new lead, so a human can step in at any point",
      "A polite follow-up sequence on a set schedule, until the customer replies or the sequence ends",
      "Every enquiry logged in one place with its status, so nobody is ever contacted twice by mistake",
      "Set up and tested on sample data first, then switched on for your real enquiries",
      "Runs in the cloud around the clock — never on a personal laptop"
    ],
    "proof": "This is the pattern our own outreach system runs on every day: a shared list, paced sending, timed follow-ups and status flags so nobody is contacted twice by mistake. Before any client setup goes live, the same engine is demonstrated on a sample enquiry inbox — you watch the reply leave in under a minute and the follow-ups queue themselves.",
    "priceLabel": "Custom quote",
    "priceNote": "Every setup starts with a free audit of how your enquiries currently arrive and where they wait. Email replies stay free within normal sending limits; if you want replies by SMS or WhatsApp, the small per-message cost on your own account is flagged before anything is switched on — never added quietly.",
    "process": [
      {
        "title": "Free audit first",
        "text": "Tell us how enquiries reach you today. We map where they wait, where they die, and what the honest automated version of the flow looks like."
      },
      {
        "title": "We build and test",
        "text": "The reply, alert and follow-up sequence are built and proven on sample enquiries first — you see the timings work before a real customer is involved."
      },
      {
        "title": "Go live, with monthly care",
        "text": "The automation runs in the cloud day and night. Monthly care keeps it monitored, fixed and improved as your tools change."
      }
    ],
    "faqs": [
      {
        "q": "Can you promise customers will reply or buy?",
        "a": "No. We promise the reply goes out fast and the follow-ups happen on schedule — that much is mechanics, and we prove it before you pay for a live setup. Whether a customer answers or buys depends on your offer, your prices and your market."
      },
      {
        "q": "Will the automatic replies sound robotic?",
        "a": "They are written in your business's voice: they confirm the enquiry, set a clear expectation for a human follow-up, and answer the basic question asked. Anything unusual still reaches you instantly — the alert on every new lead means a person can step in at any moment."
      },
      {
        "q": "What does it run on?",
        "a": "Cloud automation tools such as Make or Zapier, on accounts that stay on around the clock. Your setup never depends on a personal computer being left switched on, and we tell you honestly what the tool itself costs at your volume."
      },
      {
        "q": "Most of our enquiries come by phone. Does this still help?",
        "a": "Often, yes — the same pattern can start from a missed call or a message in many setups. Tell us how your enquiries actually arrive during the free audit and we will map the version that genuinely fits, or tell you honestly if automation is not the answer."
      }
    ],
    "related": [
      "appointment-reminders-reviews",
      "automation"
    ],
    "isNew": true,
    "image": "/images/services/instant-lead-response-automation-hero.jpg",
    "imageAlt": "Business owner smiling at an instant reply notification on his smartphone seconds after a new website enquiry arrives",
    "imageCaption": "The first reply wins. Automation makes yours the first — in about a minute, at 2pm or 2am.",
    "extraImages": [
      { "after": "problem", "src": "/images/services/instant-lead-response-owner-alert.jpg", "alt": "Trades business owner checking a new lead alert on his phone in his workshop", "caption": "You are alerted the moment a lead lands — automation answers instantly, and you stay in control of the conversation." },
      { "after": "deliverables", "src": "/images/services/instant-lead-response-follow-up-sequence.jpg", "alt": "Smartphone on a desk showing a polite sequence of follow-up messages beside a notebook checklist", "caption": "Most leads need several touches. The follow-up sequence sends them politely, on schedule, until the customer replies or the sequence ends." }
    ]
  },
  {
    "slug": "appointment-reminders-reviews",
    "name": "Appointment Reminders & Review Requests",
    "short": "Automatic appointment reminders that cut no-shows, and a polite review request after every visit — set up once, then running on its own in the cloud.",
    "problem": [
      "Every empty chair is revenue that never comes back, and most no-shows are not rudeness — they are forgetting. A systematic review of 29 studies (Hasvold & Wootton) found automated reminders cut missed appointments by about 29% on average; one hospital study recorded 11.2% missed appointments with a text reminder against 18.1% without one.",
      "The same businesses usually have a second quiet leak: happy customers who never leave a review, simply because nobody asked at the right moment. One small automation closes both gaps — the reminder before the visit, and the polite request after it."
    ],
    "audiences": [
      "Clinics, dentists and healthcare practices",
      "Salons, barbers and beauty studios",
      "Physiotherapy, wellness and therapy clinics",
      "Any business that lives by its appointment book"
    ],
    "deliverables": [
      "A reminder the day before every appointment — and on the morning of the visit too, if you want it",
      "An automatic, polite Google review request after each completed visit",
      "A simple list for you: who was reminded, and who was asked",
      "Email-first setup keeps running costs at zero; text reminders are available with per-message costs flagged upfront",
      "Works from your existing booking list — by hand, from a form, or from your booking tool",
      "Runs in the cloud around the clock — never on a personal laptop"
    ],
    "proof": "Our own publishing scheduler runs this exact pattern every day: dated rows in a list, and the action fires at each row's set time whether anyone is watching or not. An appointment list is the same shape. Before any client setup, the demo runs on our own test appointment list and our own review link — every claim is something you can watch working.",
    "priceLabel": "Custom quote",
    "priceNote": "Setup is quoted after a free audit of your booking flow. Email reminders run at zero message cost; if you choose text-message reminders, the small per-message cost sits on your own sending account and is explained before anything is switched on.",
    "process": [
      {
        "title": "Free audit first",
        "text": "Show us how bookings reach your diary today. We map the reminder and review-request flow around the tools you already use."
      },
      {
        "title": "We build and test",
        "text": "The flow is built on a test list with test appointments, so you see reminders and review requests fire at the right times before a real customer is involved."
      },
      {
        "title": "Go live, with monthly care",
        "text": "Reminders and requests run on their own in the cloud. Monthly care keeps the list flow healthy and the wording fresh as your services change."
      }
    ],
    "faqs": [
      {
        "q": "Will reminders eliminate no-shows?",
        "a": "No, and we will never claim that. Across the studies, missed appointments fall by roughly a third on average — they never reach zero, because reminders fix forgetting, and forgetting is only one of the reasons customers miss appointments."
      },
      {
        "q": "Can you guarantee more reviews or a better rating?",
        "a": "No. The automation asks politely at the right moment — shortly after a completed visit, while the experience is fresh. That is all any honest service can do. What customers write, and whether they write at all, remains entirely their choice."
      },
      {
        "q": "How do appointments get into the system?",
        "a": "Each booking becomes one row in a list — added by hand, through a form, or from your booking tool. In the free audit we map whichever route your team already uses, so nobody is asked to change how they work just to feed the automation."
      },
      {
        "q": "What does it cost to run?",
        "a": "The email-first route runs at zero message cost on cloud free tiers, which is enough for most small appointment books. Text messages, if you want them, cost a small amount per message on your own account — always flagged before setup, never added quietly."
      }
    ],
    "related": [
      "instant-lead-response",
      "automation"
    ],
    "isNew": true,
    "image": "/images/services/appointment-reminders-review-requests-hero.jpg",
    "imageAlt": "Patient at a clinic reception smiling at an appointment reminder message on her phone",
    "imageCaption": "One automation, two leaks closed: the reminder that fills the chair, and the request that turns a good visit into a public review.",
    "extraImages": [
      { "after": "problem", "src": "/images/services/appointment-reminders-schedule.jpg", "alt": "Salon appointment book and calendar with the week's bookings and a reminder notification on a smartphone", "caption": "Your appointment book already holds every date the automation needs. Each booking becomes a reminder at exactly the right time." },
      { "after": "deliverables", "src": "/images/services/appointment-reminders-google-reviews.jpg", "alt": "Happy customer leaving a five-star review on her smartphone after a salon visit", "caption": "Asked politely, at the right moment, happy customers do write reviews. The automation simply never forgets to ask." }
    ]
  },
  {
    "slug": "halal-beauty-sales-funnel",
    "name": "Halal Beauty Sales Funnel",
    "short": "Done-for-you sales funnel for small halal skincare and beauty brands — search, product pages, monthly short videos and a repeat-purchase system that turns one-time buyers into refill customers.",
    "problem": [
      "Your customers are searching every day — \"halal serum\", \"halal skincare\", \"wudu-friendly nail polish\" — mostly on Google, TikTok and Instagram. Small halal beauty brands with genuinely good products rarely appear in those results, because their marketing is the founder's own Instagram account, posted between packing orders. The sale goes to a bigger brand with a weaker product and a stronger funnel.",
      "Generic beauty marketing does not solve this. It cannot write credibly about halal certification, alcohol-free and pork-free ingredient lists, or wudu-friendly formulas — and it defaults to a style of beauty content many Muslim customers scroll straight past. Your certification story is your strongest selling point, and almost nobody in beauty marketing knows how to tell it."
    ],
    "audiences": [
      "Small Muslim-owned halal skincare brands in the US, UK and Canada",
      "Halal makeup and wudu-friendly nail polish brands selling online",
      "Shopify, Instagram and TikTok Shop beauty sellers ready to grow beyond the founder's posts",
      "Halal beauty brands with a physical store that also sells online"
    ],
    "deliverables": [
      "Search visibility built around \"halal skincare\", \"halal serum\" and your product searches — plus a Google Business Profile if you have a physical store",
      "Product landing pages that tell your certification and ingredients story clearly — and bundle and gift-set pages for the holiday and Ramadan gifting seasons",
      "12 Shorts and Reels a month: routine demos, founder story and ingredient explainers — product-focused, modestly presented, no over-sexualised beauty content",
      "An email and WhatsApp repeat-purchase funnel: refill reminders timed to how fast a product runs out, and a polite review request after every order",
      "Claims discipline: we only ever present your own certification and your own ingredient list, in your own wording — we never invent skin or medical results",
      "A free beauty visibility audit, plus a free 30-second demo Reel of one hero product, before you pay anything"
    ],
    "proof": "We start with the free audit: we show you what a customer searching for your kind of product actually finds — which brands appear, and why yours is or is not among them — and we make a short demo Reel of your hero product so you can judge our video work before spending anything. You decide on evidence, not promises.",
    "priceLabel": "Funnel setup $1,000–$2,000",
    "priceNote": "The one-time funnel and content setup is $1,000–$2,000 depending on your product range; ongoing management is $399–$699 per month. For scale: skincare is a repeat-purchase product — a refill customer buys again every few weeks, so a funnel that wins a brand 20 to 30 extra orders a month covers the retainer several times over. Start with the free audit and the free demo Reel.",
    "process": [
      {
        "title": "Free beauty visibility audit",
        "text": "We search the way your customers search — Google, TikTok, Instagram — and report which brands they find, what your product pages say and miss, and where your repeat sales are leaking away."
      },
      {
        "title": "We build the funnel",
        "text": "Search pages, product and gift-set landing pages, your monthly video plan and the refill-and-review funnel are built around your certification and your ingredients — the story only your brand can tell."
      },
      {
        "title": "Sales and monthly care",
        "text": "Twelve short videos a month, refill reminders that bring customers back on schedule, and plain monthly reporting: views, orders and repeat purchases, in numbers you can check."
      }
    ],
    "faqs": [
      {
        "q": "Do you guarantee sales or a number of orders?",
        "a": "No, and you should be careful with anyone who does. We guarantee the work: search visibility, product pages that tell your certification story properly, twelve short videos a month, a working repeat-purchase funnel and honest monthly reporting. Whether a viewer becomes a buyer also depends on your products, prices and reviews — the funnel makes sure those strengths are actually seen."
      },
      {
        "q": "Will you make claims about what our products do to skin?",
        "a": "Never. We present your certification and your ingredient list, in your own approved wording — that is where our copy stops. We do not invent results, before-and-after claims or medical promises, for your protection as much as ours: beauty advertising rules in the US, UK and Canada are strict, and your customers trust you because your claims are honest."
      },
      {
        "q": "How do the videos present our products?",
        "a": "Product-first and modest: hands, textures, routines and the founder's story, with ingredient explainers your customers actually ask about. No over-sexualised beauty content, ever — it does not suit your audience, and it is not needed to sell good skincare."
      },
      {
        "q": "We only sell on Instagram and TikTok Shop. Do we need a website funnel?",
        "a": "Social is where your customers discover you, but discovery is not the whole sale. Search pages catch the customers who type \"halal serum\" into Google, and the refill funnel brings buyers back without you posting every day. We build around the channels you already sell on — Shopify, Instagram or TikTok Shop — rather than asking you to start again."
      }
    ],
    "related": [
      "ai-virtual-try-on",
      "ad-videos"
    ],
    "isNew": true,
    "image": "/images/services/halal-beauty-sales-funnel-hero.jpg",
    "imageAlt": "Halal skincare flat lay with two serum bottles, a moisturiser jar and a sunscreen tube beside dates, almonds and green leaves on a cream background",
    "imageCaption": "Beautiful products are not the problem — being found is. The funnel puts your certification story in front of the customers already searching for it.",
    "extraImages": [
      { "after": "problem", "src": "/images/services/halal-beauty-sales-funnel-customer-search.jpg", "alt": "Muslim woman wearing a hijab smiling while shopping for skincare products on her smartphone at home, with skincare bottles on the table beside her", "caption": "The search happens at home, on a phone, usually in the evening. If your brand is not in those results, the order goes to a brand that is." },
      { "after": "deliverables", "src": "/images/services/halal-beauty-sales-funnel-gift-sets.jpg", "alt": "Halal beauty gift sets with ribbons, serum bottles and cream jars arranged in open gift boxes on a boutique shelf", "caption": "Gifting is beauty's biggest season — twice over, with the holidays and Ramadan. Bundle and gift-set pages turn your existing products into the present your customers were looking for." }
    ]
  },
  {
    "slug": "clinic-shorts-retainer",
    "name": "Done-for-You Clinic Shorts",
    "short": "Twelve ready Shorts and Reels a month for small dental, therapy and family clinics — patient education, clinic tours and FAQ answers, filmed and edited for you.",
    "problem": [
      "Small clinics barely post video at all, and the big video agencies do not pitch small clinics in the first place. So the clinic down the road with a phone and a weekly habit looks more modern, more approachable and more trustworthy than a better clinic that posts nothing — and patients choose on what they can see.",
      "Patients now meet a clinic on video before they ever meet it in person. They want to see the room, hear the clinician explain something simply, and feel reassured before they book. A clinic with no Shorts asks a nervous new patient to trust a blank page; a clinic with a steady run of short, honest videos has already answered half their questions."
    ],
    "audiences": [
      "Dental clinics and orthodontic practices",
      "Physiotherapy, wellness and therapy clinics",
      "Family and general practice clinics",
      "Small specialist clinics with a local patient base"
    ],
    "deliverables": [
      "Twelve ready Shorts and Reels every month, edited and captioned for Instagram, Facebook, TikTok and YouTube Shorts",
      "A monthly topic plan built from the questions your patients actually ask — treatments, what to expect, costs explained plainly, and clinic life",
      "Scripts written in plain language from answers you approve — no medical claims beyond your own wording",
      "Clinic tour clips and clinician introductions that show your rooms and your team, not stock footage",
      "Simple filming guidance so your team can capture usable clips on a phone in minutes, without a film crew",
      "You approve every Short before it posts — nothing goes live without your sign-off",
      "Patients are filmed only with their written consent — otherwise videos show your facility and staff only",
      "A short monthly report: what was posted, and what patients responded to"
    ],
    "proof": "You approve every video before it posts, so the first month itself is the proof: twelve Shorts in your clinic's own voice, about your own treatments, with your own team on camera. There is no long setup before you see anything — the work is visible from week one, and you can judge it on your own patients' reactions.",
    "priceLabel": "$300–$500 per month",
    "priceNote": "The monthly retainer is $300–$500 depending on clinic type and volume, and it covers twelve ready Shorts a month. Tell us your clinic type on WhatsApp and we will confirm your exact figure inside that range before you commit to anything.",
    "process": [
      {
        "title": "Tell us about your clinic",
        "text": "Message us on WhatsApp: your clinic type, your services, and the questions patients ask you most. We build your first month's topic plan from those questions."
      },
      {
        "title": "We script, you approve, we edit",
        "text": "We write short scripts in your approved wording, guide your team on filming simple phone clips, and edit everything with captions and music. You approve each Short before posting."
      },
      {
        "title": "Twelve Shorts a month, every month",
        "text": "Shorts go out on a steady schedule across your platforms, and each month's report shows what patients responded to — so the next month's topics get sharper."
      }
    ],
    "faqs": [
      {
        "q": "Do you film our patients?",
        "a": "Only with their written consent, arranged in advance. Most clinics start with clinician explainers, facility tours and FAQ answers — your team and your rooms carry the content perfectly well, and no patient ever appears by default."
      },
      {
        "q": "Do you give medical advice in the videos?",
        "a": "No. Scripts are written from answers you approve, in your own wording, and you sign off every Short before it posts. Clinical judgement stays entirely with your clinicians; we handle the scripting, filming guidance and editing."
      },
      {
        "q": "Do we need cameras or a film crew?",
        "a": "No. A modern phone is enough. We give your team simple filming guidance — light, framing, one take at a time — and we do the editing, captions and formatting. Clinics usually film a month of clips in a couple of short sessions."
      },
      {
        "q": "Will Shorts bring us new patients?",
        "a": "Shorts build the trust that turns a search into a booking: patients arrive already knowing your face, your rooms and your manner. Nobody honest can guarantee patient numbers — bookings also depend on your availability, prices and reputation — but a clinic that patients can see and hear will always beat a clinic they cannot."
      }
    ],
    "related": [
      "video-editing",
      "ad-videos"
    ],
    "isNew": true,
    "image": "/images/services/clinic-shorts-retainer-hero.jpg",
    "imageAlt": "Clinician in a small modern clinic recording a short educational video on a smartphone mounted on a tripod",
    "imageCaption": "The format that works for small clinics: one clinician, one honest answer, one minute — filmed in your own rooms, not a studio.",
    "extraImages": [
      { "after": "problem", "src": "/images/services/clinic-shorts-patient-search.jpg", "alt": "Patient in a clinic waiting room watching a short health-education video on her smartphone", "caption": "This is where the decision starts: a patient watching a clinic's video before ever calling. If your clinic has no video, that moment belongs to someone else." },
      { "after": "deliverables", "src": "/images/services/clinic-shorts-monthly-calendar.jpg", "alt": "Small clinic team reviewing a monthly short-video content calendar on a laptop with a phone on a tripod beside them", "caption": "Twelve Shorts a month is a system, not a scramble: topics planned from real patient questions, filmed in short sessions, approved by you before posting." }
    ]
  },
  {
    "slug": "halal-local-seo",
    "name": "Halal Local SEO",
    "short": "Done-for-you Google Business Profile management, local SEO and review replies for halal restaurants, butcheries and grocery stores — so “halal food near me” searches find you first.",
    "problem": [
      "Halal food businesses are caught between two kinds of agency that both miss them. Secular SEO agencies chase dentists, lawyers and contractors. Islamic marketing agencies mostly serve mosques, charities and Umrah brands. Commercial halal food businesses — restaurants, butcheries, grocery stores — have no dedicated local SEO service, even though their customers search with the highest local intent of all: “halal food near me”, right now, in this city.",
      "Most halal food owners are busy running the business, so their online presence stays thin: an unclaimed or half-finished Google profile, old photos, unanswered reviews, and no pages matching the searches customers actually type. When a hungry family searches, Google shows the business that looks alive — and the better restaurant down the road loses the table to a competitor who simply looks after their profile."
    ],
    "audiences": [
      "Halal restaurants and takeaways in the US, UK and Canada",
      "Halal butcheries and meat shops",
      "Halal grocery stores and supermarkets",
      "Halal cafes, bakeries and dessert shops"
    ],
    "deliverables": [
      "Google Business Profile management: complete, accurate and kept up to date — hours, services, halal certification details as you state them, photos and posts",
      "Local SEO built around the searches your customers actually type: “halal restaurant near me”, “halal butcher” and your city, “halal grocery store”",
      "A review-response system: every review answered promptly and professionally, good or bad, in a tone that fits your business",
      "Local pages on your own website for your main dishes, products and service areas, so Google has something real to rank",
      "Monthly reporting in plain numbers: profile views, calls, direction requests and review trends",
      "A Google Business Profile audit first, so you see exactly where you stand before paying for management"
    ],
    "proof": "We start with the audit: what customers in your city actually see when they search for halal food like yours — which businesses Google shows, and why yours is or is not among them. The US halal food market is estimated at around $290 billion with strong growth, and thousands of independent halal outlets compete in it — the businesses winning that search are the ones whose profiles are complete, reviewed and alive. You judge us on that audit before committing to a retainer.",
    "priceLabel": "$249–$399 per month",
    "priceNote": "The monthly retainer is $249–$399 depending on the number of locations and the scope of review management. Start with the Google Business Profile audit, see where you stand, and decide with the facts in front of you.",
    "process": [
      {
        "title": "Profile audit",
        "text": "We search the way your customers search and report what they find — your profile, your reviews, and the competitors Google is showing instead of you."
      },
      {
        "title": "We optimise and build",
        "text": "Your profile is completed and corrected, local pages are built around real searches, and the review-response system starts. Photos and posts keep the profile looking alive."
      },
      {
        "title": "Monthly management and reporting",
        "text": "Reviews are answered, posts go out, and each month you get plain numbers — views, calls, directions and review trends — so you can see whether the phone is ringing more."
      }
    ],
    "faqs": [
      {
        "q": "Do you guarantee the number one spot on Google?",
        "a": "No, and you should distrust any agency that does. Rankings depend on competition, distance, reviews and many factors outside any agency's control. What we promise is the work that earns visibility: a complete profile, real local pages, answered reviews and steady activity — reported in plain numbers every month."
      },
      {
        "q": "Do you write fake reviews for us?",
        "a": "Never. Fake reviews risk your profile and your reputation, and customers can tell. We build a system that asks real customers for honest reviews and answers every review professionally — the slow, real way that actually holds."
      },
      {
        "q": "Do you cover my city and country?",
        "a": "We serve halal food businesses in the US, UK and Canada, in any city where customers search for halal food locally. Tell us your city on WhatsApp and we will check your local competition as part of the audit."
      },
      {
        "q": "What if I have more than one branch?",
        "a": "Each location gets its own profile management, since customers search branch by branch. Tell us how many locations you have and we will quote the retainer for all of them together."
      }
    ],
    "related": [
      "white-label-seo",
      "website-development"
    ],
    "isNew": true,
    "image": "/images/services/halal-local-seo-hero.jpg",
    "imageAlt": "Customer outside a halal restaurant holding a smartphone showing a local map search for halal food nearby",
    "imageCaption": "The moment that decides dinner: a customer searching “halal food near me” outside your door. Your profile is your shopfront in that moment.",
    "extraImages": [
      { "after": "problem", "src": "/images/services/halal-local-seo-reviews.jpg", "alt": "Halal butcher shop owner reviewing customer feedback on a laptop at the counter", "caption": "Reviews are the new word of mouth — and they are public. Answering them well is often the difference between the shop customers trust and the one they scroll past." },
      { "after": "deliverables", "src": "/images/services/halal-local-seo-family-search.jpg", "alt": "Muslim family in a car checking a phone map to find a nearby halal restaurant", "caption": "Families do not browse for halal food — they search when they are already hungry and already out. Being found in that moment is the whole service." }
    ]
  },
  {
    "slug": "diaspora-language-intake",
    "name": "Diaspora-Language Intake Funnel",
    "short": "Native-language landing pages and WhatsApp intake for US and UK immigration lawyers — Arabic, Urdu and Bengali funnels that turn diaspora searches into qualified case enquiries.",
    "problem": [
      "Immigration law firms in diaspora-heavy cities lose clients they never meet. A family in Dearborn, Houston, New York or London searches for an immigration lawyer in Arabic, Urdu or Bengali — and finds English-only pages from firms that never speak their language. They call the firm whose page feels like home, not the firm with the better record, because trust starts with being understood.",
      "Most law-firm marketing agencies sell English, and sometimes Spanish, and nothing else. They have no native copywriter for Arabic, Urdu or Bengali, so the diaspora segment — roughly 3.7 million Arab Americans alone, plus large Pakistani and Bangladeshi communities — is simply not served. An immigration case is worth $2,000 to $10,000 and a single lead costs $60 to $100, yet no specialist agency builds the funnel these families actually need."
    ],
    "audiences": [
      "Immigration law firms serving Arab, Pakistani and Bangladeshi communities",
      "Solo and small immigration practices in Dearborn, Houston, New York, Chicago, London and Toronto",
      "Firms handling asylum, family petitions, work visas and citizenship cases",
      "Law firms with bilingual staff but English-only marketing"
    ],
    "deliverables": [
      "Native-language landing pages for each language you serve — Arabic, Urdu and Bengali — written by native translators, not machine translation",
      "A WhatsApp intake funnel: clients describe their case in their own language, by text or voice note, and you receive a qualified, organised enquiry",
      "Short explainer videos in the client's language, answering the questions every immigration client asks first",
      "Clear next-step pages: what documents to prepare, what the first consultation covers, and what it costs",
      "A follow-up sequence for enquiries that go quiet, in the client's own language",
      "A short monthly report: enquiries by language, by case type, and by outcome"
    ],
    "proof": "The numbers are the proof, and they are public: about 3.7 million Arab Americans (Arab American Institute estimate), large Pakistani and Bangladeshi diasporas in the same cities, a cost per immigration lead of roughly $60 to $100, and case values of $2,000 to $10,000. We start with a free demo funnel — real pages in your clients' language — so you judge the work before paying for it.",
    "priceLabel": "$750–$1,500 per language + $249–$499/mo",
    "priceNote": "The one-time funnel build is $750–$1,500 per language, plus a $249–$499 monthly intake and support retainer. We start with a free demo funnel so you can see the pages in your clients' language before paying anything.",
    "process": [
      {
        "title": "Tell us your languages and case types",
        "text": "Message us on WhatsApp: which languages your clients speak, which cases you take, and which cities you serve. We map the searches your clients actually type."
      },
      {
        "title": "We build the demo funnel",
        "text": "Native-language landing pages and a WhatsApp intake flow, written by native translators and reviewed with you. You approve every word before it goes live."
      },
      {
        "title": "Intake runs, you take the cases",
        "text": "Enquiries arrive organised by language and case type, with follow-up handled in the client's language. Each month's report shows what came in and where it came from."
      }
    ],
    "faqs": [
      {
        "q": "Do you give legal advice in the funnel?",
        "a": "No. The funnel explains your services, your process and what clients should prepare — in their language. Legal advice stays entirely with your licensed attorneys; we handle the pages, the intake flow and the follow-up."
      },
      {
        "q": "Who writes the Arabic, Urdu and Bengali copy?",
        "a": "Native translators working from your approved wording, never machine translation. Legal terms are checked against your own phrasing, and you approve every page before it goes live."
      },
      {
        "q": "Will this work for my city?",
        "a": "We serve immigration firms in the US, UK and Canada, in any city with a diaspora community searching in its own language. Tell us your city on WhatsApp and we will check your local competition as part of the demo."
      },
      {
        "q": "What if a client messages in a language we do not cover?",
        "a": "The intake flow asks for their language first, so nothing is lost. If a language keeps appearing in your enquiries, we can add that language's pages as a new build — the funnel grows with your client base."
      }
    ],
    "related": [
      "website-development",
      "ad-videos"
    ],
    "isNew": true,
    "image": "/images/services/diaspora-language-intake-hero.jpg",
    "imageAlt": "Immigration lawyer welcoming a Muslim family across a desk in a bright modern law office, with case documents and a laptop",
    "imageCaption": "The first meeting decides the case: a family that is understood in its own language trusts the firm before the paperwork starts.",
    "extraImages": [
      { "after": "problem", "src": "/images/services/diaspora-language-intake-whatsapp.jpg", "alt": "Muslim woman in a hijab sending a voice message in her own language on her smartphone at home in the evening", "caption": "The enquiry usually starts at home, in the evening, in the client's own language — by voice note as often as by text. If your firm cannot receive it, the case goes elsewhere." },
      { "after": "deliverables", "src": "/images/services/diaspora-language-intake-landing-pages.jpg", "alt": "Laptop on an office desk showing a law firm landing page in Arabic script with a WhatsApp contact button, beside a smartphone", "caption": "A landing page in the client's language, with one clear action: message us on WhatsApp. Everything else on the page exists to make that step feel safe." }
    ]
  },
  {
    "slug": "islamic-schools-admissions",
    "name": "Islamic Schools Admissions Funnel",
    "short": "Enrollment landing pages, virtual tour videos and a WhatsApp inquiry funnel for private Islamic schools — so open seats become enrolled families.",
    "problem": [
      "There are more than 300 independent Islamic schools in the US and around 150 in the UK, charging $5,000 to $15,000 a year in tuition — so a single new admission is worth more than a whole year of marketing. Yet most of these schools are marketed by volunteer parents with a Canva account, while the big education agencies chase universities and never pitch a K-12 Islamic school at all.",
      "Parents choose a school the way they choose everything else now: they search, they watch, and they message. A school with no virtual tour, no parent voices and no quick way to ask a question loses the family to the school down the road that simply answers faster. And there is a trust barrier no secular agency can cross: school boards will not hand their children's filming to a random agency, so the schools that need video most are the ones least served."
    ],
    "audiences": [
      "Private Islamic K-12 schools in the US and UK",
      "New Islamic schools filling their first cohorts",
      "Schools with open seats mid-year or in specific grades",
      "School boards planning the next admissions cycle"
    ],
    "deliverables": [
      "Enrollment landing pages for each grade band, answering the questions parents actually ask — fees, curriculum, Islamic environment, transport and admissions dates",
      "A virtual tour video of your school, filmed with your staff and your rooms — not stock footage",
      "Parent-testimonial videos, recorded only with written parental consent",
      "A WhatsApp and chat inquiry funnel, so a parent's question reaches your admissions team in minutes, not days",
      "A free admissions audit first: your website, your Google presence, and what parents find when they search for a school like yours",
      "A short monthly report: enquiries, tours booked, and applications started"
    ],
    "proof": "The arithmetic is the proof: one admission brings $5,000 to $15,000 a year in tuition, against a $399 to $699 monthly retainer — a single enrolled student covers the whole year of marketing. We start with a free admissions audit, so you see exactly what parents find today before deciding anything.",
    "priceLabel": "$1,000–$2,000 build + $399–$699/mo",
    "priceNote": "The one-time funnel build is $1,000–$2,000, plus a $399–$699 monthly admissions marketing retainer. Start with the free admissions audit, see where you stand, and decide with the facts in front of you.",
    "process": [
      {
        "title": "Admissions audit",
        "text": "We search the way your parents search and report what they find — your website, your Google presence, and the schools parents see instead of you."
      },
      {
        "title": "We build the funnel",
        "text": "Enrollment pages, the virtual tour video and the WhatsApp inquiry flow, built with your staff and approved by your board. Children appear only with written parental consent."
      },
      {
        "title": "Monthly admissions marketing",
        "text": "Enquiries are answered fast, tours are booked, and each month you get plain numbers — enquiries, tours and applications started — so you can see whether seats are filling."
      }
    ],
    "faqs": [
      {
        "q": "Will you film our children?",
        "a": "Only with written parental consent, arranged in advance — and most schools never need it. Staff introductions, classroom tours, parent testimonials and facility footage carry the whole funnel, and no child ever appears by default or as a condition of enrollment."
      },
      {
        "q": "Do you guarantee enrollment numbers?",
        "a": "No, and you should distrust any agency that does. Enrollment depends on your fees, your capacity, your reputation and your admissions process — things no agency controls. What we promise is the work that earns enquiries: pages parents trust, a tour they can watch, and replies that arrive in minutes."
      },
      {
        "q": "Do you cover all grades, from kindergarten to high school?",
        "a": "Yes. The funnel is built grade by grade, because a kindergarten parent and a high-school parent ask completely different questions. Tell us your grades on WhatsApp and we will build the pages around them."
      },
      {
        "q": "We are a new school with no parents to film yet. Can this still work?",
        "a": "Yes — new schools are a common starting point. The funnel leads with the virtual tour, staff introductions and your vision for the school, and parent testimonials are added as your first families join. A new school with a clear, honest funnel beats an established school with a silent website."
      }
    ],
    "related": [
      "muslim-daycare-enrollment",
      "video-editing"
    ],
    "isNew": true,
    "image": "/images/services/islamic-schools-admissions-hero.jpg",
    "imageAlt": "Muslim parents in modest dress walking their children toward the entrance of a private Islamic school on a bright morning",
    "imageCaption": "The school run is the decision moment: parents who have already seen the school online arrive at the gate already half-decided.",
    "extraImages": [
      { "after": "problem", "src": "/images/services/islamic-schools-admissions-tour.jpg", "alt": "School principal guiding two Muslim parents through a bright colourful primary school classroom during a tour", "caption": "The tour is where enrollment is decided. The funnel's job is to get the right parents into this room — prepared, and already trusting the school." },
      { "after": "deliverables", "src": "/images/services/islamic-schools-admissions-parents.jpg", "alt": "Muslim parents at home in the evening reviewing a school admissions brochure and a tablet showing a virtual school tour", "caption": "The decision is made at home, in the evening, together. If your school has no tour to watch and no quick way to ask, that evening belongs to another school." }
    ]
  },
  {
    "slug": "janaza-visibility",
    "name": "Janaza Visibility Retainer",
    "short": "Done-for-you local visibility for Muslim funeral homes, Islamic cemeteries and masjid janaza committees — Google Business Profile, local SEO, a 24/7 WhatsApp emergency-inquiry funnel, and dignified pre-need and repatriation pages.",
    "problem": [
      "When a Muslim family loses someone, they search once — usually at night, usually on a phone, usually in distress — and they call the funeral home they can find. A janaza package is worth $3,000 to $8,500, yet the funeral homes and janaza committees that serve these families are often invisible on Google: an unclaimed profile, no reviews answered, no page that explains ghusl, kafan, janaza prayer and repatriation in plain language. The family calls whoever appears first. The missed call is not a lost lead. It is a family in grief, calling someone else.",
      "Generic funeral-marketing agencies exist, but none of them is Muslim-specific. They cannot write credibly about ghusl and kafan, about burial within 24 hours, about repatriation to a home country, or about the difference between a pre-need plan and an emergency call. Their copy sounds like a sales page because it is one. And the businesses themselves are often volunteer-run or small family operations — too small for a big agency to bother with, too sensitive for a loud one to handle. So the gap stays open, in every large city with a Muslim community."
    ],
    "audiences": [
      "Muslim funeral homes in the US, UK and Canada",
      "Islamic cemeteries and burial societies",
      "Masjid janaza committees and volunteer burial teams",
      "Funeral homes serving Muslim families that want to be found by them"
    ],
    "deliverables": [
      "Google Business Profile optimisation: correct categories, hours, services and photos, so \"Muslim funeral home near me\" finds you first",
      "Local SEO pages for your city and services — janaza, ghusl and kafan, burial, repatriation, pre-need planning — in language families actually search",
      "A 24/7 WhatsApp emergency-inquiry funnel, so a family that messages at 2 a.m. reaches a real person fast, and no call is ever missed silently",
      "Pre-need planning and repatriation landing pages, written with dignity and approved by you before anything goes live",
      "Review management: asking bereaved families gently, at the right time, and answering every review with care",
      "Dignified informational short videos — \"the first steps after a death\" — in Urdu and English, never filming the deceased",
      "A free visibility audit first: what a grieving family finds when they search for you today",
      "A short monthly report: calls, messages, profile views and direction requests"
    ],
    "proof": "The arithmetic is the proof: a single janaza package is $3,000 to $8,500 — Sacramento Muslim Cemetery lists $3,650 local and $7,000 outside the area, and other established services charge around $3,450 to $4,995 — against a $299 to $499 monthly retainer. One family that finds you instead of a competitor covers months of the retainer. We start with a free visibility audit, so you see exactly what a grieving family finds today before deciding anything.",
    "priceLabel": "$999–$1,999 setup + $299–$499/mo",
    "priceNote": "The one-time setup is $999–$1,999, plus a $299–$499 monthly visibility and support retainer. Start with the free visibility audit, see where you stand, and decide with the facts in front of you.",
    "process": [
      {
        "title": "Visibility audit",
        "text": "We search the way a grieving family searches — at night, on a phone — and report what they find: your profile, your reviews, and the funeral homes Google shows instead of you."
      },
      {
        "title": "We build the system",
        "text": "Profile, local pages, the WhatsApp emergency funnel and the pre-need and repatriation pages, written with dignity and approved by you. The deceased are never filmed, and no family is ever contacted without care."
      },
      {
        "title": "Monthly visibility, reported plainly",
        "text": "Calls and messages answered fast, reviews handled gently, and each month plain numbers — calls, messages, profile views — so you can see whether grieving families are reaching you."
      }
    ],
    "faqs": [
      {
        "q": "Do you film the deceased or grieving families?",
        "a": "Never. The deceased are never filmed, and grieving families are never filmed without their clear, written consent — and almost never at all. The videos we make are facility tours and dignified guides about the first steps after a death, in Urdu and English. Dignity is not a feature of this service; it is the condition of it."
      },
      {
        "q": "Do you guarantee more calls?",
        "a": "No, and you should distrust any agency that does. Calls depend on your reputation, your capacity, your prices and your community standing — things no agency controls. What we promise is the work that earns the call: a profile families can find, pages that answer their questions, and an emergency line that actually answers."
      },
      {
        "q": "We are a small volunteer-run janaza committee. Can this still work?",
        "a": "Yes — volunteer-run committees are a common starting point. The funnel is built around your real capacity: the emergency WhatsApp line, the pre-need pages and the profile all work whether you have two volunteers or twenty staff. A small committee that answers fast beats a large funeral home that does not answer at all."
      },
      {
        "q": "Which cities do you cover?",
        "a": "We serve Muslim funeral homes, cemeteries and janaza committees across the US, UK and Canada — in any city with a Muslim community searching for these services. Tell us your city on WhatsApp and we will check your local competition as part of the free audit."
      }
    ],
    "related": [
      "halal-local-seo",
      "ad-videos"
    ],
    "isNew": true,
    "image": "/images/services/janaza-visibility-hero.jpg",
    "imageAlt": "Peaceful Muslim cemetery garden at golden hour with neat rows of simple headstones, green trees and a quiet path",
    "imageCaption": "The families who need you most are searching at the hardest hour of their lives. Being findable then is not marketing — it is service.",
    "extraImages": [
      { "after": "problem", "src": "/images/services/janaza-visibility-whatsapp.jpg", "alt": "Muslim man at home late at night holding a smartphone showing a WhatsApp chat, in warm lamp light", "caption": "The emergency enquiry usually arrives at night, by message, from a family that cannot wait until morning. If your line does not answer, the family calls someone else." },
      { "after": "deliverables", "src": "/images/services/janaza-visibility-search.jpg", "alt": "Smartphone in a person's hands showing a Google search for a Muslim funeral home near me with a map and business listing", "caption": "One search, one call. The funeral home that appears with a complete profile, answered reviews and a working number is the one the family trusts in that moment." }
    ]
  },
  {
    "slug": "islamic-will-estate-funnel",
    "name": "Islamic Will & Estate Lead Funnel",
    "short": "Done-for-you lead funnel for estate attorneys and Islamic-will services — local SEO, a Faraid-calculator lead magnet and dignified educational videos that turn searches into consultation bookings.",
    "problem": [
      "Only about 26% of Americans have a will, and American Muslims are among the least likely to have one that honours both Sharia and state law — because finding an attorney who understands both is genuinely hard. The families who need this most search \"Islamic will near me\" or \"Sharia-compliant will\" and find almost nothing useful: English-only pages from general estate firms, or small specialists whose marketing is a bare website and a prayer. The attorney who could help them never gets the call.",
      "The specialists exist — small firms and online Islamic-will services — but their marketing is weak, and no large estate-marketing agency targets this niche, because it has neither the religious literacy nor the audience's language. Faraid and mirath cannot be faked in copy, and a secular agency cannot write it credibly. Meanwhile a single estate plan or trust client is worth $1,500 to $5,000 or more, so the funnel that reaches these families pays for itself with a handful of consultations."
    ],
    "audiences": [
      "Estate attorneys who draft Islamic wills and trusts",
      "Small law firms serving Muslim families in the US and UK",
      "Online Islamic-will services that need qualified leads",
      "Attorneys with bilingual staff but English-only marketing"
    ],
    "deliverables": [
      "Local SEO and Google Business Profile optimisation for \"Islamic will near me\" and \"Sharia-compliant will\" searches in your city",
      "Landing pages that explain, in plain language, how a will can honour both Sharia and state law — written with your approved wording, never ours",
      "A free Faraid inheritance calculator-style lead magnet, so families can explore their situation before booking a consultation",
      "A WhatsApp and consultation-booking funnel, so an enquiry reaches your office organised and ready, not as a cold call",
      "Dignified educational short videos — guardianship for children, protecting the family home, planning for elderly parents — no recitation, simple meaning only",
      "A follow-up sequence for enquiries that go quiet, in the family's own language where needed",
      "A free Islamic-will visibility audit first: what a family finds when they search for you today",
      "A short monthly report: enquiries, consultations booked, and where they came from"
    ],
    "proof": "The numbers are the proof, and they are public: only about 26% of Americans have a will (2026, Trust & Will), and a single estate plan or trust client is worth $1,500 to $5,000 or more to an attorney. Against a $299 to $499 monthly retainer, one or two new clients a month cover the whole year of marketing. We start with a free visibility audit, so you see exactly what families find today before deciding anything.",
    "priceLabel": "$750–$1,500 build + $299–$499/mo",
    "priceNote": "The one-time funnel build is $750–$1,500, plus a $299–$499 monthly lead-generation retainer. Start with the free Islamic-will visibility audit, see where you stand, and decide with the facts in front of you.",
    "process": [
      {
        "title": "Visibility audit",
        "text": "We search the way a Muslim family searches — \"Islamic will near me\", \"Sharia-compliant will\" — and report what they find: your website, your Google presence, and the firms families see instead of you."
      },
      {
        "title": "We build the funnel",
        "text": "Landing pages, the Faraid-calculator lead magnet, the booking flow and the explainer videos, built with your approved wording. Legal content stays yours; we handle the pages, the intake and the follow-up."
      },
      {
        "title": "Consultations arrive, you take the cases",
        "text": "Enquiries arrive organised, with follow-up handled for you. Each month's report shows what came in and where it came from, so you can judge the funnel on your own diary filling up."
      }
    ],
    "faqs": [
      {
        "q": "Do you write wills or give legal advice?",
        "a": "No — never. We do not draft wills, we do not give legal advice, and we do not give religious rulings. The funnel explains your services, your process and what families should prepare. Legal advice stays entirely with your licensed attorneys, and any Sharia questions stay with your own scholars or Sharia board."
      },
      {
        "q": "Is the Faraid calculator legal advice?",
        "a": "No. It is an educational lead magnet that shows families, in general terms, how Islamic inheritance shares work — clearly labelled as general information, not advice for their situation. The calculator's job is to start a conversation that ends in your consultation room, where real advice belongs."
      },
      {
        "q": "Do you guarantee a number of clients?",
        "a": "No, and you should distrust any agency that does. Consultations depend on your fees, your reputation, your capacity and your local market — things no agency controls. What we promise is the work that earns enquiries: pages families trust, a calculator they actually use, and replies that arrive fast."
      },
      {
        "q": "Which cities do you cover?",
        "a": "We serve Islamic estate attorneys across the US, UK and Canada — in any city with Muslim families searching for a Sharia-compliant will. Tell us your city on WhatsApp and we will check your local competition as part of the free audit."
      }
    ],
    "related": [
      "diaspora-language-intake",
      "website-development"
    ],
    "isNew": true,
    "image": "/images/services/islamic-will-estate-funnel-hero.jpg",
    "imageAlt": "Muslim family sitting with an estate attorney across a desk in a bright modern law office, with documents and a laptop on the desk",
    "imageCaption": "The will is decided in a conversation, not on a form: a family that understands the plan trusts the attorney before the paperwork starts.",
    "extraImages": [
      { "after": "problem", "src": "/images/services/islamic-will-estate-funnel-calculator.jpg", "alt": "Laptop screen showing a simple inheritance calculator web page with a clean form and a pie chart, on a bright office desk beside a notebook", "caption": "The calculator is the door in: a family explores their situation in private, in plain language — and books the consultation when the numbers make sense." },
      { "after": "deliverables", "src": "/images/services/islamic-will-estate-funnel-consultation.jpg", "alt": "Estate attorney explaining a will document to an elderly Muslim couple in a calm law office", "caption": "Guardianship, the family home, elderly parents — the questions are always personal. The funnel's job is to get this conversation booked, with the right attorney." }
    ]
  },
{
    "slug": "muslim-therapist-funnel",
    "name": "Faith-Sensitive Therapist Funnel",
    "short": "Done-for-you client funnel for Muslim therapists and counselling practices — local SEO, Google Business Profile, faith-sensitive landing pages and a private consultation-booking funnel that turns searches into booked sessions.",
    "problem": [
      "A Muslim therapist's next client is searching tonight — quietly, on a phone, probably after the children are asleep — for a therapist who understands their faith, their family, and the pressures they cannot explain to a stranger. A private-pay therapy session is typically around $174, and a long-term client stays for ten sessions or more, so one new client is worth roughly $1,740 or more. Yet the therapists who could help them are almost invisible on Google: a bare directory listing, a thin website, no page that says plainly, in language a Muslim client trusts, \"yes, I understand — and here is how to book.\" The client keeps searching, and books with whoever appears first and feels safe.",
      "Client acquisition is the hardest part of running a therapy practice — a 2026 Heard report found 34% of therapists cite it as their number-one difficulty, with acquisition costs of $215 to $350 per client and six to eighteen months to build a full caseload. Solo Muslim therapists depend almost entirely on directory listings such as the Psychology Today Muslim filter and the ICNA and AMENA directories, and their own marketing is weak. Generic therapist-marketing agencies exist, but none of them is Muslim-specific: they cannot write faith-sensitive copy about privacy, family values and iman-friendly language credibly, and solo practices are too small for a large agency to bother with. So the gap stays open, in every city with a Muslim community."
    ],
    "audiences": [
      "Solo Muslim therapists in the US and UK",
      "Group counselling practices serving Muslim clients",
      "Culturally-competent counsellors whose clients are mostly Muslim",
      "Telehealth therapists licensed across several states"
    ],
    "deliverables": [
      "Google Business Profile optimisation: correct categories, services and photos, so \"Muslim therapist near me\" finds you first",
      "Local SEO pages for your city and services — anxiety, family pressure, marriage stress, faith and identity — in language clients actually search",
      "Faith-sensitive landing pages with a privacy-first inquiry form and consultation booking — no client photo or story ever used",
      "Psychology Today Muslim-filter and ICNA/AMENA directory optimisation, so your listings work as hard as your website",
      "Dignified educational short videos — anxiety, family pressure, marriage stress — in your own voice or text-led, with no recitation and no client stories",
      "A follow-up sequence for enquiries that go quiet, in the client's own language where needed",
      "A free visibility audit first: what a Muslim client finds when they search for you today",
      "A short monthly report: enquiries, consultations booked, and where they came from"
    ],
    "proof": "The arithmetic is the proof: a private-pay session is typically around $174 (2025 report), and a long-term client stays for ten sessions or more — roughly $1,740 or more per client — against a $299 to $499 monthly retainer. Two or three new clients cover the retainer, and a 2026 Heard report found 34% of therapists call client acquisition their number-one difficulty, with six to eighteen months to build a full caseload. We start with a free visibility audit, so you see exactly what a Muslim client finds today before deciding anything.",
    "priceLabel": "$750–$1,500 build + $299–$499/mo",
    "priceNote": "The one-time funnel build is $750–$1,500, plus a $299–$499 monthly lead-generation retainer. Start with the free visibility audit, see where you stand, and decide with the facts in front of you.",
    "process": [
      {
        "title": "Visibility audit",
        "text": "We search the way a Muslim client searches — \"Muslim therapist near me\", \"Muslim counsellor\" plus your city — and report what they find: your website, your Google presence, your directory listings, and the therapists clients see instead of you."
      },
      {
        "title": "We build the funnel",
        "text": "Profile, local pages, the privacy-first booking flow, directory optimisation and the explainer videos, built with your approved wording. Only your own license and credentials are ever shown, and no client is ever featured in any form."
      },
      {
        "title": "Consultations arrive, you take the clients",
        "text": "Enquiries arrive organised, with follow-up handled for you. Each month's report shows what came in and where it came from, so you can judge the funnel on your own diary filling up."
      }
    ],
    "faqs": [
      {
        "q": "Do you provide therapy?",
        "a": "No — never. We do not provide therapy, counselling or any clinical service, and we make no medical or outcome claims of any kind. We build the funnel that brings you qualified enquiries and consultation bookings. The therapy itself, and every clinical decision, stays entirely with you as the licensed therapist."
      },
      {
        "q": "Do you guarantee a number of clients?",
        "a": "No, and you should distrust any agency that does. Consultations depend on your fees, your specialisms, your reputation, your capacity and your local market — things no agency controls. What we promise is the work that earns enquiries: pages clients trust, listings they can find, and replies that arrive fast."
      },
      {
        "q": "Will you use my clients' photos or stories in marketing?",
        "a": "Never. No client photo, story, testimonial or identifying detail is ever used in any page, video or post we make for you — not with permission, not anonymised, not at all. Your marketing is built entirely from your own expertise, your credentials and your own voice."
      },
      {
        "q": "Which cities do you cover?",
        "a": "We serve Muslim therapists across the US, UK and Canada — including New York and New Jersey, Houston, Chicago, Dearborn in Michigan, London and Toronto — in any city with Muslim clients searching for a faith-sensitive therapist. Telehealth practices can take clients across several states."
      }
    ],
    "related": [
      "diaspora-language-intake",
      "halal-local-seo"
    ],
    "isNew": true,
    "image": "/images/services/muslim-therapist-funnel-hero.jpg",
    "imageAlt": "Calm warm therapy office where a Muslim woman therapist in hijab listens attentively to a client seated across a small wooden desk, soft daylight and plants",
    "imageCaption": "The consultation is decided in a quiet room, not on a loud advert: a client who feels understood before the first session is a client who books.",
    "extraImages": [
      { "after": "problem", "src": "/images/services/muslim-therapist-funnel-search.jpg", "alt": "Hands holding a smartphone showing a Google search for Muslim therapist near me with map results and business listings", "caption": "One search, one decision. The therapist whose profile is complete, whose reviews are answered and whose booking works is the one the client trusts in that moment." },
      { "after": "deliverables", "src": "/images/services/muslim-therapist-funnel-consultation.jpg", "alt": "Therapist's desk in soft morning light with a laptop showing a booking calendar, a closed notebook, a pen and a cup of tea", "caption": "The booking is the whole funnel in miniature: one clear action, one honest price range, and a practice that answers. Everything else exists to make this moment easy." }
    ]
  },
{
    "slug": "halal-homebuyer-funnel",
    "name": "Halal Homebuyer Funnel",
    "short": "Done-for-you buyer funnel for Muslim realtors and halal-financing loan officers — local SEO, Google Business Profile, riba-free financing explainer pages, and a pre-approval inquiry and WhatsApp funnel that turns searches into qualified buyers.",
    "problem": [
      "A Muslim family buying its first home searches once — usually in the evening, usually on a phone, usually after months of saving — and they call the realtor they can find who understands their one non-negotiable: no riba. A buyer-agent commission on a $400,000 home is worth about $9,680 gross at the Q3 2025 rate of roughly 2.42%, yet the Muslim realtors who serve these families are often invisible on Google: an unclaimed profile, no page that explains riba-free financing in plain language, no way to ask a question without a cold call. The family calls whoever appears first. The missed call is not a lost lead. It is a family buying the biggest purchase of their life from someone else.",
      "Generic real-estate marketing agencies exist, but none of them is Muslim-specific. They cannot explain Musharaka, Murabaha and Ijara credibly, they cannot write about the difference between a conventional mortgage and a riba-free purchase plan without sounding like a brochure, and they cannot speak to a family whose first question is whether the financing is halal. Meanwhile the market is proven and large — Guidance Residential alone has financed more than $12 billion for 45,000 families across 38 states, and US halal home financing is roughly a $500 million-a-year market — yet the realtors who could serve these buyers buy expensive Zillow and Redfin leads instead of being found by the families already searching for them. So the gap stays open, in every large city with a Muslim community."
    ],
    "audiences": [
      "Muslim realtors in the US, UK and Canada",
      "Halal-financing loan officers and mortgage brokers",
      "Real estate teams serving Muslim buyers in diaspora cities",
      "Agents with bilingual staff but English-only marketing"
    ],
    "deliverables": [
      "Google Business Profile optimisation: correct categories, hours, services and photos, so \"Muslim realtor near me\" finds you first",
      "Local SEO pages for your city and services — halal mortgage, riba-free financing, first-time buyer — in language families actually search",
      "Riba-free financing explainer landing pages (Musharaka, Murabaha, Ijara in simple words), written with your approved wording and your lender's own Shariah board reference — never ours",
      "A pre-approval inquiry and WhatsApp funnel, so a buyer who messages in the evening reaches a real person fast, and no enquiry is ever missed silently",
      "First-time buyer short videos — \"first home, without riba — what are the steps\" — in English, Urdu and Arabic where your buyers need it",
      "Review management: asking happy buyers at the right time, and answering every review with care",
      "A free visibility audit first: what a Muslim buyer finds when they search for you today",
      "A short monthly report: enquiries, pre-approval calls, profile views and direction requests"
    ],
    "proof": "The arithmetic is the proof: at the Q3 2025 buyer-agent commission of roughly 2.42%, a single $400,000 home is worth about $9,680 gross buyer-side before the brokerage split — against a $399 to $699 monthly retainer. One closed deal covers a whole year of the funnel. And the market is proven: Guidance Residential alone has financed more than $12 billion for 45,000 families across 38 states. We start with a free visibility audit, so you see exactly what a Muslim buyer finds today before deciding anything.",
    "priceLabel": "$1,000–$2,000 build + $399–$699/mo",
    "priceNote": "The one-time funnel build is $1,000–$2,000, plus a $399–$699 monthly lead-generation retainer. Start with the free visibility audit, see where you stand, and decide with the facts in front of you.",
    "process": [
      {
        "title": "Visibility audit",
        "text": "We search the way a Muslim buyer searches — \"Muslim realtor near me\", \"halal mortgage near me\" — and report what they find: your profile, your reviews, and the agents Google shows instead of you."
      },
      {
        "title": "We build the funnel",
        "text": "Profile, local pages, the riba-free financing explainers, the pre-approval and WhatsApp funnel and the first-time buyer videos, built with your approved wording and your lender's own Shariah board reference. We never provide financing and never give a fatwa."
      },
      {
        "title": "Qualified buyers arrive, you close the deals",
        "text": "Enquiries arrive organised, with follow-up handled for you. Each month's report shows what came in and where it came from, so you can judge the funnel on your own diary filling up."
      }
    ],
    "faqs": [
      {
        "q": "Do you provide halal home financing or give a fatwa?",
        "a": "No — never. We do not provide financing, we do not arrange loans, and we do not give fatwas or religious rulings. The funnel sends qualified buyers to you, a licensed agent, and to your licensed lender. Any Shariah reference on the pages is your lender's own Shariah board, never ours."
      },
      {
        "q": "Do you guarantee closed deals?",
        "a": "No, and you should distrust any agency that does. Closings depend on your listings, your prices, your local market and the buyer's financing — things no agency controls. What we promise is the work that earns the enquiry: pages buyers trust, financing explained plainly, and replies that arrive fast."
      },
      {
        "q": "I am a solo realtor. Can this still work?",
        "a": "Yes — solo agents are a common starting point. The funnel is built around your real capacity: the local pages, the financing explainers and the WhatsApp flow all work whether you are one agent or a whole team. A solo realtor who answers fast beats a large brokerage that does not answer at all."
      },
      {
        "q": "Which cities do you cover?",
        "a": "We serve Muslim realtors and halal-financing loan officers across the US, UK and Canada, with a focus on diaspora cities — Houston, Dearborn, Chicago, New Jersey and New York, Dallas, London and Toronto. Message us on WhatsApp with your city and we will check your local competition as part of the free audit."
      }
    ],
    "related": [
      "islamic-will-estate-funnel",
      "halal-local-seo"
    ],
    "isNew": true,
    "image": "/images/services/halal-homebuyer-funnel-hero.jpg",
    "imageAlt": "Happy Muslim family with two children standing outside a modern suburban house as a realtor hands over the keys, in bright daylight",
    "imageCaption": "The keys change hands in a moment — but the family chose their realtor months earlier, in a search. Being found then is the whole funnel.",
    "extraImages": [
      { "after": "problem", "src": "/images/services/halal-homebuyer-funnel-search.jpg", "alt": "Smartphone in a person's hands showing a Google search for Muslim realtor near me with map results and business listings", "caption": "One search, one call. The realtor who appears with a complete profile, answered reviews and a working number is the one the family trusts in that moment." },
      { "after": "deliverables", "src": "/images/services/halal-homebuyer-funnel-keys.jpg", "alt": "Close-up of house keys being handed over a wooden table with a small sold sign and purchase documents, in warm light", "caption": "A single closed deal covers a whole year of the funnel. The pages, the explainers and the fast replies exist to make that handover happen." }
    ]
  },
  {
    "slug": "gbp-fix-review-system",
    "name": "GBP Fix + Review System",
    "short": "A one-off fix of your Google Business Profile — categories, hours, photos, services, Q&A and posts — plus a simple review system (QR counter card, staff script, reply templates) so the customers already searching for you choose you. Starts with a free diagnostic scorecard.",
    "problem": [
      "When a customer searches “near me” on Google, they never see your shop, your kitchen or your waiting room. They see a profile: a star rating, a review count, a handful of photos, and whether the owner ever replies. That profile is where the decision is made — and for most independent businesses it is half-finished: wrong category, missing hours, three old photos, no services listed, and reviews sitting unanswered since last year.",
      "Meanwhile the competitor a few streets away — not better, just better-kept — has 200 reviews, fresh photos and replies on everything, so Google shows them first and customers call them first. Research backs up how hard this hits: BrightLocal's 2026 consumer survey found that 47% of customers will not even consider a business with fewer than 20 reviews. Most owners know reviews matter; what they do not have is the time to fix the profile properly or a system that keeps new reviews coming. That is exactly the gap this service fills — a one-off fix, not another monthly retainer."
    ],
    "audiences": [
      "Single-location restaurants and takeaways, including halal food businesses in the UK, US and Canada",
      "Plumbers, HVAC and other home-service trades with one service area",
      "Dentists, clinics and other single-location practices",
      "Independent shops, salons and local services with a thin or neglected Google profile"
    ],
    "deliverables": [
      "A free diagnostic scorecard first: your profile scored on 10 checks against your top local competitor, with the real numbers from Google Maps — before any price is mentioned",
      "Categories corrected: the right primary category and useful secondary categories",
      "Business hours and special hours set accurately — holidays, Ramadan hours and seasonal changes included where they apply",
      "Services list built out, with prices where you provide them",
      "Photos uploaded and put in the right order, cover and logo set, and a simple phone shot list for any gaps we flag",
      "Website, menu and booking links checked and fixed",
      "Attributes set where true — halal, women-owned, wheelchair access, payment methods",
      "Q&A seeded with the five questions customers actually ask, answered in your words",
      "Business description rewritten (750 characters, keyword-natural, no stuffing) and your first two Google Posts written and published",
      "Review system: your direct review link created and tested, a print-ready QR card for the counter or receipt, one polite sentence for staff to say at payment, and a WhatsApp/SMS template to send after a job",
      "Review reply templates — three positive, two neutral, two negative — calm and professional, plus a one-page sheet on checking and replying to new reviews each week",
      "Before-and-after screenshots of your profile, so you can see every change we made"
    ],
    "proof": "The proof is the scorecard itself. Before you pay anything, we score your profile against your top local competitor on 10 checks — review count, rating, photos, hours, categories, services, Q&A, owner replies, recent posts and your website link — using your real, same-day Google Maps numbers. You keep the scorecard either way, and you can hand it to anyone. If we cannot complete the fixes listed in your scorecard, you pay nothing further and we refund your deposit. Completed work that is live on your profile is not refundable — you can see every change before the balance is due.",
    "priceLabel": "$149–$299 one-off (+ optional care plan $99–$199/mo)",
    "priceNote": "The fix is $149 for a single small profile, $199 standard, and $299 for a fuller profile with multiple service areas or heavy photo work. The exact fixed price is quoted after your free scorecard — never before, and never hourly. Terms are 50% upfront via Payoneer and 50% on delivery. The optional care plan ($99–$199/month, billed monthly in advance) covers a weekly Google Post, review replies drafted for your approval, a one-page monthly report and photo and hours updates as needed.",
    "process": [
      {
        "title": "Free scorecard",
        "text": "Message us on WhatsApp with your business name and city. We check your profile against your top local competitor on 10 checks and send you the one-page scorecard — free, no obligation, yours to keep."
      },
      {
        "title": "Fixed quote and access",
        "text": "If you want the fixes done, we quote one fixed price from the scorecard. On your go-ahead and the 50% upfront payment, you add us as a Manager on your Google Business Profile — we never ask for your password."
      },
      {
        "title": "The fix and the review system",
        "text": "We work through the scorecard in order — categories, hours, links, services, attributes, description, photos, Q&A, posts — then set up the review link, QR card, staff script and reply templates. Our target is seven days from upfront payment to handover; most simple profiles are done in two to three."
      },
      {
        "title": "Walkthrough and optional care plan",
        "text": "You receive before-and-after screenshots and a short walkthrough: what changed, how to use the QR card and templates, and how to check reviews weekly. If you want us to keep it running, the care plan is offered once — a no is final, with no repeat pitching."
      }
    ],
    "faqs": [
      {
        "q": "What exactly is included in the fix?",
        "a": "Everything on your scorecard that is marked fixable: categories, hours and special hours, services list, photo upload and ordering with a shot list for gaps, website/menu/booking links, true attributes, your Q&A seeded with five real customer questions, a rewritten business description, and your first two Google Posts. The review system is included in the same price: tested review link, print-ready QR card, a staff request script, an after-job message template, seven review reply templates and a one-page weekly routine sheet."
      },
      {
        "q": "How is my price decided?",
        "a": "From the scorecard, not from a sales call. A single small takeaway or shop profile is $149, a standard profile is $199, and a fuller profile with multiple service areas or heavy photo work is $299. We quote the exact fixed figure after the free diagnostic and before you commit to anything, so the price depends only on how much of the scorecard you want done. Payment is 50% upfront via Payoneer and 50% on delivery."
      },
      {
        "q": "Do you need my Google password?",
        "a": "Never — no exceptions. You add our working email as a Manager on your Google Business Profile, which lets us make the edits while you stay the owner and can remove us at any time. If you would rather not grant access at all, we can supply a guided fix list from your scorecard instead, and you or your staff apply the changes yourselves."
      },
      {
        "q": "Do you guarantee more reviews or the top spot on Google?",
        "a": "No, and you should distrust any agency that does. Rankings and review counts depend on your customers, your competition and Google — things no agency controls. What we guarantee is the work: a complete, accurate profile and a working system that makes it easy for real customers to leave honest reviews. We never buy reviews, write fake ones or use gating tricks — those risk your profile, and they are against Google's rules and ours."
      },
      {
        "q": "What does the care plan add?",
        "a": "The care plan ($99–$199 a month, billed monthly in advance) keeps the profile alive after the fix: one Google Post written and published every week, replies to new reviews drafted for your approval — or posted directly if you grant that permission — a one-page monthly report covering review count, rating, search views and calls or directions from your profile insights, and photo and hours updates whenever they change, including holiday and Ramadan hours. It is optional, and you can start or stop it month to month."
      }
    ],
    "related": [
      "halal-local-seo",
      "appointment-reminders-reviews"
    ],
    "isNew": true,
    "image": "/images/services/gbp-fix-review-system-hero.jpg",
    "imageAlt": "Owner of a small halal takeaway behind his counter in the evening, looking at a smartphone showing his Google Maps business listing and star rating",
    "imageCaption": "Your profile is your shopfront in the moment a customer searches. This service fixes that shopfront — once, properly — and sets up the system that keeps reviews coming.",
    "extraImages": [
      {
        "after": "problem",
        "src": "/images/services/gbp-fix-review-system-reviews.jpg",
        "alt": "Smartphone on a restaurant counter beside the till, its screen showing customer reviews with star ratings and no owner replies",
        "caption": "Unanswered reviews are a public conversation you are not part of. Customers read the silence as an answer — and choose the business that replies."
      },
      {
        "after": "deliverables",
        "src": "/images/services/gbp-fix-review-system-qr-card.jpg",
        "alt": "Printed counter card with a large QR code and five stars standing on a shop counter beside the card payment terminal",
        "caption": "The review system in one object: a QR card at the till, one polite sentence from staff, and a short link that takes a happy customer straight to the review box."
      }
    ]
  }  ,
  {
    "audiences": [
      "Muslim home-care agencies in the US and UK",
      "Halal home-care providers serving elderly clients at home",
      "Small care agencies with bilingual staff but English-only marketing",
      "New home-care agencies launching in diaspora cities"
    ],
    "deliverables": [
      "Google Business Profile optimisation: correct categories, services, hours and photos, so \"Muslim home care near me\" and \"halal home care\" find you first",
      "Local SEO pages for your city and services — elderly care at home, dementia support, respite care, live-in care — in the words families actually search",
      "Faith-aware landing pages: halal meals, prayer-time respect, same-gender caregiver option, Urdu and Arabic-speaking caregiver matching — written with your approved wording",
      "A family inquiry and callback funnel built for the adult child who decides: one clear action, a same-day callback promise, and a plain explanation of what the first assessment covers",
      "Dignified trust-building short videos — caregiver introductions and dignity-first messaging — with no client ever filmed, photographed or named",
      "A free family visibility audit first: what a Muslim family finds when they search for home care in your city today",
      "Review management: asking grateful families at the right time, and answering every review with care",
      "A short monthly report: enquiries, callbacks, assessments booked, and where they came from"
    ],
    "extraImages": [
      {
        "after": "problem",
        "alt": "Young Muslim woman in hijab sitting on a sofa at home in the evening, holding a smartphone and searching for home care for her elderly father",
        "caption": "One search, one decision, made late at night by a daughter who is worried and in a hurry. The agency with a complete profile and a working callback is the one she trusts in that moment.",
        "src": "/images/services/faith-aware-home-care-search.jpg"
      },
      {
        "after": "deliverables",
        "alt": "Friendly care agency coordinator at a bright office desk on a phone call with a family, smiling warmly, with a laptop showing a care schedule calendar",
        "caption": "The callback is the whole funnel in miniature: one clear action, one honest answer, and an agency that picks up. Everything else exists to make this moment easy.",
        "src": "/images/services/faith-aware-home-care-family-call.jpg"
      }
    ],
    "faqs": [
      {
        "a": "No — never. We do not provide home care, nursing or any medical service, and we make no medical or outcome claims of any kind. We build the funnel that brings you qualified family enquiries and assessment bookings. The care itself, and every clinical decision, stays entirely with you as the licensed agency.",
        "q": "Do you provide home care or medical care?"
      },
      {
        "a": "No, and you should distrust any agency that does. Enquiries depend on your fees, your capacity, your reputation and your local market — things no agency controls. What we promise is the work that earns enquiries: pages families trust, a profile they can find, and callbacks that arrive fast.",
        "q": "Do you guarantee a number of new clients?"
      },
      {
        "a": "Never. No client photo, video, story or identifying detail is ever used in any page, video or post we make for you — not with permission, not anonymised, not at all. Your marketing is built entirely from your own caregivers' introductions, your service and your own voice.",
        "q": "Will you film or photograph our clients for marketing?"
      },
      {
        "a": "We serve Muslim home-care agencies across the US, UK and Canada — including New York and New Jersey, Houston, Chicago, Dearborn in Michigan, London, Birmingham and Toronto — in any city with Muslim families searching for faith-aware care at home. Message us on WhatsApp with your city and we will check your local competition as part of the free audit.",
        "q": "Which cities do you cover?"
      }
    ],
    "image": "/images/services/faith-aware-home-care-hero.jpg",
    "imageAlt": "Kind professional home caregiver in a modest uniform gently helping a smiling elderly Muslim man with a white beard walk in a bright living room at home",
    "imageCaption": "Care is decided by the family, at home, in a quiet moment — and the agency that is found first, and sounds like it understands, is the one that gets the call.",
    "isNew": true,
    "name": "Faith-Aware Home-Care Funnel",
    "priceLabel": "$1,000–$2,000 build + $499–$799/mo",
    "priceNote": "The one-time funnel build is $1,000–$2,000, plus a $499–$799 monthly lead-generation retainer. Start with the free family visibility audit, see where you stand, and decide with the facts in front of you.",
    "problem": [
      "A daughter in New Jersey is searching tonight — quietly, on her phone, after putting her own children to bed — for care for her father, who lives alone and is starting to struggle with the stairs. She types \"Muslim home care near me\" and finds three agencies. Two have no website at all. The third has a generic page that says nothing about halal meals, prayer times, a same-gender caregiver, or a caregiver who speaks Urdu. She closes the tab and calls the agency her cousin mentioned instead. That agency did not win on care quality. It won on being findable — and on sounding like it understood the family.",
      "The arithmetic makes the invisibility expensive. A typical home-care client is worth about $18,200 in revenue over six months at the 2025 median of $35 an hour for 20 hours a week — roughly $6,370 in gross profit — so one new family covers a whole year of a marketing retainer several times over. Yet Muslim home-care agencies in the US and UK are almost invisible on Google: an unclaimed profile, no page that answers a family's faith questions, no way to ask for a callback without a cold call. Generic home-care marketing agencies exist, but their copy is English-generic: they cannot write credibly about halal meals, prayer schedules, modesty and gender preference, or language-matched caregivers, and small Muslim agencies are too small for a large agency to bother with. So the gap stays open, in every city with an ageing Muslim community."
    ],
    "process": [
      {
        "text": "We search the way a worried adult child searches — \"Muslim home care near me\", \"halal home care\" plus your city — and report what they find: your profile, your reviews, and the agencies Google shows instead of you.",
        "title": "Family visibility audit"
      },
      {
        "text": "Profile, local pages, the faith-aware landing pages, the callback funnel and the dignified introduction videos, built with your approved wording. Only your own licensed service and your own caregivers are ever shown, and no client is ever featured in any form.",
        "title": "We build the funnel"
      },
      {
        "text": "Enquiries arrive organised, with the callback handled fast. Each month's report shows what came in and where it came from, so you can judge the funnel on your own assessment diary filling up.",
        "title": "Families reach you, you take the assessments"
      }
    ],
    "proof": "The arithmetic is the proof: at the 2025 median of $35 an hour for 20 hours a week, a typical home-care client is worth about $18,200 in revenue over six months — roughly $6,370 in gross profit — against a $499 to $799 monthly retainer. One new family covers a whole year of the funnel several times over, and the diaspora population that needs this care grows every year. We start with a free family visibility audit, so you see exactly what a Muslim family finds today before deciding anything.",
    "related": [
      "muslim-therapist-funnel",
      "halal-local-seo"
    ],
    "short": "Done-for-you family inquiry funnel for Muslim home-care agencies — local SEO, Google Business Profile, faith-aware landing pages and a callback funnel that turns worried adult children into booked care assessments.",
    "slug": "faith-aware-home-care"
  },
  {
    "audiences": [
      "Independent Muslim financial advisors in the US and UK",
      "Solo CFPs and small RIAs serving Muslim clients",
      "Sharia-compliant wealth planners with a $100,000+ client base",
      "Advisors with bilingual staff but English-only marketing"
    ],
    "deliverables": [
      "Google Business Profile optimisation: correct categories, services, hours and photos, so \"halal financial advisor near me\" and \"Sharia-compliant financial planner\" find you first",
      "Local SEO pages for your city and services — retirement, halal 401(k) and IRA allocation, zakat on investments, children's education funds — in the words Muslim investors actually search",
      "Faith-aware landing pages written in riba-free language, with your approved wording and your own Shariah board reference — never ours",
      "A free Halal Portfolio Check lead magnet: a screening-summary style report on the investor's current holdings, built with your approved method",
      "A consultation-booking funnel, so an investor who messages in the evening reaches a real person fast, and no enquiry is ever missed silently",
      "Halal-investing explainer short videos — \"retirement without riba — what are the steps\" — in English, Urdu and Arabic where your clients need it",
      "A free advisor visibility audit first: what a Muslim investor finds when they search for you today",
      "A short monthly report: enquiries, consultations booked, and where they came from"
    ],
    "extraImages": [
      {
        "after": "problem",
        "alt": "Muslim man in his thirties sitting on a sofa at home in the evening, holding a smartphone and searching for a halal financial advisor",
        "caption": "One search, one decision. The advisor who appears with a complete profile, a plain explanation of halal investing and a working booking is the one the family trusts in that moment.",
        "src": "/images/services/halal-wealth-funnel-search.jpg"
      },
      {
        "after": "deliverables",
        "alt": "Financial advisor's desk in soft morning light with a laptop showing a simple investment portfolio dashboard, a closed notebook, a pen and a cup of tea",
        "caption": "The consultation is the whole funnel in miniature: one clear action, one honest explanation, and an advisor who answers. Everything else exists to make this moment easy.",
        "src": "/images/services/halal-wealth-funnel-consultation.jpg"
      }
    ],
    "faqs": [
      {
        "a": "No — never. We do not give financial advice, we do not recommend investments, and we make no returns claims of any kind. We build the funnel that brings you qualified consultation bookings. The advice itself, and every investment decision, stays entirely with you as the licensed advisor.",
        "q": "Do you give financial advice or recommend investments?"
      },
      {
        "a": "No, and you should distrust any agency that does. Consultations depend on your fees, your minimums, your reputation and your local market — things no agency controls. What we promise is the work that earns enquiries: pages investors trust, a profile they can find, and replies that arrive fast.",
        "q": "Do you guarantee a number of new clients?"
      },
      {
        "a": "Yes — solo advisors are a common starting point. The funnel is built around your real capacity: the local pages, the Portfolio Check and the booking flow all work whether you are one advisor or a whole firm. A solo advisor who answers fast beats a large firm that does not answer at all.",
        "q": "I am a solo advisor. Can this still work?"
      },
      {
        "a": "We serve independent Muslim financial advisors and Sharia-compliant wealth planners across the US, UK and Canada, with a focus on diaspora cities — Houston, Dallas, Dearborn, Chicago, New Jersey and New York, London and Toronto. Message us on WhatsApp with your city and we will check your local competition as part of the free audit.",
        "q": "Which cities do you cover?"
      }
    ],
    "image": "/images/services/halal-wealth-funnel-hero.jpg",
    "imageAlt": "Professional Muslim financial advisor in a suit explaining a retirement plan on a laptop to a young Muslim couple in a bright modern office",
    "imageCaption": "The first meeting is decided in a search, not in an office: an investor who finds an advisor who understands riba-free investing is an investor who books.",
    "isNew": true,
    "name": "Halal Wealth Client Funnel",
    "priceLabel": "$1,000–$2,000 build + $499–$799/mo",
    "priceNote": "The one-time funnel build is $1,000–$2,000, plus a $499–$799 monthly lead-generation retainer. Start with the free advisor visibility audit, see where you stand, and decide with the facts in front of you.",
    "problem": [
      "A Muslim family in Houston has finally saved enough to think seriously about retirement, and they have one non-negotiable: no riba. They search \"halal financial advisor near me\" and find robo-advisors with $100,000 minimums, fund pages full of jargon, and one independent advisor whose profile is bare and whose website says nothing about zakat on investments, halal allocation for a 401(k), or an education fund without interest. They give up and stay with a conventional advisor they do not fully trust. The independent advisor who could have helped them never knew the family existed — because the family could not find him.",
      "The arithmetic makes the invisibility expensive. A single $100,000 client is worth roughly $1,000 a year in recurring fees at a typical 1% annual rate, and clients stay for years — so one new client covers a whole year of a marketing retainer. Yet independent Muslim advisors are almost invisible on Google: an unclaimed profile, no page that explains halal investing in plain words, no way to book a consultation without a cold call. Halal investing products exist — Wahed, Amana and Iman funds, ShariaPortfolio and NoorVest with $100,000 minimums — but they sell products, not advisors. Generic advisor-marketing agencies exist, but their copy is English-generic, they cannot write credibly about riba, purification, AAOIFI and Dow Jones Islamic screens or zakat on investments, and their retainers run $3,500 to $12,000 a month. So the gap stays open, in every city with Muslim families saving for the future."
    ],
    "process": [
      {
        "text": "We search the way a Muslim investor searches — \"halal financial advisor near me\", \"Sharia-compliant financial planner\" plus your city — and report what they find: your profile, your reviews, and the advisors Google shows instead of you.",
        "title": "Advisor visibility audit"
      },
      {
        "text": "Profile, local pages, the faith-aware landing pages, the Halal Portfolio Check lead magnet and the consultation-booking funnel, built with your approved wording and your own Shariah board reference. We never give financial advice and never recommend an investment.",
        "title": "We build the funnel"
      },
      {
        "text": "Enquiries arrive organised, with follow-up handled for you. Each month's report shows what came in and where it came from, so you can judge the funnel on your own consultation diary filling up.",
        "title": "Investors reach you, you take the consultations"
      }
    ],
    "proof": "The arithmetic is the proof: a single $100,000 client is worth roughly $1,000 a year in recurring fees at a typical 1% annual rate, and clients stay for years — against a $499 to $799 monthly retainer that is five to ten times cheaper than the $3,500 to $12,000 a month generic advisor-marketing agencies charge. One new client covers a whole year of the funnel, and every year brings new Muslim investors searching. We start with a free advisor visibility audit, so you see exactly what a Muslim investor finds today before deciding anything.",
    "related": [
      "islamic-will-estate-funnel",
      "halal-local-seo"
    ],
    "short": "Done-for-you client funnel for independent Muslim financial advisors and Sharia-compliant wealth planners — local SEO, Google Business Profile, faith-aware landing pages and a consultation-booking funnel that turns searches into booked first meetings.",
    "slug": "halal-wealth-funnel"
  },
  {
    "audiences": [
      "Women-only fitness studios in the US, UK, Canada and Australia",
      "Muslim-friendly gyms and modest Pilates and strength studios",
      "Female-only swim, yoga and barre studios with women-only hours",
      "Studio owners who are trainers first and marketers second"
    ],
    "deliverables": [
      "Google Business Profile optimisation: correct categories, women-only hours, services and photos, so \"women only gym near me\" and \"Muslim women gym near me\" find you first",
      "Local SEO pages for your city and your classes — women-only Pilates, modest strength training, female-coach sessions, prayer-friendly timings — in the words Muslim women actually search",
      "Privacy-first landing pages: no cameras, women-only hours, female coaches, modest dress welcome, and a clear statement of who can and cannot enter — written in your own approved words",
      "A free-trial and first-class booking funnel, so a woman who messages in the evening reaches a real person fast, and no enquiry is ever missed silently",
      "Facility-only short videos — studio tour, female coach introduction, class timetable walkthrough — never filming members, because privacy is the selling point",
      "A free member visibility audit first: what a Muslim woman finds when she searches for a women-only gym in your city today",
      "A short monthly report: enquiries, trial classes booked, and where they came from"
    ],
    "extraImages": [
      {
        "after": "problem",
        "alt": "Muslim woman wearing a hijab sitting on a sofa at home in the evening, holding a smartphone and searching for a women-only gym near her",
        "caption": "One search, one decision. The studio that appears with a complete profile, a plain privacy promise and a working trial booking is the one she trusts in that moment.",
        "src": "/images/services/modest-member-funnel-search.jpg"
      },
      {
        "after": "deliverables",
        "alt": "Friendly female fitness coach in modest athletic wear standing at the reception desk of a bright women-only studio beside a weekly class timetable board",
        "caption": "The coach is the welcome, not the advert. Everything before this moment — search, pages, replies — exists to get the right women into this studio.",
        "src": "/images/services/modest-member-funnel-coach.jpg"
      }
    ],
    "faqs": [
      {
        "a": "No — never. We do not provide fitness coaching, training plans or any health advice. We build the funnel that brings you qualified trial bookings and membership enquiries. The coaching itself, and every class, stays entirely with you and your qualified female coaches.",
        "q": "Do you provide fitness coaching or training?"
      },
      {
        "a": "Never. No member is ever photographed or filmed for marketing — not in class, not in testimonials, not in the background of a shot. Our videos show the facility, the coach and the timetable only. Privacy is the reason women choose your studio, so it is the one rule we never break.",
        "q": "Do you film or photograph members?"
      },
      {
        "a": "No, and you should distrust any agency that does. Trial bookings depend on your timetable, your prices, your reviews and your local market — things no agency controls. What we promise is the work that earns enquiries: pages women trust, a profile they can find, and replies that arrive fast.",
        "q": "Do you guarantee a number of new members?"
      },
      {
        "a": "Yes — a single small studio is a common starting point. The funnel is built around your real capacity: the local pages, the trial booking and the follow-up all work whether you run one room or three branches. A small studio that answers fast beats a large gym that does not answer at all.",
        "q": "I run a small studio. Can this still work?"
      },
      {
        "a": "We serve women-only and Muslim-friendly fitness studios across the US, UK, Canada and Australia, with a focus on diaspora cities — Houston, Dearborn, Chicago, New York and New Jersey, London and Birmingham, Toronto and Calgary, Sydney and Melbourne. Message us on WhatsApp with your city and we will check your local competition as part of the free audit.",
        "q": "Which cities do you cover?"
      }
    ],
    "image": "/images/services/modest-member-funnel-hero.jpg",
    "imageAlt": "Bright modern women-only fitness studio interior in soft morning light, with pilates reformers, yoga mats, plants and large windows, no people and no cameras",
    "imageCaption": "The first visit is decided in a search, not in the studio: a woman who finds a place that understands privacy is a woman who books a trial.",
    "isNew": true,
    "name": "Modest Member Funnel",
    "priceLabel": "$1,000–$2,000 build + $399–$699/mo",
    "priceNote": "The one-time funnel build is $1,000–$2,000, plus a $399–$699 monthly member-generation retainer. Start with the free member visibility audit, see where you stand, and decide with the facts in front of you.",
    "problem": [
      "A Muslim woman in Calgary has finally decided to start exercising. She has one non-negotiable: a place where no man will walk in, no camera will record her, and she can train without her hijab in peace. She searches \"Muslim women gym near me\" and finds big co-ed chains, a women-only gym forty minutes away with a bare profile and no timetable, and a Pilates studio whose website says nothing about women-only hours, female coaches or modest dress. She gives up and stays at home. The small studio two streets away that could have helped her never knew she existed — because she could not find it.",
      "The arithmetic makes the invisibility expensive. The global women-only gym market was about $5.30 billion in 2025 and is forecast to reach about $8.52 billion by 2033, and female-only gyms already hold about 62.4% of the single-sex gym market — with religious and cultural preferences named directly as a driver. New studios are opening right now: FITRA, a women-only gym in Calgary, opened in late October 2026 next to an Islamic centre, on a plain \"no men, no cameras\" promise. Yet the studios themselves are almost invisible on Google: an unclaimed profile, no page that explains women-only hours in plain words, no way to book a trial class without a cold call. Generic gym-marketing agencies chase the big chains and their standard playbook — member testimonials on camera, mixed-class reels — would actively harm a studio whose whole promise is privacy. So the gap stays open, in every city where Muslim women are searching for a place to train."
    ],
    "process": [
      {
        "text": "We search the way a Muslim woman searches — \"women only gym near me\", \"Muslim women gym near me\" plus your city — and report what she finds: your profile, your reviews, and the studios Google shows instead of you.",
        "title": "Member visibility audit"
      },
      {
        "text": "Profile, local pages, the privacy-first landing pages, the trial-class booking funnel and facility-only videos, built with your approved wording. We never film a member and never make a weight-loss or health claim.",
        "title": "We build the funnel"
      },
      {
        "text": "Enquiries arrive organised, with follow-up handled for you. Each month's report shows what came in and where it came from, so you can judge the funnel on your own trial classes filling up.",
        "title": "Women reach you, you take the trial classes"
      }
    ],
    "proof": "The market is the proof: a women-only gym market of about $5.30 billion in 2025 growing toward about $8.52 billion by 2033, female-only gyms holding about 62.4% of the single-sex market, and new studios like FITRA in Calgary opening on a \"no men, no cameras\" promise — against a $399 to $699 monthly retainer that is a fraction of what generic gym-marketing agencies charge for chains. One full class of new members covers months of the funnel, and every month brings more Muslim women searching. We start with a free member visibility audit, so you see exactly what a woman finds today before deciding anything.",
    "related": [
      "halal-local-seo",
      "gbp-fix-review-system"
    ],
    "short": "Done-for-you member funnel for women-only and Muslim-friendly fitness studios — local SEO, Google Business Profile, privacy-first landing pages and a trial-class booking funnel that turns searches into booked first classes.",
    "slug": "modest-member-funnel"
  },
  {
    "audiences": [
      "Small and mid-size Umrah travel agencies in the US and Canada",
      "Agencies running Ramadan and December school-holiday Umrah groups",
      "Masjid-affiliated group-trip organisers working with a licensed agency",
      "Agency owners who are operators first and marketers second"
    ],
    "deliverables": [
      "Google Business Profile optimisation: correct categories, services, hours and photos, so \"Umrah packages from [your city]\" and \"Umrah travel agency near me\" find you first",
      "Local SEO pages for your city and your packages — Ramadan Umrah, December Umrah, 10-night and 14-night packages — in the words Muslim families actually search",
      "A landing page for every package: nights, hotel distance from the Haram, inclusions, from-price and the date the price was checked — so a family can compare without calling three agencies",
      "A WhatsApp inquiry and callback funnel, so a family that messages in the evening reaches a real person fast, and no enquiry is ever missed silently",
      "Trust-building short videos — agency introduction, package walkthrough, past pilgrims' written reviews on screen — never claiming footage of the Haram",
      "A free booking visibility audit first: what a family finds when it searches for Umrah packages in your city today",
      "A short monthly report: enquiries, package inquiries, and where they came from"
    ],
    "extraImages": [
      {
        "after": "problem",
        "alt": "Muslim family with two children sitting together at a dining table at home in the evening, parents looking at a laptop showing Umrah travel packages",
        "caption": "One search, one family decision. The agency that appears with a complete profile, clear package pages and a working inquiry is the one the family trusts in that moment.",
        "src": "/images/services/umrah-booking-funnel-search.jpg"
      },
      {
        "after": "deliverables",
        "alt": "Smartphone on a wooden desk showing a friendly chat conversation with a travel agency about Umrah package dates, a passport and printed itinerary beside it",
        "caption": "The booking is won in the reply, not in the advert: a family that gets a clear answer in minutes stops calling other agencies.",
        "src": "/images/services/umrah-booking-funnel-whatsapp.jpg"
      }
    ],
    "faqs": [
      {
        "a": "No — never. We are not a travel agency, not a visa agent, and not a Nusuk permit handler. We build the funnel that brings you qualified booking inquiries. The travel itself, the visa, the permits and the hotels stay entirely with you as the licensed agency.",
        "q": "Are you a travel agency or visa agent?"
      },
      {
        "a": "No, and you should distrust any agency that does. We make no visa guarantee and no price guarantee — prices change, visas are decided by the authorities, and protections such as ATOL or IATA cover are your agency's own. What we promise is the work that earns enquiries: package pages families trust, a profile they can find, and replies that arrive fast.",
        "q": "Do you guarantee visas or prices?"
      },
      {
        "a": "No — we never claim Haram footage, never present a stock clip as a real trip, and never use a past pilgrim's words without permission. The videos show your agency, your packages and written reviews on screen. Trust is the whole business here, and a funnel that fakes it is not a funnel.",
        "q": "Do your videos show the Haram or real pilgrims?"
      },
      {
        "a": "Yes — a small agency is a common starting point. The funnel is built around your real capacity: the package pages, the WhatsApp inquiry flow and the follow-up all work whether you run two groups a year or twenty. A small agency that answers fast beats a large agency that does not answer at all.",
        "q": "I run a small agency. Can this still work?"
      },
      {
        "a": "We serve Umrah travel agencies across the US and Canada, with a focus on diaspora cities — Dearborn, Houston, Dallas, Chicago, New York and New Jersey, London and Birmingham, Toronto. Message us on WhatsApp with your city and we will check your local competition as part of the free audit.",
        "q": "Which cities do you cover?"
      }
    ],
    "image": "/images/services/umrah-booking-funnel-hero.jpg",
    "imageAlt": "Warm modern travel agency office interior with a consultant desk, Umrah package brochures, a wall map and a small model mosque on a shelf",
    "imageCaption": "The first booking is decided in a search, not in the office: a family that finds an agency that explains its packages plainly is a family that inquires.",
    "isNew": true,
    "name": "Umrah Booking Funnel",
    "priceLabel": "$1,000–$2,000 build + $499–$799/mo",
    "priceNote": "The one-time funnel build is $1,000–$2,000, plus a $499–$799 monthly booking-generation retainer. Start with the free booking visibility audit, see where you stand, and decide with the facts in front of you.",
    "problem": [
      "A Muslim family in Dearborn has been saving for two years for their first Umrah. The parents, the grandmother and two children will travel together, and the decision is the biggest the family will make all year. They search \"Umrah packages from Detroit\" and find big aggregator sites, one agency whose website lists no packages at all, and a Facebook page last updated eight months ago. Nobody answers their message that evening. They give up and ask at the masjid instead. The small licensed agency three streets away that could have helped them never knew the family existed — because the family could not find it.",
      "The arithmetic makes the invisibility expensive. More than 18 million pilgrims now travel for Umrah from outside Saudi Arabia — growth of about 214% between 2022 and 2025 — and the Nusuk app alone has more than 51 million users. A mid-range US package runs roughly $2,500 to $3,500 per person plus $800 to $1,300 in flights, so a single family booking is worth thousands of dollars in package revenue — one or two bookings cover a whole year of a marketing retainer. And the timing is unforgiving: Ramadan 2027 begins around 8 February 2027, agencies take Ramadan bookings three to six months ahead, and last-ten-nights hotels near the Haram sell out months early. Yet most small Umrah agencies still run on referrals and masjid announcements, with generic websites and no package-specific pages on Google. Paid-ad specialists exist in the UK, but no done-for-you organic funnel retainer serves the small US and Canadian agencies at an offshore price. So the gap stays open, in every city where families are searching for Umrah."
    ],
    "process": [
      {
        "text": "We search the way a Muslim family searches — \"Umrah packages from [your city]\", \"Umrah travel agency near me\" — and report what they find: your profile, your reviews, and the agencies Google shows instead of you.",
        "title": "Booking visibility audit"
      },
      {
        "text": "Profile, local pages, a landing page for every package, the WhatsApp inquiry funnel and trust-building videos, built with your approved wording and your real prices with a price-check date. We never claim Haram footage and never guarantee a visa.",
        "title": "We build the funnel"
      },
      {
        "text": "Enquiries arrive organised, with follow-up handled for you. Each month's report shows what came in and where it came from, so you can judge the funnel on your own booking diary filling up — especially as Ramadan approaches.",
        "title": "Families reach you, you take the bookings"
      }
    ],
    "proof": "The demand is the proof: more than 18 million Umrah pilgrims from abroad, about 214% growth since 2022, Ramadan accommodation searches up about 20.67% in Makkah and 25.16% in Madinah year on year — against a $499 to $799 monthly retainer that one family booking repays many times over. Ramadan 2027 begins around 8 February 2027 and agencies take those bookings three to six months ahead, so the agencies that are findable now take the bookings. We start with a free booking visibility audit, so you see exactly what a family finds today before deciding anything.",
    "related": [
      "halal-local-seo",
      "modest-member-funnel"
    ],
    "short": "Done-for-you booking funnel for small and mid-size Umrah travel agencies — local SEO, Google Business Profile, a landing page for every package and a WhatsApp inquiry funnel that turns searches into booked families.",
    "slug": "umrah-booking-funnel"
  },
{"audiences":["Muslim CPAs and tax preparers in the US, UK and Canada","Sharia-aware accounting firms, solo practitioners and small firms","Bookkeeping practices serving Muslim-owned small businesses","Firms offering zakat-aware year-end reviews and entity setup"],"deliverables":["Local SEO and Google Business Profile built around \"Muslim accountant near me\" and \"halal tax preparer near me\" searches","Tax-season landing pages, one per service: individual returns, small-business bookkeeping, S-corp and LLC setup, and zakat-aware year-end review","Inquiry and consultation-booking funnel, with fast follow-up on every enquiry — speed wins clients in tax season","Short deadline-explainer videos for general education only, never personal tax advice","A free tax-season visibility audit before you pay anything","Monthly reporting in plain numbers: enquiries, booked consultations and search visibility","All copy in your firm's own wording, respecting CPA advertising rules — no misleading claims, ever"],"extraImages":[{"after":"problem","alt":"Muslim small-business owner seen from behind at a laptop in a home office at dusk, searching for a local accountant, notebook and cup of tea on the desk","caption":"The search happens at home, in the evening, usually under deadline pressure. The firm that answers first wins the client.","src":"/images/services/halal-tax-bookkeeping-funnel-search.jpg"},{"after":"deliverables","alt":"Smartphone on a wooden desk showing a friendly messaging conversation about booking a tax consultation, with an appointment card, a pen and organised tax documents beside it","caption":"The booking is won in the reply. A fast, clear answer turns a search into a consultation on your calendar.","src":"/images/services/halal-tax-bookkeeping-funnel-consultation.jpg"}],"faqs":[{"a":"No — never. We are a marketing service, not an accounting firm. We never give tax advice, never prepare returns and never claim savings. We only bring qualified consultation bookings to licensed CPAs. Every claim on your pages is written in your own wording, and we respect CPA advertising rules throughout.","q":"Do you give tax advice or prepare tax returns?"},{"a":"The one-time funnel build is $1,000 to $2,000, plus a $499 to $799 monthly retainer. We start with a free tax-season visibility audit, so you see what business owners find today before deciding anything, and we confirm your exact figure before you commit.","q":"How much does the Halal Tax & Bookkeeping Funnel cost?"},{"a":"Firms sign their season clients between November and January, and the 2026 filing season opened on 26 January with a 15 April deadline. Starting now puts you in front of owners while they are choosing. Starting in February means competing after most of them have already booked.","q":"When should our firm start — is it too late for this tax season?"},{"a":"\"Muslim accountant near me\" and \"halal tax preparer near me\" are the core searches, plus questions about zakat and tax, S-corp versus LLC, and business zakah. We build your profile and pages around those searches and the real questions owners ask in the first consultation.","q":"What do Muslim business owners actually search for?"},{"a":"Yes — solo practitioners are a common starting point. The funnel is built around your real capacity: the local pages, the service pages and the booking flow all work whether you are one CPA or a whole firm. A solo CPA who answers fast beats a large firm that does not answer at all.","q":"I am a solo CPA. Can this still work for a one-person firm?"}],"image":"/images/services/halal-tax-bookkeeping-funnel-hero.jpg","imageAlt":"Bright modern accounting office desk with a laptop showing a spreadsheet, neatly stacked tax folders, a calculator, a small potted plant and a framed certificate on the wall","imageCaption":"The client is decided by the search, not by the office. The funnel makes sure your firm is the one the search finds first.","isNew":true,"name":"Halal Tax & Bookkeeping Funnel","priceLabel":"$1,000–$2,000 build + $499–$799/mo","priceNote":"The one-time funnel build is $1,000–$2,000 plus a $499–$799 monthly retainer. Start with the free tax-season visibility audit and decide with the facts in front of you.","problem":["Muslim business owners search online first — \"Muslim accountant near me\", \"halal tax preparer near me\" — and they need someone who understands both their tax return and their zakat. Most of them find generic firms, or nobody at all, because the Muslim CPA in their own city is invisible on Google when the search happens.","Most small Muslim accounting firms run on referrals and a thin directory listing. Generic CPA marketing exists, but it is written generically: it never mentions zakat, halal business structure, riba-free financing or business zakah, so it cannot earn the trust of a business owner choosing who handles their money and their religious obligations."],"process":[{"text":"We search the way Muslim business owners in your area search and report what they find — your profile, your pages, and the firms being found instead of you.","title":"Free tax-season visibility audit"},{"text":"Profile, one page per service, consultation booking and fast follow-up are built in your firm's own wording, around the questions owners actually ask.","title":"We build the funnel"},{"text":"Enquiries are answered fast and consultations get booked while the season window is open. Monthly care keeps your visibility growing and reports results in plain numbers.","title":"Consultations and monthly care"}],"proof":"In the 2026 filing season, tax professionals e-filed 73.9 million individual returns — about 53 percent of all e-filings, according to IRS statistics from April 2026 — yet most Muslim CPAs are invisible when a business owner searches. Accounting leads cost $40 to $100 through organic SEO against $150 to $400 on Google Ads (ProgeekTech 2026), and a monthly bookkeeping client typically pays around $500 a month and stays about four years, roughly $24,000 in lifetime value. We start with the free audit: we show you exactly what business owners in your area see when they search, and you judge the funnel on that evidence.","related":["halal-wealth-funnel","halal-local-seo"],"short":"Done-for-you client funnel for Muslim CPAs, tax preparers and Sharia-aware accounting firms — local search, tax-season pages and consultation bookings that fill your season before the deadline rush.","slug":"halal-tax-bookkeeping-funnel"},
{
  "slug": "modest-salon-booking-funnel",
  "name": "Modest Salon Booking Funnel",
  "short": "A done-for-you booking funnel for women-only and hijab-friendly salons — local SEO, privacy-first pages and a booking flow that answers while your stylists are busy.",
  "problem": [
    "A hijab-wearing client in your city is searching right now for a salon where she can take her hijab off in privacy. She types \"women only salon near me\" or \"hijab friendly salon near me\" into Google, and your salon is nowhere in the results — not because your work is not good enough, but because nothing on the internet says, clearly and credibly, that your salon is private. So she books the salon she can find, even if it is further away and half as good as yours.",
    "And when she does find you, the next failure is quieter. She calls while your stylist is mid-cut, scissors in hand, and nobody answers. She does not leave a voicemail. She calls the next salon on the list. A missed call in this business is not a missed call — it is a lost client, and a regular client in this niche is worth roughly $600 to $1,500 a year."
  ],
  "audiences": [
    "Women-only hair and beauty salons in the US, UK and Canada",
    "Hijab-friendly salons with private rooms or curtained stations",
    "Salon owners whose bookings still come only from Instagram and word of mouth",
    "Salons preparing for Eid and wedding-season demand"
  ],
  "deliverables": [
    "Local SEO and Google Business Profile setup for \"hijab friendly salon near me\" and \"women only salon near me\" searches in your city",
    "Privacy-first landing pages that state your women-only policy plainly: female-only staff, private room or curtained stations, no male entry during appointments, wudu-friendly and halal products",
    "An online and WhatsApp booking funnel that takes the booking while your stylists are busy cutting hair — no missed call, no lost client",
    "Eid and wedding-season campaign pages timed for the December holiday season and Eid al-Fitr 2027 pre-bookings",
    "Facility-only short videos — salon tour and stylist introductions — with clients never filmed or photographed",
    "A free booking visibility audit first, so you can see exactly where your salon is invisible on Google before you spend anything",
    "Monthly reporting on searches, profile views and bookings, in plain language"
  ],
  "proof": "Women-only hijab salons are thriving in New York, Chicago, Detroit and Los Angeles, according to Rakwa (31 October 2025), and the global modest clothing market is forecast to grow from about $101.9 billion in 2026 to about $162.3 billion by 2035 — the same wallet that pays for modest beauty. The funnel model itself is proven on salons: one Manchester salon's local SEO and service-page redesign lifted appointment bookings 80% year on year (Ascensor case study). A regular client visits every 4 to 8 weeks at $50 to $150 a visit, worth roughly $600 to $1,500 a year — so two or three new regular clients cover a full year of our retainer.",
  "priceLabel": "$1,000–$2,000 build + $399–$699/mo",
  "priceNote": "One-time funnel build $1,000–$2,000 plus a $399–$699 monthly retainer. Start with the free booking visibility audit — no obligation, and you see the gaps before you decide anything.",
  "process": [
    {
      "title": "Free booking visibility audit",
      "text": "We check how your salon appears — or does not appear — when clients search for a women-only or hijab-friendly salon in your city, and we show you the gaps in plain language."
    },
    {
      "title": "We build your funnel",
      "text": "We build your privacy-first pages, set up your Google Business Profile and booking flow, and film your facility-only tour — your salon's services and your own prices, nothing invented."
    },
    {
      "title": "Bookings arrive, we keep it working",
      "text": "Your monthly retainer keeps the funnel live: seasonal campaign pages for Eid and weddings, fresh facility content, and monthly reporting on what the funnel is bringing in."
    }
  ],
  "faqs": [
    {
      "q": "Do you run the salon or provide salon services?",
      "a": "No. We provide no salon service at all. We only bring qualified appointment bookings to licensed salons. Your stylists do the hair and beauty work; our job is making sure clients can find you, trust your privacy, and book without a missed call."
    },
    {
      "q": "Will you photograph or film my clients?",
      "a": "Never. Clients are never photographed or filmed — not for testimonials, not for before-and-after posts, not for any marketing. Our videos show only your facility and your own staff: the salon tour, the private stations, and your stylists introducing themselves."
    },
    {
      "q": "What makes this different from a generic salon marketing agency?",
      "a": "Generic agencies sell the standard salon playbook — client photos, on-camera testimonials, mixed-gender imagery — and that playbook backfires here, because privacy is the product. We build everything around women-only hours, private rooms, no male entry, and halal and wudu-friendly products."
    },
    {
      "q": "How long before bookings start coming in?",
      "a": "The booking flow and Google Business Profile work can start bringing enquiries within the first weeks, while local SEO builds over the following months. We do not promise a number of bookings or a date — we report real searches, profile views and bookings every month."
    },
    {
      "q": "What does the free booking visibility audit cover?",
      "a": "We search the way your clients search — \"hijab friendly salon near me\" and \"women only salon near me\" in your city — and show you where your salon appears, what your competitors show, and which privacy questions your pages fail to answer. You keep the findings either way."
    }
  ],
  "related": [
    "modest-member-funnel",
    "halal-local-seo"
  ],
  "isNew": true,
  "image": "/images/services/modest-salon-booking-funnel-hero.jpg",
  "imageAlt": "Elegant women-only hair salon interior with styling chairs and large mirrors, soft curtained private stations, warm pendant lighting, green plants and a reception counter with fresh flowers",
  "imageCaption": "Privacy is the product here, not an afterthought — the room itself has to say it before a single word is read.",
  "extraImages": [
    {
      "after": "problem",
      "src": "/images/services/modest-salon-booking-funnel-search.jpg",
      "alt": "A woman's hands in modest dress holding a smartphone showing a map search for salons, sitting in a bright living room with a cup of tea on a side table, face not shown",
      "caption": "She searches, she compares, she books the salon she can find. If that salon is not yours, the search was your only chance — and it is already gone."
    },
    {
      "after": "deliverables",
      "src": "/images/services/modest-salon-booking-funnel-booking.jpg",
      "alt": "Salon reception desk with an open appointment book, a tablet showing a booking calendar, a small vase of white flowers and neatly folded towels",
      "caption": "The booking is won while the stylist is busy cutting hair — that is the whole point of the funnel."
    }
  ]
}  ,
  {
    "audiences": [
      "Muslim-friendly senior living communities and assisted-living homes in the US, UK, Canada and Australia",
      "Small residential care homes with 6 to 40 residents, and new communities opening soon",
      "Faith-aware care-home operators whose families search in English, Urdu or Arabic",
      "Community projects and family-run homes whose owners are carers first and marketers second"
    ],
    "deliverables": [
      "Google Business Profile optimisation: correct categories, services, hours and photos, so \"Muslim assisted living near me\" and \"halal senior living near me\" find you first",
      "Local SEO pages for your city and your community — halal meals, prayer space, same-gender care, Ramadan observance, Urdu and Arabic-speaking staff — in the words Muslim families actually search",
      "Faith-aware landing pages: halal kitchen, prayer-time routine, family-visit-friendly timings and a clear statement of what your community offers, written in your own approved words",
      "A tour-booking and interest-list funnel, so a family that messages in the evening reaches a real person fast, and no enquiry is ever missed silently",
      "Dignified short videos — facility tour, founder or director introduction, halal-kitchen and prayer-room walkthrough — residents filmed only with written consent, otherwise facility and staff only",
      "A free family visibility audit first: what a Muslim family finds when it searches for senior living in your city today",
      "A short monthly report: enquiries, tours booked, interest-list signups, and where they came from"
    ],
    "extraImages": [
      {
        "after": "problem",
        "alt": "Muslim woman in her forties wearing a hijab sitting on a sofa at home in the evening, holding a laptop and searching for a Muslim senior living community for her elderly father",
        "caption": "One search, one family decision, usually made late at night. The community that appears with a complete profile, a plain faith-aware promise and a working tour booking is the one the family trusts in that moment.",
        "src": "/images/services/faith-aware-senior-living-search.jpg"
      },
      {
        "after": "deliverables",
        "alt": "Friendly community director in modest professional dress showing a bright accessible ground-floor bedroom to a Muslim family, an elderly mother in a hijab and her adult daughter",
        "caption": "The tour is where trust is won or lost. Everything before this moment — search, pages, replies — exists to get the right families into this room.",
        "src": "/images/services/faith-aware-senior-living-tour.jpg"
      }
    ],
    "faqs": [
      {
        "a": "No — never. We do not provide care, medical advice, placement advice or any health service. We build the funnel that brings you qualified family enquiries and tour bookings. The care itself, the licensing and the home stay entirely with you as the licensed facility.",
        "q": "Do you provide care or medical advice?"
      },
      {
        "a": "Only with written consent, and only ever a resident who has agreed. Otherwise our videos show the facility, the staff, the prayer room and the kitchen only — never a resident in the background, never a real family story without permission. Dignity is the reason families choose your community, so it is the one rule we never break.",
        "q": "Do you film or photograph residents?"
      },
      {
        "a": "No, and you should distrust any agency that does. A resident's decision depends on your rooms, your prices, your licence, your reviews and your local market — things no agency controls. What we promise is the work that earns enquiries: pages families trust, a profile they can find, and replies that arrive fast.",
        "q": "Do you guarantee a new resident?"
      },
      {
        "a": "Yes — a small home is a common starting point. The funnel is built around your real capacity: the local pages, the tour booking and the follow-up all work whether you run a six-resident home or a forty-resident community. A small home that answers fast beats a large chain that does not answer at all.",
        "q": "I run a small six-resident home. Can this still work?"
      },
      {
        "a": "We serve Muslim-friendly senior living communities across the US, UK, Canada and Australia, with a focus on diaspora cities — Houston, Dearborn, Chicago, New York and New Jersey, Northern Virginia and Washington DC, London and Birmingham, Toronto, Sydney and Melbourne. Message us on WhatsApp with your city and we will check your local competition as part of the free audit.",
        "q": "Which cities do you cover?"
      }
    ],
    "image": "/images/services/faith-aware-senior-living-hero.jpg",
    "imageAlt": "Bright modern Muslim-friendly senior living community interior with a warm lounge, a small prayer room corner with prayer mats and a bookshelf, and a clean halal kitchen in the background",
    "imageCaption": "The first tour is decided in a search, not in the community: a family that finds a place that understands halal meals, prayer and modesty is a family that books a visit.",
    "isNew": true,
    "name": "Faith-Aware Senior Living Funnel",
    "priceLabel": "$1,000–$2,000 build + $499–$799/mo",
    "priceNote": "The one-time funnel build is $1,000–$2,000, plus a $499–$799 monthly family-inquiry retainer. Start with the free family visibility audit, see where you stand, and decide with the facts in front of you.",
    "problem": [
      "A daughter in Houston has finally accepted what her family has been avoiding for a year: her father, eighty-one, living alone since her mother passed, needs a place where someone is nearby, the food is halal, and he can pray on time without explaining himself. She searches \"Muslim assisted living near me\" at midnight and finds big chains, a directory listing with no photos, and a community whose website says nothing about halal meals, prayer space or same-gender care. She sends a message. Nobody answers that night. She gives up and asks at the masjid instead. The small faith-aware home four streets away that could have helped her family never knew they existed — because the family could not find it.",
      "The arithmetic makes the invisibility expensive. The US senior living market is about $76.39 billion in 2026 and forecast to reach about $101.86 billion by 2031, and nearly all 69 million baby boomers will be over 70 by 2033. Muslim families are ageing into the same wave: the UK has more than 2.5 million Muslims who are growing and ageing, and new Muslim facilities are opening right now — Alma's Senior Haven in Northern Virginia, a six-resident faith-aware home opening in spring 2027 with monthly rates of $7,500 to $10,500, and RayanCare building the UK's first Muslim-focused residential care home in West London. One new resident is worth $7,500 to $10,500 a month to a facility — a single resident covers a whole year of a marketing retainer many times over. Yet the small Muslim facilities themselves are almost invisible on Google, and generic senior-living agencies chase the big chains while their copy never mentions halal meals, prayer space, modesty or same-gender care. So the gap stays open, in every city where Muslim families are searching for a place for their parents."
    ],
    "process": [
      {
        "text": "We search the way a Muslim family searches — \"Muslim assisted living near me\", \"halal senior living near me\" plus your city — and report what they find: your profile, your reviews, and the communities Google shows instead of you.",
        "title": "Family visibility audit"
      },
      {
        "text": "Profile, local pages, the faith-aware landing pages, the tour-booking and interest-list funnel and dignified facility videos, built with your approved wording. We never film a resident without written consent and never make a care or medical claim.",
        "title": "We build the funnel"
      },
      {
        "text": "Enquiries arrive organised, with follow-up handled for you. Each month's report shows what came in and where it came from, so you can judge the funnel on your own tours filling up.",
        "title": "Families reach you, you take the tours"
      }
    ],
    "proof": "The arithmetic is the proof: a US senior living market of about $76.39 billion in 2026 growing toward about $101.86 billion by 2031, new Muslim facilities opening now with monthly rates of $7,500 to $10,500 per resident, and Sharia-compliant investor Arcapita buying a US senior living portfolio for $110 million — against a $499 to $799 monthly retainer. One new resident covers a whole year of the funnel many times over, and every year brings more Muslim families searching. We start with a free family visibility audit, so you see exactly what a family finds today before deciding anything.",
    "related": [
      "faith-aware-home-care",
      "halal-local-seo"
    ],
    "short": "Done-for-you family inquiry funnel for Muslim-friendly senior living communities and assisted-living homes — local SEO, Google Business Profile, faith-aware landing pages and a tour-booking funnel that turns searches into booked family tours.",
    "slug": "faith-aware-senior-living"
  },
  {
    "audiences": [
      "Boutique Muslim matchmakers and human matchmaking services in the US, UK and Canada",
      "Solo matchmakers and small teams whose clients come from Instagram and word of mouth",
      "Masjid-affiliated matrimonial services working with a vetted matchmaker",
      "Matchmakers who are connectors first and marketers second"
    ],
    "deliverables": [
      "Google Business Profile optimisation: correct categories, services, hours and photos, so \"Muslim matchmaker near me\" and \"Muslim marriage matchmaking service\" find you first",
      "Local SEO pages for your city and your service — vetted introductions, wali and chaperone involvement, confidential consultations — in the words singles and parents actually search",
      "Privacy-first landing pages: no public photos, no swiping, a clear vetting process and a clear statement of how confidentiality works, written in your own approved words",
      "A free consultation-booking funnel, so a single or a parent who messages in the evening reaches a real person fast, and no enquiry is ever missed silently",
      "Dignified short videos — founder introduction, process explainers, what a consultation looks like — never showing a client, a photo or a story, because privacy is the selling point",
      "A free inquiry visibility audit first: what a family finds when it searches for a Muslim matchmaker in your city today",
      "A short monthly report: enquiries, consultations booked, and where they came from"
    ],
    "extraImages": [
      {
        "after": "problem",
        "alt": "Muslim mother wearing a hijab and her young adult daughter sitting together on a sofa at home in the evening, looking at a laptop and searching for a trusted Muslim matchmaker",
        "caption": "One search, one family decision, usually made quietly. The matchmaker who appears with a complete profile, a plain privacy promise and a working consultation booking is the one the family trusts in that moment.",
        "src": "/images/services/dignified-matchmaker-funnel-search.jpg"
      },
      {
        "after": "deliverables",
        "alt": "Professional Muslim matchmaker woman wearing a hijab in a warm consultation conversation with a young Muslim woman client in a bright private office, notebook and laptop on the desk",
        "caption": "The consultation is where trust is won or lost. Everything before this moment — search, pages, replies — exists to get the right families into this conversation.",
        "src": "/images/services/dignified-matchmaker-funnel-consultation.jpg"
      }
    ],
    "faqs": [
      {
        "a": "No — never. We do not do matchmaking, vetting or introductions. We build the funnel that brings you qualified consultation enquiries. The matchmaking itself, the vetting and every introduction stay entirely with you.",
        "q": "Do you do the matchmaking?"
      },
      {
        "a": "No, and you should distrust any agency that does. A match depends on your process, your network, your reputation and the families themselves — things no agency controls. What we promise is the work that earns enquiries: pages families trust, a profile they can find, and replies that arrive fast.",
        "q": "Do you guarantee a match or a marriage?"
      },
      {
        "a": "Never. No client is ever photographed, filmed or named for marketing — not in a testimonial, not in a success story, not in the background of a shot. Our videos show you, your process and your consultation only. Privacy is the reason families choose you, so it is the one rule we never break.",
        "q": "Do you show client photos or stories?"
      },
      {
        "a": "Yes — a solo matchmaker is a common starting point. The funnel is built around your real capacity: the local pages, the consultation booking and the follow-up all work whether you take five clients a month or fifty. A solo matchmaker who answers fast beats a large service that does not answer at all.",
        "q": "I am a solo matchmaker. Can this still work?"
      },
      {
        "a": "We serve boutique Muslim matchmakers across the US, UK and Canada, with a focus on diaspora cities — London and Birmingham, New York and New Jersey, Houston, Chicago, Dearborn, Dallas and Toronto. Message us on WhatsApp with your city and we will check your local competition as part of the free audit.",
        "q": "Which cities do you cover?"
      }
    ],
    "image": "/images/services/dignified-matchmaker-funnel-hero.jpg",
    "imageAlt": "Elegant private consultation room for a Muslim matchmaking service with two comfortable armchairs, a small table with tea cups, a bookshelf and soft warm light through sheer curtains",
    "imageCaption": "The first consultation is decided in a search, not in the office: a family that finds a matchmaker who understands privacy, vetting and wali involvement is a family that books a call.",
    "isNew": true,
    "name": "Dignified Matchmaker Funnel",
    "priceLabel": "$1,000–$2,000 build + $399–$699/mo",
    "priceNote": "The one-time funnel build is $1,000–$2,000, plus a $399–$699 monthly inquiry-generation retainer. Start with the free inquiry visibility audit, see where you stand, and decide with the facts in front of you.",
    "problem": [
      "A mother in London has been quietly looking for a matchmaker for her daughter for six months. She does not want an app, a public profile or a photo gallery — she wants a real person who vets properly, involves the wali, and keeps everything confidential. She searches \"Muslim matchmaker near me\" and finds a big marriage app, a directory listing with no details, and an Instagram page last updated four months ago. She sends a message. Nobody answers that evening. She gives up and asks a friend instead. The boutique matchmaker two streets away who could have helped her family never knew they existed — because the family could not find her.",
      "The arithmetic makes the invisibility expensive. Muzz, the world's largest Muslim marriage app, reports more than 21 million users and over 800,000 marriages, and launched in India in April 2026 — and that very success has warmed the audience for human matchmaking: after Hulu's \"Muslim Matchmaker\" in 2025, boutique services went mainstream, with Love Inshallah charging $29 to $349 a month across more than 20 countries, Yasara at £147 for a 90-day cycle, and Muslim Souls selling £500 six-month and £1,000 twelve-month packages. One or two new clients cover a whole year of a marketing retainer. Yet the boutique matchmakers themselves are almost invisible on Google: their marketing runs on Instagram and word of mouth, their websites are thin, and no proper funnel exists for \"Muslim matchmaker near me\". Generic dating agencies cannot touch this niche — their playbook of public photos, swiping and public testimonials would actively harm a service whose whole promise is privacy. So the gap stays open, in every city where singles and parents are searching for a matchmaker they can trust."
    ],
    "process": [
      {
        "text": "We search the way a single or a parent searches — \"Muslim matchmaker near me\", \"Muslim marriage matchmaking service\" plus your city — and report what they find: your profile, your reviews, and the services Google shows instead of you.",
        "title": "Inquiry visibility audit"
      },
      {
        "text": "Profile, local pages, the privacy-first landing pages, the consultation-booking funnel and dignified founder videos, built with your approved wording. We never show a client, a photo or a story, and never make a match or marriage claim.",
        "title": "We build the funnel"
      },
      {
        "text": "Enquiries arrive organised, with follow-up handled for you. Each month's report shows what came in and where it came from, so you can judge the funnel on your own consultations filling up.",
        "title": "Families reach you, you take the consultations"
      }
    ],
    "proof": "The market is the proof: more than 21 million users on the largest Muslim marriage app and over 800,000 marriages claimed, boutique matchmakers charging £500 to £1,000 per package or $29 to $349 a month, and a mainstream shift toward vetted human introductions after \"Muslim Matchmaker\" — against a $399 to $699 monthly retainer. One or two new clients cover a whole year of the funnel, and every year brings new singles and new parents searching. We start with a free inquiry visibility audit, so you see exactly what a family finds today before deciding anything.",
    "related": [
      "halal-wedding-booking",
      "halal-local-seo"
    ],
    "short": "Done-for-you inquiry funnel for boutique Muslim matchmakers and human matchmaking services — local SEO, Google Business Profile, privacy-first landing pages and a confidential consultation-booking funnel that turns searches into booked first calls.",
    "slug": "dignified-matchmaker-funnel"
  }  ,
  {
    "audiences": [
      "Small halal meal-prep and meal-kit brands in the US, UK, Canada and Australia selling weekly ready meals, pre-portioned recipe kits or zabiha meat boxes",
      "Founder-run halal kitchens selling on Shopify, Instagram or TikTok",
      "Halal meal-prep brands preparing suhoor and iftar boxes and Ramadan meal plans",
      "Meal-kit brands whose customers find them on TikTok and Instagram but never reach a subscription page"
    ],
    "deliverables": [
      "Local SEO and Google Business Profile optimisation, so \"halal meal prep near me\" and \"halal meal kit delivery\" find your kitchen first where you operate",
      "Trial-box landing pages: first-box discount, first-week menu and a clear subscription signup in the brand's own words",
      "A WhatsApp order and subscription funnel, so a customer who messages in the evening reaches a real person fast and no order is ever missed silently",
      "Email and WhatsApp retention flow: weekly menu reminders, skip and pause help, and a referral offer that turns subscribers into referrers",
      "12 food Shorts and Reels a month — dish close-ups, packing, founder and chef story — because food is a visual product and video is its biggest selling tool",
      "A free subscription visibility audit first: what a customer finds when they search for halal meal prep in your city today",
      "A short monthly report: trial boxes, new subscribers, and where they came from"
    ],
    "extraImages": [
      {
        "after": "problem",
        "alt": "Muslim family at home in the evening, mother in a hijab and father sitting on a sofa with a laptop, searching for halal meal prep delivery, a weekly meal box on the coffee table",
        "caption": "The order is decided at home, in the evening, usually after a long day. The brand that appears with a clear menu, a trial box and a working subscription signup is the one the family tries first.",
        "src": "/images/services/halal-meal-prep-funnel-search.jpg"
      },
      {
        "after": "deliverables",
        "alt": "Close-up of hands in food-safe gloves packing fresh halal meals into labelled weekly meal boxes, steam rising, fresh herbs and colourful vegetables, bright clean kitchen",
        "caption": "Packing day is the product: the Shorts and Reels we film here — steam, colour, a real kitchen — are what turn a scroll into a trial box.",
        "src": "/images/services/halal-meal-prep-funnel-packing.jpg"
      }
    ],
    "faqs": [
      {
        "a": "No — never. We are not a meal-prep brand, a kitchen or a food business. We build the funnel that brings you trial-box orders and subscribers. The cooking, the sourcing, the zabiha certification and every meal stay entirely with you and your kitchen.",
        "q": "Do you cook or deliver the meals?"
      },
      {
        "a": "No, and you should distrust any agency that does. Subscribers depend on your food, your prices, your delivery area and your reviews — things no agency controls. What we promise is the work that earns orders: pages customers trust, a profile they can find, and replies that arrive fast.",
        "q": "Do you guarantee subscribers or revenue?"
      },
      {
        "a": "Only with your approval, and only ever your kitchen, your team and your food. We never film a customer, and we never claim a certification or a sourcing detail in your name — every halal claim on the page is your own wording, checked by you before it goes live.",
        "q": "Do you film my kitchen or my customers?"
      },
      {
        "a": "Yes — a small founder-run kitchen is a common starting point. The funnel is built around your real capacity: the local pages, the trial-box offer and the follow-up all work whether you cook twenty boxes a week or two hundred. A small kitchen that answers fast beats a large brand that does not answer at all.",
        "q": "I run a small kitchen. Can this still work?"
      },
      {
        "a": "We serve halal meal-prep and meal-kit brands across the US, UK, Canada and Australia, with a focus on diaspora cities — New York and New Jersey, Houston, Chicago, Dearborn, Dallas, London and Birmingham, Toronto, Sydney and Melbourne. Message us on WhatsApp with your city and we will check your local competition as part of the free audit.",
        "q": "Which cities do you cover?"
      }
    ],
    "image": "/images/services/halal-meal-prep-funnel-hero.jpg",
    "imageAlt": "Bright modern halal meal-prep kitchen, a chef in a white apron packing fresh colourful weekly meal boxes on a steel counter, steaming rice dishes, grilled chicken and fresh vegetables in containers",
    "imageCaption": "The first box is decided in a search, not in the kitchen: a customer who finds a brand that explains its menu, its halal sourcing and its trial offer plainly is a customer who orders.",
    "isNew": true,
    "name": "Halal Meal-Prep Subscription Funnel",
    "priceLabel": "$1,000–$2,000 build + $499–$799/mo",
    "priceNote": "The one-time funnel build is $1,000–$2,000, plus a $499–$799 monthly subscription-growth retainer. Start with the free subscription visibility audit, see where you stand, and decide with the facts in front of you.",
    "problem": [
      "A mother in Houston works full time, the children are home by four, and dinner is the same tired question every evening. She wants food her family can trust — zabiha meat, a halal kitchen, no guesswork — and she wants it ready. She searches \"halal meal prep near me\" on her phone and finds a big generic meal-kit brand, an Instagram page with no menu and no prices, and a small halal kitchen whose website says nothing about a trial box, a weekly plan or delivery. She sends a message. Nobody answers that evening. She orders from the generic brand instead and cooks the meat herself. The small halal kitchen four streets away that could have fed her family every week never knew she existed — because she could not find it, or could not order from it.",
      "The arithmetic makes the invisibility expensive. The halal meal kits market is forecast to grow from about $2.4 billion to about $6.0 billion by 2033, at 10.30% a year, and new halal meal-kit startups are appearing right now in the US, the UK and Australia — HalalMealKits in New Jersey with IFANCA-certified ingredients, Simply Halal, Boxed Halal, Halal Fresh and HalalBox. A food and beverage subscription is typically worth about $300 to $800 in lifetime value, and a meal kit for two costs about $25 to $35 — so five to ten new subscribers cover a whole year of a marketing retainer. And the audience is wider than most brands think: about 30% of halal meal-kit customers are not Muslim, choosing halal for ethical and healthy eating. Yet the small halal brands themselves are almost invisible on Google, their marketing is a founder's own Instagram, and no proper subscription funnel exists for \"halal meal prep near me\". Generic food-marketing agencies chase the big players, and their copy never mentions zabiha sourcing or certification. So the gap stays open, in every city where families are searching for a halal box they can trust."
    ],
    "process": [
      {
        "text": "We search the way a customer searches — \"halal meal prep near me\", \"halal meal kit delivery\" plus your city — and report what they find: your profile, your reviews, and the brands Google shows instead of you.",
        "title": "Subscription visibility audit"
      },
      {
        "text": "Profile, local pages, the trial-box landing pages, the WhatsApp subscription funnel, the retention flow and the monthly food Shorts, built with your approved wording and your real menu and prices. We never claim a certification in your name and never make a health or diet claim.",
        "title": "We build the funnel"
      },
      {
        "text": "Trial orders and subscriptions arrive organised, with follow-up handled for you. Each month's report shows what came in and where it came from, so you can judge the funnel on your own subscriber list growing.",
        "title": "Customers reach you, you cook and deliver"
      }
    ],
    "proof": "The market is the proof: a halal meal kits market forecast to grow from about $2.4 billion to about $6.0 billion by 2033 at 10.30% a year, new halal meal-kit startups appearing now across the US, UK and Australia, and a food subscription typically worth about $300 to $800 in lifetime value — against a $499 to $799 monthly retainer. Five to ten new subscribers cover a whole year of the funnel, and Ramadan 2027 starts around 8 February, so the brands that set up their funnel and content now are the ones that catch the suhoor and iftar wave. We start with a free subscription visibility audit, so you see exactly what a customer finds today before deciding anything.",
    "related": [
      "halal-local-seo",
      "gbp-fix-review-system"
    ],
    "short": "Done-for-you subscription funnel for small halal meal-prep and meal-kit brands — local SEO, Google Business Profile, trial-box landing pages, a WhatsApp order funnel, retention flow and 12 food Shorts a month that turn searches into weekly subscribers.",
    "slug": "halal-meal-prep-funnel"
  },
  {
    "audiences": [
      "Small Muslim-owned halal supplements and vitamins brands in the US, UK, Canada and Australia selling collagen, multivitamins, omega-3, vitamin D, protein powder or gummies",
      "Founder-run supplement brands selling on Shopify, Amazon or TikTok Shop",
      "Supplement brands whose customers search \"halal collagen\" or \"halal vitamins\" but never reach a subscription page",
      "Brands preparing January health-resolution and Ramadan energy and immunity campaigns"
    ],
    "deliverables": [
      "Local SEO and Google Business Profile optimisation, so \"halal collagen\", \"halal vitamins\" and \"halal protein powder\" find your brand first where you operate",
      "Product landing pages with a clear certification and sourcing story — zabiha bovine versus marine collagen, pork-gelatin-free capsules, alcohol-free — in your own approved wording",
      "A \"Subscribe & Save\" trial funnel: first-order discount, monthly refill signup, and a clear pause and skip promise",
      "Email and WhatsApp retention flow: refill reminders, subscription pause and skip help, and review requests that build trust",
      "12 product Shorts and Reels a month — ingredient explainers, founder story, \"what is in this bottle and why\" — face and product only, modest presentation",
      "A free supplement visibility audit first: what a customer finds when they search for halal supplements in your market today",
      "A short monthly report: trial orders, new subscribers, and where they came from"
    ],
    "extraImages": [
      {
        "after": "problem",
        "alt": "Muslim woman wearing a hijab at home in a bright kitchen, reading a supplement bottle label carefully at the counter in morning light, other supplement bottles nearby",
        "caption": "The label is read before the order is placed. The brand that explains its certification and its ingredients plainly — in its own words — is the one the customer trusts with something she will swallow.",
        "src": "/images/services/halal-supplements-funnel-search.jpg"
      },
      {
        "after": "deliverables",
        "alt": "Hands opening a neat subscription delivery box of halal vitamins and supplements, bottles arranged in rows, tissue paper, bright clean background",
        "caption": "The refill box is the product arriving every month. The funnel exists to make that box arrive on time, every time — and to make the next one easy to keep.",
        "src": "/images/services/halal-supplements-funnel-unboxing.jpg"
      }
    ],
    "faqs": [
      {
        "a": "No — never. We are not a supplement brand, a manufacturer or a health service. We build the funnel that brings you trial orders and subscribers. The products, the formulation, the certification and every claim about them stay entirely with you and your brand.",
        "q": "Do you make or sell the supplements?"
      },
      {
        "a": "No, and you should distrust any agency that does. Subscribers depend on your products, your prices, your reviews and your market — things no agency controls. What we promise is the work that earns orders: pages customers trust, a profile they can find, and replies that arrive fast.",
        "q": "Do you guarantee subscribers or sales?"
      },
      {
        "a": "Never. We make no health, treatment or outcome claim, and no disease-treatment claim of any kind. Every claim on the page is your own wording about your certification and ingredients, checked by you before it goes live, and kept inside the supplement advertising rules.",
        "q": "Do you make health claims for my products?"
      },
      {
        "a": "Yes — a small founder-run brand is a common starting point. The funnel is built around your real capacity: the local pages, the trial offer and the follow-up all work whether you sell twenty bottles a month or two thousand. A small brand that answers fast beats a large brand that does not answer at all.",
        "q": "I run a small supplement brand. Can this still work?"
      },
      {
        "a": "We serve halal supplement brands across the US, UK, Canada and Australia, with a focus on diaspora cities — New York and New Jersey, Houston, Chicago, Dearborn, Dallas, London and Birmingham, Toronto, Sydney and Melbourne. Message us on WhatsApp with your city and we will check your local competition as part of the free audit.",
        "q": "Which cities do you cover?"
      }
    ],
    "image": "/images/services/halal-supplements-funnel-hero.jpg",
    "imageAlt": "Clean bright product photograph of halal supplement bottles, collagen, multivitamins and omega-3, arranged on a white desk with green leaves and a glass of water, a small halal certification badge on the labels",
    "imageCaption": "The first bottle is decided in a search, not on the shelf: a customer who finds a brand that explains its certification and its ingredients plainly is a customer who subscribes.",
    "isNew": true,
    "name": "Halal Supplements Subscription Funnel",
    "priceLabel": "$1,000–$2,000 build + $499–$799/mo",
    "priceNote": "The one-time funnel build is $1,000–$2,000, plus a $499–$799 monthly subscription-growth retainer. Start with the free supplement visibility audit, see where you stand, and decide with the facts in front of you.",
    "problem": [
      "A mother in Dearborn has been looking for a collagen powder she can trust for three months. She wants to know one thing before anything else: is it really halal — zabiha bovine or marine, pork-gelatin-free, alcohol-free — and who certified it. She searches \"halal collagen\" on her phone and finds a big generic brand, an Amazon listing with no certification story, and a small Muslim-owned brand whose website says nothing about its sourcing, its certification or a subscription. She sends a message. Nobody answers that evening. She buys the generic bottle instead and hopes for the best. The small halal brand that could have kept her as a monthly subscriber for years never knew she existed — because she could not find it, or could not trust what she found.",
      "The arithmetic makes the invisibility expensive. The halal nutritional supplements market is forecast to grow from about $6.25 billion in 2025 to about $11.03 billion by 2032, at 8.45% a year, and a second report puts it at about $6.92 billion in 2026 rising to about $18.36 billion by 2035. Collagen is one of the best-selling supplements of 2026: one collagen brand sold 843,777 units on TikTok Shop US, and one supplement brand made about $6.64 million in thirty days on TikTok Shop US — 243,000 units, number one in the Health category. A supplement bottle typically costs about $25 to $35, and a subscriber refills every month, so one subscriber is worth about $300 to $400 a year — fifteen to twenty-five new subscribers cover a whole year of a marketing retainer. And the rules are moving our way: in Indonesia, mandatory halal certification for herbal medicines and health supplements took full effect on 17 October 2026, so certification is turning from a selling point into a compliance requirement. Yet the small halal brands themselves are almost invisible on Google, their marketing is the founder's own Instagram, and no proper subscription funnel exists for \"halal collagen\" or \"halal vitamins\". Generic supplement agencies chase the big direct-to-consumer brands, and their copy cannot credibly explain why one capsule is halal and another is not. So the gap stays open, in every city where customers are searching for a supplement they can trust."
    ],
    "process": [
      {
        "text": "We search the way a customer searches — \"halal collagen\", \"halal vitamins\", \"halal protein powder\" plus your market — and report what they find: your profile, your reviews, and the brands Google and TikTok Shop show instead of you.",
        "title": "Supplement visibility audit"
      },
      {
        "text": "Profile, local pages, the product landing pages with your certification and sourcing story, the Subscribe & Save trial funnel, the retention flow and the monthly product Shorts, built with your approved wording. We never make a health, treatment or outcome claim, and never write a certification claim you have not approved.",
        "title": "We build the funnel"
      },
      {
        "text": "Trial orders and subscriptions arrive organised, with follow-up handled for you. Each month's report shows what came in and where it came from, so you can judge the funnel on your own subscriber list growing.",
        "title": "Customers reach you, you ship the refills"
      }
    ],
    "proof": "The market is the proof: a halal nutritional supplements market forecast to grow from about $6.25 billion in 2025 to about $11.03 billion by 2032, collagen among the best-selling supplements of 2026 with one brand selling 843,777 units on TikTok Shop US, and a subscriber worth about $300 to $400 a year on a $25 to $35 bottle — against a $499 to $799 monthly retainer. Fifteen to twenty-five new subscribers cover a whole year of the funnel, and the timing is unforgiving: January health resolutions are the biggest supplement sales wave of the year, and Ramadan 2027 starts around 8 February, so the brands that set up their funnel and content now are the ones that catch both waves. We start with a free supplement visibility audit, so you see exactly what a customer finds today before deciding anything.",
    "related": [
      "halal-local-seo",
      "gbp-fix-review-system"
    ],
    "short": "Done-for-you subscription funnel for small halal supplement and vitamin brands — local SEO, Google Business Profile, certification-story product pages, a Subscribe & Save trial funnel, retention flow and 12 product Shorts a month that turn searches into monthly refills.",
    "slug": "halal-supplements-funnel"
  }  ,
  {
    "audiences": [
      "Small and mid-size online Quran academies in the US, UK, Canada and Australia teaching live one-to-one classes — Noorani Qaida, Tajweed, Hifz and Ijazah",
      "Solo tutors and small teacher teams of five to twenty teachers who cannot afford a $3,000-a-month agency",
      "Academies whose parents search \"online Quran classes\" or \"online Quran teacher for kids\" but never reach a trial-booking page",
      "Academies preparing for the Ramadan 2027 enrollment wave, when Quran-learning searches peak every year"
    ],
    "deliverables": [
      "Local and international SEO and Google Business Profile optimisation, so \"online Quran classes\", \"online Quran teacher for kids\" and \"learn Quran online\" find your academy first",
      "A trial-class booking funnel with timezone-aware booking pages — a parent books in their own time zone, in one tap, with no back-and-forth about times",
      "A WhatsApp parent-inquiry funnel: every enquiry answered fast, trial booked while the parent is still deciding, because the academy that replies first wins the student",
      "Trust-building short videos — teacher introductions, trial-class process explainers and parent FAQs — with no recitation in marketing videos, ever",
      "One landing page per programme — Noorani Qaida, Tajweed, Hifz and Ijazah — in your academy's own wording, with your teachers' credentials as you state them",
      "A free trial-booking visibility audit first: what a parent finds when they search for online Quran classes in your market today",
      "A short monthly report: trial bookings, enrollments, and where they came from"
    ],
    "extraImages": [
      {
        "after": "problem",
        "alt": "Muslim parent at home in the evening searching for online Quran classes on a smartphone, a laptop open beside them and a Quran resting on a wooden stand in soft light",
        "caption": "The search happens at home, in the evening, usually while comparing three or four academies at once. The academy that answers first wins the trial.",
        "src": "/images/services/quran-academy-enrollment-funnel-search.jpg"
      },
      {
        "after": "deliverables",
        "alt": "Young child wearing a headset sitting at a laptop during a cheerful online Quran lesson, a parent nearby, a notebook and a Quran stand on the desk in a bright room",
        "caption": "The trial class is the product being sold. When booking it takes one tap in the parent's own time zone, the trial happens — and the enrollment follows.",
        "src": "/images/services/quran-academy-enrollment-funnel-trial.jpg"
      }
    ],
    "faqs": [
      {
        "a": "No — never. We are not a Quran academy and we do not teach. We build the funnel that brings you trial bookings and enrolled students. The teaching, the teachers, the curriculum and every claim about them stay entirely with you and your academy.",
        "q": "Do you teach the Quran?"
      },
      {
        "a": "No, and you should distrust any agency that does. Enrollments depend on your teachers, your prices, your trial experience and your market — things no agency controls. What we promise is the work that earns trials: pages parents trust, a profile they can find, and replies that arrive fast.",
        "q": "Do you guarantee enrollments or students?"
      },
      {
        "a": "Never. Our rule is absolute: no recitation in marketing videos. Our videos show teacher introductions, the trial-class process and parent FAQs only. The Quran is taught in your classes, by your teachers — never used as marketing audio.",
        "q": "Do your marketing videos include Quran recitation?"
      },
      {
        "a": "In your academy's own wording, checked by you before anything goes live. We never invent an ijazah, a qualification or a teaching claim. If a teacher holds an ijazah, we show it exactly as you state it — and nothing more.",
        "q": "How do you show our teachers' credentials?"
      },
      {
        "a": "Yes — a small academy is a common starting point. The funnel is built around your real capacity: the programme pages, the trial offer and the follow-up all work whether you have five teachers or fifty. A small academy that answers fast beats a large academy that does not answer at all.",
        "q": "We are a small academy with five teachers. Can this still work?"
      }
    ],
    "image": "/images/services/quran-academy-enrollment-funnel-hero.jpg",
    "imageAlt": "Muslim mother wearing a hijab sitting with her young child at a laptop in a bright living room, an online Quran class with a friendly teacher on the screen, a Quran on a wooden stand beside them",
    "imageCaption": "The enrollment is decided in the trial, not on the homepage: a parent who can see the teacher, book in their own time zone and get a fast reply stops comparing academies.",
    "isNew": true,
    "name": "Online Quran Academy Enrollment Funnel",
    "priceLabel": "$750–$1,500 build + $299–$499/mo",
    "priceNote": "The one-time funnel build is $750–$1,500, plus a $299–$499 monthly enrollment retainer. Start with the free trial-booking visibility audit, see where you stand, and decide with the facts in front of you.",
    "problem": [
      "A mother in Toronto has decided her seven-year-old should start Quran classes online. She searches \"online Quran teacher for kids\" on her phone and opens four academies in one evening. Three of them have the same thin website: a list of prices, a WhatsApp number, and nothing that tells her who the teacher is, how a trial class works, what time the class would be in her time zone, or whether the teacher is qualified. She sends a message to two of them. One answers the next morning. The other never answers at all. By the end of the week she has tried a free trial with the academy that replied first — and enrolled her son there. The academy with the better teachers never knew she existed, because she could not find it, could not trust what she found, or could not book a trial in her own time zone.",
      "The arithmetic makes the invisibility expensive. Google Trends data (Zenodo, 31 October 2026) shows searches for \"online Quran learning\", \"learn Quran online\" and \"online Quran teacher\" rising from December 2019 to January 2026, peaking every Ramadan. Umm Al-Qura University's online Quran centre reached 32,798 students across 90 countries in 2026 — and that is a single institution. GreyRadius puts the global Islamic education market above $80 billion a year. A single student typically pays $35 to $70 a month and often stays for years, so one student is worth about $420 to $840 a year — two or three new enrolled students a month cover a whole year of a marketing retainer. Yet the small academies themselves are almost invisible on Google, their marketing is Google Ads plus word of mouth, and no proper trial-booking funnel exists for \"online Quran classes\". Generic education agencies chase the big platforms, and Islamic-marketing agencies focus on masjids, charities and Umrah brands — online academies are on nobody's radar. So the gap stays open, in every city where parents are searching for a teacher they can trust with their child."
    ],
    "process": [
      {
        "text": "We search the way a parent searches — \"online Quran classes\", \"online Quran teacher for kids\" plus your market — and report what they find: your profile, your pages, your trial offer, and the academies Google shows instead of you.",
        "title": "Trial-booking visibility audit"
      },
      {
        "text": "Profile, programme pages, the timezone-aware trial-booking funnel, the WhatsApp parent funnel and the trust-building videos, built with your approved wording. We never teach the Quran, never include recitation in marketing videos, and never write a credential or learning claim you have not approved.",
        "title": "We build the funnel"
      },
      {
        "text": "Trial bookings and enrollments arrive organised, with follow-up handled for you. Each month's report shows what came in and where it came from, so you can judge the funnel on your own student list growing.",
        "title": "Parents reach you, you teach the classes"
      }
    ],
    "proof": "The market is the proof: searches for online Quran learning have risen steadily since 2019 and peak every Ramadan, one university centre alone teaches 32,798 students across 90 countries, and the global Islamic education market is above $80 billion a year — against a $299 to $499 monthly retainer. A student on a typical $35 to $70 monthly plan is worth about $420 to $840 a year and often stays for years, so two or three new enrolled students a month cover a whole year of the funnel, and Ramadan 2027 starts around 8 February, so the academies that set up their funnel and content now are the ones that catch the enrollment wave. We start with a free trial-booking visibility audit, so you see exactly what a parent finds today before deciding anything.",
    "related": [
      "halal-local-seo",
      "gbp-fix-review-system"
    ],
    "short": "Done-for-you enrollment funnel for online Quran academies — search, Google Business Profile, trial-class booking pages, a WhatsApp parent-inquiry funnel and trust-building teacher videos that turn free trials into enrolled students.",
    "slug": "quran-academy-enrollment-funnel"
  },
  {
    "audiences": [
      "Muslim doulas and faith-aware birth support practices in the US, UK and Canada — birth and postpartum doulas and childbirth educators",
      "Solo certified doulas and small collectives in diaspora cities — Chicago, Seattle, Philadelphia, New York and New Jersey, Houston, London, Birmingham and Toronto",
      "Doulas whose clients search \"Muslim doula near me\" or \"Muslim birth doula near me\" but never reach a consultation-booking page",
      "Practices ready for the wave Medicaid expansion and employer doula benefits are creating right now, as families search for doula support for the first time"
    ],
    "deliverables": [
      "Local SEO and Google Business Profile optimisation, so \"Muslim doula near me\" and \"Muslim birth doula near me\" find your practice first in your city",
      "Privacy-first landing pages — female-only support, modesty during labour, prayer breaks, halal hospital meals and dates for early labour, husband and family involvement, and a hospital birth-plan template",
      "A free-consultation to package-booking funnel: the family that books a consultation first is the family you keep, because pregnant families often speak to two or three doulas in the same week",
      "Dignified short videos — doula introductions, birth-plan process explainers and postpartum support guides — with clients never photographed or filmed, ever",
      "One landing page per service — birth doula, postpartum doula and childbirth education — in your own wording, with your certification and services as you state them",
      "A free birth visibility audit first: what an expectant mother finds when she searches for a Muslim doula in your city today",
      "A short monthly report: consultations booked, packages sold, and where they came from"
    ],
    "extraImages": [
      {
        "after": "problem",
        "alt": "Expectant Muslim mother wearing a hijab at home searching for a Muslim doula on her smartphone, a notebook with questions beside her, soft evening light",
        "caption": "The search happens at home, often late at night, while comparing two or three doulas at once. The doula who answers first wins the consultation.",
        "src": "/images/services/dignified-birth-funnel-search.jpg"
      },
      {
        "after": "deliverables",
        "alt": "Doula and expectant mother reviewing a printed birth-plan document together at a wooden table, a pen, a notebook and a small bowl of dates nearby, warm and modest setting",
        "caption": "The birth plan is the product being sold. When a mother can see her wishes written down before the consultation, she books with confidence.",
        "src": "/images/services/dignified-birth-funnel-consult.jpg"
      }
    ],
    "faqs": [
      {
        "a": "No — never. We are not a doula, a midwife or any medical service. We build the funnel that brings you consultation bookings and clients. The birth support, the care and every claim about it stay entirely with you and your practice.",
        "q": "Are you a doula or a midwife?"
      },
      {
        "a": "Never. We give no medical advice, make no claim about birth outcomes and never quote a C-section rate or any medical statistic as a promise. Every claim on the page is your own wording about your certification and services, checked by you before it goes live.",
        "q": "Do you give medical advice or promise a birth outcome?"
      },
      {
        "a": "Never. No client is ever photographed or filmed — not in a video, not in a testimonial, not anywhere on your pages. Our videos show you, the doula, and the birth-plan process only. Privacy is the selling point, and we protect it absolutely.",
        "q": "Will you photograph or film me or my baby?"
      },
      {
        "a": "Only where your practice is enrolled. We pitch Medicaid-covered families only in the states where you hold Medicaid doula enrollment, and we never claim coverage you do not have. Tell us your enrollment states in the audit and we build the pages around them.",
        "q": "Do you work with Medicaid-covered clients?"
      },
      {
        "a": "Yes — a solo doula is a common starting point. The funnel is built around your real capacity: the service pages, the consultation offer and the follow-up all work whether you take two births a month or ten. A solo doula who answers fast beats a large collective that does not answer at all.",
        "q": "I am a solo doula. Can this still work for a one-person practice?"
      }
    ],
    "image": "/images/services/dignified-birth-funnel-hero.jpg",
    "imageAlt": "Muslim pregnant woman wearing a hijab in a calm consultation with a doula in a warm living room, a birth-plan folder and a cup of tea on the table between them, soft natural light",
    "imageCaption": "The booking is decided in the consultation, not on a directory listing: a mother who can see her modesty, her prayer breaks and her birth plan understood stops searching.",
    "isNew": true,
    "name": "Dignified Birth Client Funnel",
    "priceLabel": "$750–$1,500 build + $299–$499/mo",
    "priceNote": "The one-time funnel build is $750–$1,500, plus a $299–$499 monthly client retainer. Start with the free birth visibility audit, see where you stand, and decide with the facts in front of you.",
    "problem": [
      "A mother in Chicago is twenty-eight weeks pregnant and looking for a doula who understands her faith. She wants female-only support, modesty during labour, prayer breaks, halal hospital meals and dates for early labour, and a birth plan her husband and family can be part of. She searches \"Muslim doula near me\" on her phone and finds a national directory listing, a generic doula agency with stock photos, and one Muslim doula whose website says almost nothing about any of it — no services, no package, no way to book a consultation. She sends a message. Nobody answers that evening. She books the generic agency instead and hopes for the best. The doula who could have supported her through the most delicate weeks of her life never knew she existed — because she could not find her, or could not trust what she found.",
      "The arithmetic makes the invisibility expensive. The doula care market is forecast to grow from about $1.5 billion in 2025 to about $3.26 billion by 2034, at 9.0% a year, with North America holding about 55% of it. Coverage is expanding right now: the states offering doula care through Medicaid grew from 14 in April 2024 to 26 plus Washington DC by March 2026, and 28 plus DC by October 2026. A birth doula package has a median price of $1,400 and an average of $1,724 — one or two new clients cover a whole year of a marketing retainer. Yet Muslim doulas market on Instagram and word of mouth, their websites are thin, and no proper funnel exists for \"Muslim doula near me\". Directories sell listings, not done-for-you marketing, and generic doula agencies chase the big collectives — a solo Muslim doula is too small for them to bother with. So the gap stays open, in every city where expectant mothers are searching for a doula who understands their deen."
    ],
    "process": [
      {
        "text": "We search the way an expectant mother searches — \"Muslim doula near me\", \"Muslim birth doula near me\" plus your city — and report what she finds: your profile, your pages, your consultation offer, and the doulas Google and the directories show instead of you.",
        "title": "Birth visibility audit"
      },
      {
        "text": "Profile, service pages, the free-consultation booking funnel, the birth-plan template and the dignified videos, built with your approved wording. We never give medical advice, never claim a birth outcome, and never photograph or film a client.",
        "title": "We build the funnel"
      },
      {
        "text": "Consultations and package bookings arrive organised, with follow-up handled for you. Each month's report shows what came in and where it came from, so you can judge the funnel on your own client list growing.",
        "title": "Families reach you, you support the births"
      }
    ],
    "proof": "The market is the proof: a doula care market forecast to grow from about $1.5 billion in 2025 to about $3.26 billion by 2034, Medicaid doula coverage expanding from 14 states to 28 plus Washington DC in two years, and a birth doula package worth a median $1,400 and an average $1,724 — against a $299 to $499 monthly retainer. One or two new clients cover a whole year of the funnel, and the timing is unforgiving: employer doula benefits opened to about 7.2 million members in March 2026, so families are searching for doula support for the first time right now. We start with a free birth visibility audit, so you see exactly what an expectant mother finds today before deciding anything.",
    "related": [
      "halal-local-seo",
      "gbp-fix-review-system"
    ],
    "short": "Done-for-you client funnel for Muslim doulas and faith-aware birth support practices — local SEO, Google Business Profile, privacy-first landing pages, a free-consultation booking funnel and dignified short videos that turn searches into booked birth packages.",
    "slug": "dignified-birth-funnel"
  }  ,
  {
    "audiences": [
      "Halal catering companies in the US, UK and Canada serving weddings and walimas, corporate events, community and iftar gatherings, and school and hospital contracts",
      "Zabiha-certified kitchens in diaspora cities — Dearborn, Houston, Chicago, New Jersey and New York, Dallas, London, Birmingham and Toronto — whose bookings still come from referrals and word of mouth",
      "Caterers whose families search \"halal catering near me\" or \"Muslim wedding catering near me\" but never reach a menu, a price or a quote-request page",
      "Caterers preparing for the triple wave right now: December holiday and corporate parties, the November-to-February engagement season, and Ramadan 2027 iftar catering quotes"
    ],
    "deliverables": [
      "Local SEO and Google Business Profile optimisation, so \"halal catering near me\", \"Muslim wedding catering near me\" and \"halal corporate catering\" find your kitchen first in your city",
      "Menu and per-person pricing landing pages — Desi, Arab, Mediterranean and American menus, buffet versus plated, with your real prices and your real minimums",
      "A quote-request and WhatsApp inquiry funnel: the caterer who answers first and books the tasting wins the event, because families usually ask two or three caterers for a quote in the same week",
      "Appetite-building short videos — dish close-ups, live cooking and station footage, tasting-event walkthroughs — because food is the most visual product there is, and video is the strongest selling tool a caterer owns",
      "A tasting-booking page that turns a quote request into a booked tasting, with the date, the menu and the party size agreed before anyone picks up the phone",
      "A free catering visibility audit first: what a family finds when they search for halal catering in your city today",
      "A short monthly report: quote requests, tastings booked, events won, and where they came from"
    ],
    "extraImages": [
      {
        "after": "problem",
        "alt": "Muslim mother wearing a hijab at home in the evening searching for a halal caterer on her smartphone, a wedding invitation and a notebook with menu notes beside her on the sofa",
        "caption": "The search happens at home, in the evening, usually while comparing two or three caterers at once. The caterer who answers first and books the tasting wins the event.",
        "src": "/images/services/halal-catering-booking-funnel-search.jpg"
      },
      {
        "after": "deliverables",
        "alt": "Chef in a white uniform presenting small tasting plates of colourful Desi and Mediterranean dishes on a long table while a couple in modest dress samples the food",
        "caption": "The tasting is the product being sold. When a family can taste the food and see the kitchen before the event, the quote stops being a price comparison.",
        "src": "/images/services/halal-catering-booking-funnel-tasting.jpg"
      }
    ],
    "faqs": [
      {
        "a": "No — never. We do not cook, serve or sell food. We build the funnel that brings you qualified quote requests and tasting bookings. The cooking, the kitchen, the certification and every claim about them stay entirely with you and your company.",
        "q": "Do you cook the food or cater the event?"
      },
      {
        "a": "No, and you should distrust any agency that does. Bookings depend on your food, your prices, your tasting experience and your market — things no agency controls. What we promise is the work that earns quotes: pages families trust, a profile they can find, and replies that arrive fast.",
        "q": "Do you guarantee bookings or events?"
      },
      {
        "a": "In your own wording, checked by you before anything goes live. We show your certification exactly as your certifier states it — the certifier, the scope and the date — and nothing more. We never invent a certification, a claim about zabiha sourcing, or a kitchen standard you do not hold.",
        "q": "How do you show our halal certification?"
      },
      {
        "a": "Yes — a small kitchen is a common starting point. The funnel is built around your real capacity: the menu pages, the tasting offer and the follow-up all work whether you serve fifty guests or five hundred. A small caterer who answers fast beats a large caterer that does not answer at all.",
        "q": "We are a small caterer. Can this still work for us?"
      },
      {
        "a": "Your kitchen and your food, yes — with your approval. Your guests, never without written consent, and we prefer never to film guests at all. Our videos show dish close-ups, live cooking and the tasting experience, not the people eating at your events.",
        "q": "Will you film our kitchen or our guests?"
      }
    ],
    "image": "/images/services/halal-catering-booking-funnel-hero.jpg",
    "imageAlt": "Elegant halal wedding catering buffet with chafing dishes of biryani and grilled kebabs, a chef serving guests, warm golden lighting and floral table decorations",
    "imageCaption": "The booking is decided at the tasting, not on a directory listing: a family that can see the menu, the per-person price and the tasting date stops comparing caterers.",
    "isNew": true,
    "name": "Halal Catering Booking Funnel",
    "priceLabel": "$1,000–$2,000 build + $499–$799/mo",
    "priceNote": "The one-time funnel build is $1,000–$2,000, plus a $499–$799 monthly booking retainer. Start with the free catering visibility audit, see where you stand, and decide with the facts in front of you.",
    "problem": [
      "A mother in Houston is planning her daughter's walima for three hundred guests. She searches \"Muslim wedding catering near me\" on her phone and opens three caterers in one evening. Two of them have the same thin website: a phone number, a few photos, and nothing that tells her what the menu costs per person, whether the meat is zabiha-certified, what a tasting involves, or how to request a quote. She sends a message to all three. One answers the next morning with a price and a tasting date. The other two answer two days later — or never. By the end of the week she has tasted the food of the caterer who replied first, and booked the event there. The caterer with the better kitchen never knew she existed, because she could not find it, could not trust what she found, or could not get a quote without a phone call.",
      "The arithmetic makes the invisibility expensive. Average US wedding catering is about $80 a person (The Knot, 2026), so a hundred-guest walima is roughly an $8,000 event, and Zola puts the median at $6,927 — one new wedding booking covers a whole year of a marketing retainer several times over. The catering market itself is growing: about $165 billion in 2026, forecast to reach about $279.2 billion by 2036 at 5.4 percent a year, with corporate events making up about 30.4 percent of occasion revenue and 80 percent of companies ordering catering at least once a month. On the halal side the demand is even sharper — the global halal food market is about $3.39 to $3.71 trillion in 2026, and halal caterers report a steady increase in requests for halal wedding options over the past three years. Yet halal caterers market on referrals and masjid word of mouth, their websites carry no menu, no pricing and no quote funnel, and no Muslim-specific marketing specialist serves them — generic catering agencies chase the big chains, and a small halal caterer is too small for them to bother with. So the gap stays open, and the timing is unforgiving: engagement season runs November to February, December brings holiday and corporate parties, and Ramadan 2027 starts around 8 February, with iftar and large-gathering catering quotes being requested right now."
    ],
    "process": [
      {
        "text": "We search the way a family searches — \"halal catering near me\", \"Muslim wedding catering near me\" plus your city — and report what they find: your profile, your pages, your menu and quote offer, and the caterers Google shows instead of you.",
        "title": "Catering visibility audit"
      },
      {
        "text": "Profile, menu and per-person pricing pages, the quote-request and WhatsApp funnel, the tasting-booking page and the appetite-building videos, built with your approved wording. We never cook, never sell food, and never write a certification or price you have not approved.",
        "title": "We build the funnel"
      },
      {
        "text": "Quote requests and tasting bookings arrive organised, with follow-up handled for you. Each month's report shows what came in and where it came from, so you can judge the funnel on your own event calendar filling up.",
        "title": "Families reach you, you cook the events"
      }
    ],
    "proof": "The market is the proof: a catering market of about $165 billion in 2026 growing to about $279.2 billion by 2036, corporate events at about 30.4 percent of occasion revenue with 80 percent of companies ordering catering at least monthly, and a halal food market of about $3.39 to $3.71 trillion — against a $499 to $799 monthly retainer. One wedding booking at about $80 a person is roughly $8,000 for a hundred guests, so a single event covers a whole year of the funnel, and the timing is a triple wave: December holiday and corporate parties, engagement season through February, and Ramadan 2027 iftar catering quotes being requested now. We start with a free catering visibility audit, so you see exactly what a family finds today before deciding anything.",
    "related": [
      "halal-local-seo",
      "gbp-fix-review-system"
    ],
    "short": "Done-for-you booking funnel for halal catering companies — local SEO, Google Business Profile, menu and per-person pricing pages, a quote-request and WhatsApp funnel, and appetite-building short videos that turn searches into tasting bookings and event bookings.",
    "slug": "halal-catering-booking-funnel"
  },
  {
    "audiences": [
      "Independent Muslim-friendly hotels, resorts, boutique stays and serviced apartments in the US, UK and Canada, plus Turkey, Malaysia and the UAE — typically twenty to eighty rooms",
      "Properties in London, New York, Orlando, Toronto, Istanbul, Dubai, Kuala Lumpur and the Maldives that already welcome Muslim families but lose bookings to online travel agencies",
      "Properties that hold a halal certification or a CrescentRating, or offer halal breakfast, a prayer room, Qibla direction and family rooms — and say almost none of it on Google",
      "Properties preparing for the double wave right now: December winter-holiday travel and Ramadan 2027 hotel bookings, both being planned today"
    ],
    "deliverables": [
      "Local SEO and Google Business Profile optimisation, so \"halal hotel near me\", \"Muslim friendly hotel [city]\" and \"halal resort\" find your property first",
      "Faith-aware landing pages — halal breakfast, prayer room and Qibla direction, family rooms, alcohol-free floors, the distance to the nearest masjid, and wudu-friendly washrooms — in your own wording",
      "Direct-booking pages linked to your own booking engine, so the guest books with you and the 15 to 25 percent OTA commission stays in your pocket",
      "A WhatsApp inquiry funnel: the hotel that answers first and books direct wins the family, because Muslim families usually compare three or four hotels in the same week",
      "Short hotel walkthrough videos — room tours, the halal breakfast spread and the prayer facilities — with guests never filmed, ever",
      "A free Muslim-traveler visibility audit first: what a Muslim family finds when they search for a halal hotel in your city today",
      "A short monthly report: direct inquiries, direct bookings, and where they came from"
    ],
    "extraImages": [
      {
        "after": "problem",
        "alt": "Muslim family at home in the evening planning a holiday, the father holding a smartphone searching for a Muslim-friendly hotel, a laptop showing hotel photos and a notebook with travel dates on the coffee table",
        "caption": "The search happens at home, in the evening, usually while comparing three or four hotels at once. The hotel that answers first and books direct wins the family.",
        "src": "/images/services/halal-direct-booking-funnel-search.jpg"
      },
      {
        "after": "deliverables",
        "alt": "Generous halal breakfast spread in a bright hotel dining room with fresh bread, olives, cheese, dates, fruit, eggs and tea on a white tablecloth in morning sunlight",
        "caption": "The breakfast is the proof a family can see. When halal breakfast, the prayer room and the family room are shown plainly, the family stops scrolling OTAs.",
        "src": "/images/services/halal-direct-booking-funnel-breakfast.jpg"
      }
    ],
    "faqs": [
      {
        "a": "No — never. We do not run your hotel, handle bookings or take payments. We build the funnel that brings qualified direct inquiries and bookings to your own booking engine. The property, the rooms, the rates and every claim about them stay entirely with you.",
        "q": "Do you run our hotel or handle bookings and payments?"
      },
      {
        "a": "No, and you should distrust any agency that does. Occupancy depends on your rooms, your rates, your season and your market — things no agency controls. What we promise is the work that earns direct bookings: pages families trust, a profile they can find, and replies that arrive fast.",
        "q": "Do you guarantee occupancy, rates or revenue?"
      },
      {
        "a": "In your own wording, checked by you before anything goes live. We show your certification exactly as your certifier states it — the certifier, the scope and the date — and nothing more. We never invent a certification, a halal claim, or a facility you do not have.",
        "q": "How do you show our halal certification?"
      },
      {
        "a": "Never. No guest is ever photographed or filmed — not in a video, not in a testimonial, not anywhere on your pages. Our videos show the rooms, the breakfast spread and the prayer facilities only. Privacy is the selling point, and we protect it absolutely.",
        "q": "Will you film our guests?"
      },
      {
        "a": "Yes — a twenty-five-room property is a common starting point. The funnel is built around your real capacity: the faith-aware pages, the direct-booking offer and the follow-up all work whether you have twenty rooms or eighty. A small property that answers fast beats a large chain that does not answer at all.",
        "q": "We are a small property with twenty-five rooms. Can this still work?"
      }
    ],
    "image": "/images/services/halal-direct-booking-funnel-hero.jpg",
    "imageAlt": "Bright Muslim-friendly hotel room with a neatly made double bed, a folded prayer mat and a small Qibla direction marker on the bedside table, soft daylight through the window",
    "imageCaption": "The booking is decided on the direct page, not on an OTA listing: a family that can see the halal breakfast, the prayer room and the family room books with the property itself.",
    "isNew": true,
    "name": "Halal Direct-Booking Funnel",
    "priceLabel": "$1,500–$2,500 build + $599–$999/mo",
    "priceNote": "The one-time funnel build is $1,500–$2,500, plus a $599–$999 monthly direct-booking retainer. Start with the free Muslim-traveler visibility audit, see where you stand, and decide with the facts in front of you.",
    "problem": [
      "A family in London is planning a four-night stay in Istanbul for Ramadan. They search \"Muslim friendly hotel Istanbul\" on the phone and open four properties in one evening. Three of them are OTA listings: a room, a price, a commission taken before the hotel sees a penny — and nothing that tells the family whether breakfast is halal, whether there is a prayer room, which way Qibla faces, whether the floor is alcohol-free, or how far the nearest masjid is. The fourth is the hotel's own site, but it says almost nothing about any of it either, and its booking button leads back to an OTA. The family books the OTA listing with the best photos and hopes for the best. The hotel that could have welcomed them — and kept the full rate — never knew they existed, because they could not find it, could not trust what they found, or could not book direct.",
      "The arithmetic makes the invisibility expensive. OTA commission in 2026 runs 15 to 25 percent — Booking.com around 15 percent, Expedia 18 to 22 percent, and 25 percent or more for preferred placement — while a direct booking costs about 4.5 percent all-in (RevPARGenius, May 2026), so a $200 room saves about $27 on every booking. Cloudbeds 2026 puts the average direct booking at $516 against $312 on an OTA — 66 percent more — with OTA cancellations at 21.8 percent against 10.6 percent direct. And the demand is rising fast: Mastercard and CrescentRating's GMTI 2026 counts Muslim international arrivals at 176 million in 2024 rising to 196 million in 2025, 208 million forecast for 2026 and 262 million by 2030, with $310 billion in annual spend; halal tourism spending is about $265 billion in 2025, forecast to reach about $530 billion by 2034, and accommodation is the largest service type at 34 percent of spend. A family stay of three or four nights at $150 to $250 a night is $450 to $1,000 — one or two new direct bookings cover a whole year of a marketing retainer, and every direct booking also saves the 15 to 20 percent OTA commission. Yet no offshore done-for-you funnel retainer serves small independent Muslim-friendly properties: halal-travel platforms are listing sites, not agencies, CrescentRating consults for destinations and big groups, and generic hotel agencies chase the big chains. So the gap stays open, and the timing is unforgiving: December winter-holiday travel and Ramadan 2027 hotel bookings are being planned right now."
    ],
    "process": [
      {
        "text": "We search the way a Muslim family searches — \"halal hotel near me\", \"Muslim friendly hotel [city]\" plus your city — and report what they find: your profile, your pages, your direct-booking offer, and the properties Google and the OTAs show instead of you.",
        "title": "Muslim-traveler visibility audit"
      },
      {
        "text": "Profile, faith-aware landing pages, the direct-booking pages linked to your own booking engine, the WhatsApp inquiry funnel and the walkthrough videos, built with your approved wording. We never run the hotel, never handle a booking or a payment, and never write a certification or rate you have not approved.",
        "title": "We build the funnel"
      },
      {
        "text": "Direct inquiries and direct bookings arrive organised, with follow-up handled for you. Each month's report shows what came in and where it came from, so you can judge the funnel on your own direct-booking share growing.",
        "title": "Families reach you, you host the stays"
      }
    ],
    "proof": "The market is the proof: Muslim international arrivals rising from 176 million in 2024 to 196 million in 2025 and a forecast 262 million by 2030 with $310 billion in annual spend, halal tourism spending of about $265 billion in 2025 heading for about $530 billion by 2034, and accommodation as the largest service type at 34 percent of spend — against a $599 to $999 monthly retainer. The direct-booking arithmetic is just as plain: 15 to 25 percent OTA commission against about 4.5 percent all-in for a direct booking, an average direct booking of $516 against $312 on an OTA, and OTA cancellations at 21.8 percent against 10.6 percent direct. One family stay of three or four nights at $150 to $250 is $450 to $1,000, so one or two new direct bookings cover a whole year of the funnel, and the timing is a double wave: December winter-holiday travel and Ramadan 2027 bookings being planned now. We start with a free Muslim-traveler visibility audit, so you see exactly what a family finds today before deciding anything.",
    "related": [
      "halal-local-seo",
      "gbp-fix-review-system"
    ],
    "short": "Done-for-you direct-booking funnel for independent Muslim-friendly hotels and resorts — local SEO, Google Business Profile, faith-aware landing pages, direct-booking pages linked to your own booking engine, and a WhatsApp inquiry funnel that turns searches into direct bookings instead of OTA commissions.",
    "slug": "halal-direct-booking-funnel"
  }  ,
  {
    "audiences": [
      "Independent fertility clinics and reproductive endocrinologists in the US, UK and Canada, in diaspora cities where Muslim families are searching for a clinic they can trust",
      "Clinics with female doctors who can offer a female-doctor consultation option — and never say so on their website",
      "Clinics preparing for the coverage wave: California's IVF mandate from 1 January 2026, Illinois' expanded mandate, and a possible federal standalone IVF benefit from 2027",
      "Clinics that already serve Muslim patients quietly — with prayer-friendly timings and careful embryo handling — but say none of it online, so couples never find them"
    ],
    "deliverables": [
      "Local SEO and Google Business Profile optimisation, so \"Muslim fertility clinic near me\", \"halal IVF near me\" and \"Islamic fertility clinic\" find your clinic first in your city",
      "Faith-aware landing pages in your own wording: IVF only from the husband-and-wife's own gametes, no donor or surrogacy promotion, a female-doctor option, husband-and-wife joint consultation, prayer-friendly appointment timings, and embryo handling and storage per the couple's wishes stated clearly",
      "A free-consultation to treatment-plan booking funnel: the couple books a consultation, receives a clear treatment plan, and knows exactly what happens next",
      "Fast-reply and WhatsApp follow-up handled for you, because the clinic that answers first — with a kind, private reply — is the clinic that books the consultation",
      "Dignified short videos: a doctor introduction, a simple IVF process explainer, and a clinic tour, with patients never photographed or filmed — privacy is the selling point",
      "A free fertility visibility audit first: what a Muslim couple finds when they search for a fertility clinic in your city today",
      "A short monthly report: consultation enquiries, consultations booked, and where they came from"
    ],
    "extraImages": [
      {
        "after": "problem",
        "alt": "Muslim couple at home in the evening looking at a laptop together searching for a fertility clinic, a notebook with questions on the coffee table, warm lamp light",
        "caption": "The search happens at home, in the evening, usually after months of quiet worry. The clinic that answers first, in language the couple trusts, wins the consultation.",
        "src": "/images/services/faith-aware-fertility-funnel-search.jpg"
      },
      {
        "after": "deliverables",
        "alt": "Female doctor in a hijab explaining a simple IVF process diagram on a desk to a Muslim couple, both listening, bright private clinic office",
        "caption": "A process explained in plain words, with the couple's own questions answered — that is what turns a first call into a booked consultation.",
        "src": "/images/services/faith-aware-fertility-funnel-consultation.jpg"
      }
    ],
    "faqs": [
      {
        "a": "No — never. We give no medical advice, no diagnosis, no treatment recommendation and no success-rate guarantee. We build the funnel that brings qualified couples to a consultation with your licensed clinic. The medicine, the treatment plan, the success data and every claim about them stay entirely with you and your clinicians.",
        "q": "Do you give medical advice or a success-rate guarantee?"
      },
      {
        "a": "No. We never promote donor eggs, donor sperm or surrogacy to a Muslim audience, and we never put them on your faith-aware pages. Islamic bioethics permits IVF only with the spouses' own gametes while the marriage is intact, with no third party involved. Your pages say that plainly, in your own wording, and we show your clinic's own scholar reference — we give no fatwa ourselves.",
        "q": "Do you promote donor eggs, donor sperm or surrogacy?"
      },
      {
        "a": "Never. No patient is ever photographed or filmed — not in a video, not in a testimonial, not anywhere on your pages. Our videos show the doctor, the process explained in plain words, and the clinic itself. A patient's photo or story is used only with written consent, and we prefer never to use one at all. Privacy is the selling point, and we protect it absolutely.",
        "q": "Will you film our patients?"
      },
      {
        "a": "Yes — a small independent clinic is a common starting point. The funnel is built around your real capacity: the faith-aware pages, the free-consultation offer and the follow-up all work whether you have one doctor or a team of five. One new patient is worth $12,000 to $30,000 for a single IVF cycle, so one consultation booked covers a whole year of the retainer. A small clinic that answers fast beats a large clinic that does not answer at all.",
        "q": "We are a small independent clinic. Can this still work for us?"
      },
      {
        "a": "In your own wording, checked by you before anything goes live. We show your faith position exactly as you state it — IVF only from the spouses' own gametes, the female-doctor option, prayer-friendly timings, embryo handling per the couple's wishes — alongside your own credentials, your CDC or SART-verified success data, and your own scholar reference. We never invent a position, a credential or a success figure you do not hold.",
        "q": "How do you show our faith position and our scholar reference?"
      }
    ],
    "image": "/images/services/faith-aware-fertility-funnel-hero.jpg",
    "imageAlt": "Bright modern fertility clinic consultation room with a female doctor in a white coat and hijab speaking kindly with a Muslim couple in modest dress across a desk, soft daylight and plants",
    "imageCaption": "The consultation is decided on trust: a couple that can see the faith-aware approach, the female-doctor option and the privacy promise books the consultation.",
    "isNew": true,
    "name": "Faith-Aware Fertility Consultation Funnel",
    "priceLabel": "$1,500–$2,500 build + $599–$999/mo",
    "priceNote": "The one-time funnel build is $1,500–$2,500, plus a $599–$999 monthly consultation retainer. Start with the free fertility visibility audit, see where you stand, and decide with the facts in front of you.",
    "problem": [
      "A Muslim couple in Dearborn have been trying for a child for two years. One evening, after months of quiet worry, they sit down together and search for a fertility clinic. What they find is a wall of generic pages: donor eggs, donor sperm and surrogacy promoted on the homepage, stock photos of smiling strangers, and nothing that tells them whether IVF is done only with the spouses' own gametes, whether a female doctor is available, whether appointments can respect prayer times, or how embryos are handled and stored. They open three clinics. Two of them never answer the enquiry form at all. The third answers two days later with a price list and nothing else. By the end of the week they have booked a consultation with the clinic that replied first and spoke their language — or they have given up searching altogether, and the clinic that already serves Muslim patients quietly, with exactly the care they wanted, never knew they existed.",
      "The arithmetic makes the invisibility expensive. One IVF cycle in the United States costs $12,000 to $30,000, averaging about $12,400 — so a single new patient covers a whole year of a marketing retainer several times over. The market is large and growing: global fertility services are worth about $35.48 billion in 2026, forecast to reach about $68.33 billion by 2035 at 7.6 percent a year, with IVF making up about 80.9 percent of it, and the World Health Organization counts about 17.5 percent of adults as affected by infertility. And the timing is a wave: California's SB 729 requires large-group plans to cover IVF from 1 January 2026, Illinois expanded its mandate the same day, twenty-five states plus DC now have a fertility insurance law, and a federal proposal would let employers offer IVF as a standalone benefit from 2027. Yet the clinics that could serve Muslim couples best are invisible in the one place couples look, and no done-for-you funnel speaks to Muslim couples in their own terms — so the gap stays open, and the couples keep searching."
    ],
    "process": [
      {
        "text": "We search the way a Muslim couple searches — \"Muslim fertility clinic near me\", \"halal IVF near me\", \"Islamic fertility clinic\" plus your city — and report what they find: your profile, your pages, your consultation offer, and the clinics Google shows instead of you.",
        "title": "Fertility visibility audit"
      },
      {
        "text": "Profile, faith-aware landing pages, the free-consultation to treatment-plan booking funnel, the fast-reply and WhatsApp follow-up, and the dignified doctor and process videos, built with your approved wording. We give no medical advice, never promote donor or surrogacy services to a Muslim audience, and never film a patient.",
        "title": "We build the funnel"
      },
      {
        "text": "Consultation enquiries arrive organised, with follow-up handled for you, and couples reach a consultation where you explain the treatment plan in your own words. Each month's report shows what came in and where it came from, so you can judge the funnel on your own consultation diary filling up.",
        "title": "Couples reach you, you treat them"
      }
    ],
    "proof": "The market is the proof: global fertility services worth about $35.48 billion in 2026, forecast to reach about $68.33 billion by 2035, with IVF at about 80.9 percent of the market and about 17.5 percent of adults affected by infertility — against a $599 to $999 monthly retainer. One IVF cycle costs $12,000 to $30,000, so a single new patient covers a whole year of the funnel several times over. Demand is visibly rising: Progyny served 604 clients in the second quarter of 2026 against 542 a year earlier, and the coverage wave is arriving now, with California and Illinois mandating IVF coverage from 1 January 2026 and a federal standalone-benefit proposal for 2027. Clinics that already market a faith-aware position — Malaysia's Alhaya Fertility Centre and Pakistan's Australian Concept with their Halal IVF — show the demand is real and the language exists. We start with a free fertility visibility audit, so you see exactly what a Muslim couple finds today before deciding anything.",
    "related": [
      "halal-local-seo",
      "gbp-fix-review-system"
    ],
    "short": "Done-for-you consultation funnel for Muslim-friendly fertility clinics — local SEO, Google Business Profile, faith-aware landing pages, a free-consultation to treatment-plan booking funnel, and dignified videos that turn searches into booked consultations.",
    "slug": "faith-aware-fertility-funnel"
  },
  {
    "slug": "trusted-tradesman-funnel",
    "name": "Trusted Tradesman Funnel",
    "short": "Done-for-you local booking funnel for Muslim-owned plumbers, HVAC technicians, electricians and handymen — local SEO, Google Business Profile, faith-aware landing pages and a 24/7 missed-call rescue that turns emergency searches into booked visits.",
    "problem": [
      "It is two in the morning in January and the furnace has stopped. A homeowner in Dearborn wraps a blanket around her shoulders, picks up her phone and searches for an emergency heating repair near her. She calls the first plumber on the list. Nobody answers. She calls the second. Voicemail again. The third picks up, asks two questions, and books a visit for the morning. The first two contractors never knew she existed — and by the time they return her call, the job is already done. This is not a rare night. Industry benchmarks from July 2026, tracking more than 70 million calls, show that HVAC calls are answered by a human only 34 percent of the time. In other words, two out of every three emergency calls go unanswered, and in an emergency the homeowner does not wait — she dials the next number.",
      "The arithmetic makes every missed call expensive. The average HVAC repair job brought in $1,205 in 2025, up from $818 in 2021, so a single answered call can cover a whole month of a marketing retainer. A furnace repair averages about $352, an emergency plumbing visit about $377, and a water heater replacement about $1,193. And there is a second problem on top of the missed calls: trust. A Muslim family is inviting a stranger into their home, often when the women of the house are alone there. They want to know who is coming, whether prayer times will be respected, whether the technician will knock and announce himself, wear shoe covers, and behave modestly in their home. A contractor who cannot answer those questions before the visit never gets the chance to prove his work."
    ],
    "audiences": [
      "Muslim-owned plumbing, HVAC, electrical and handyman businesses in US, UK and Canadian diaspora cities — Dearborn, Houston, Chicago, New Jersey and New York, Dallas, London, Birmingham and Toronto — whose bookings still come from referrals and word of mouth",
      "Shops already working in Muslim areas that win jobs on reputation but are invisible on Google when a family searches for a Muslim plumber near me or a Muslim electrician near me",
      "Emergency and maintenance contractors — furnace and boiler repair, AC repair, drain and leak work, panel upgrades and general handyman jobs — who lose work to missed calls at night and on weekends",
      "Small shops losing jobs to missed calls and to shared leads from Angi and Thumbtack, where the same job is sold to three or four contractors and the fastest reply wins"
    ],
    "deliverables": [
      "Local SEO and Google Business Profile optimisation, so 'Muslim plumber near me', 'Muslim electrician near me' and 'emergency HVAC near me' find your business first in your city, with your real service area, hours and reviews shown plainly",
      "Faith-aware landing pages — prayer-time respect, modest entry etiquette, knock and announce, shoe covers, no smoking or alcohol on site, and an Urdu or Arabic-speaking technician option — in your own wording, approved by you before anything goes live",
      "A 24/7 missed-call rescue and WhatsApp callback funnel: every missed call gets an instant text and a callback offer, because in an emergency the homeowner dials the next number within minutes",
      "Seasonal maintenance-plan pages — furnace tune-up before winter, AC tune-up before summer — that turn one emergency visit into a customer who calls you every year",
      "Trust-building short videos — technician introductions, before-and-after footage of the work, and simple explanations of common problems — never filming a family's private spaces without written consent",
      "A free missed-call and visibility audit first: what a homeowner finds when they search for your trade in your city today, and how many calls you are likely missing",
      "A short monthly report: calls answered, visits booked, maintenance plans sold, and where they came from"
    ],
    "proof": "The market is the proof: the US home services market is about $0.87 trillion in 2025, forecast to reach about $1.42 trillion by 2030 at 10.23 percent a year, with plumbing at about $191.4 billion in 2026 and the US HVAC systems market growing from $31.7 billion in 2025 to $54 billion by 2033. Against that demand, the July 2026 benchmarks show HVAC calls answered by a human only 34 percent of the time — two in three emergency calls missed — while the average HVAC repair job is worth $1,205, a furnace repair about $352, an emergency plumbing visit about $377 and a water heater replacement about $1,193. One answered call can cover a whole month of the retainer, and the technician shortage — about 110,000 HVAC technicians and about 550,000 plumbers projected short — means the contractors who answer first win the work. We start with a free missed-call and visibility audit, so you see exactly what a homeowner finds today before deciding anything.",
    "priceLabel": "$1,000–$2,000 build + $399–$699/mo",
    "priceNote": "The one-time funnel build is $1,000–$2,000, plus a $399–$699 monthly booking retainer. Start with the free missed-call and visibility audit, see where you stand, and decide with the facts in front of you.",
    "process": [
      {
        "title": "Missed-call and visibility audit",
        "text": "We search the way a homeowner searches — 'Muslim plumber near me', 'emergency HVAC near me' plus your city — and report what they find: your profile, your pages, your reviews, and the contractors Google shows instead of you. We also show you what the missed calls are costing you, in plain numbers."
      },
      {
        "title": "We build the funnel",
        "text": "Profile, faith-aware landing pages, the missed-call rescue and WhatsApp callback funnel, the seasonal maintenance-plan pages and the trust-building videos, built with your approved wording. We never do repairs, never set your prices, and never write a claim about your licence or your work that you have not approved."
      },
      {
        "title": "Jobs reach you, you fix them",
        "text": "Calls and WhatsApp inquiries arrive organised, with follow-up handled for you. Each month's report shows what came in and where it came from, so you can judge the funnel on your own booked visits growing."
      }
    ],
    "faqs": [
      {
        "q": "Do you do the repairs yourselves?",
        "a": "No — never. We do no repair or installation of any kind. We build the funnel that brings you qualified booking calls and inquiries. The work itself, your licence, your rates and your emergency policy stay entirely with you and your company."
      },
      {
        "q": "Do you guarantee response times or prices?",
        "a": "No, and you should distrust any agency that does. Response times and prices are yours alone — they depend on your schedule, your team and your market, things no agency controls. What we promise is the work that earns the call: pages families trust, a profile they can find, and replies that arrive fast."
      },
      {
        "q": "Will you film inside our customers' homes?",
        "a": "Never without the family's written consent — and we prefer never to film private spaces at all. Our videos show technician introductions, the work itself and before-and-after footage of equipment and fittings, not the family's rooms or the people living there."
      },
      {
        "q": "We are a one-van business — can this still work?",
        "a": "Yes — a one-van shop is a common starting point. The funnel is built around your real capacity: the faith-aware pages, the missed-call rescue and the follow-up all work whether you run one van or five. A small contractor who answers first beats a large company that does not answer at all."
      },
      {
        "q": "What is the missed-call audit, and what does it cost?",
        "a": "It is free. We check what a homeowner finds when they search for your trade in your city, how your profile compares with the contractors Google shows instead of you, and how many calls you are likely missing. You see the facts first, and then decide whether the funnel is worth building."
      }
    ],
    "related": [
      "halal-local-seo",
      "gbp-fix-review-system"
    ],
    "isNew": true,
    "image": "/images/services/trusted-tradesman-funnel-hero.jpg",
    "imageAlt": "Friendly Muslim technician in a clean work uniform with a tool bag standing at a home's front door, smiling and professional, a service van parked on the driveway behind him",
    "imageCaption": "The job is won at the front door: a homeowner who can see a trusted, professional technician — and reach him on the first call — books the visit.",
    "extraImages": [
      {
        "after": "problem",
        "src": "/images/services/trusted-tradesman-funnel-missed-call.jpg",
        "alt": "Smartphone on a kitchen counter showing several missed call notifications, a technician's tools and work gloves beside it, soft evening light",
        "caption": "Two out of three emergency calls go unanswered. Every missed call on that screen was a job — and the homeowner has already dialled the next number."
      },
      {
        "after": "deliverables",
        "src": "/images/services/trusted-tradesman-funnel-technician.jpg",
        "alt": "Professional technician in uniform and shoe covers servicing a home furnace in a tidy utility room, toolbox open beside him, bright clean light",
        "caption": "The work itself is the proof. A tidy van, shoe covers at the door and a job done properly — that is what turns one emergency call into a customer for years."
      }
    ]
  }  ,
  {
    "audiences": [
      "Muslim-owned residential cleaning companies in US, UK and Canadian diaspora cities — Houston, Dearborn and Detroit, Chicago, New Jersey and New York, Dallas, London, Birmingham and Toronto — whose bookings still come from referrals and word of mouth",
      "Companies already working in Muslim areas that win cleans on reputation but are invisible on Google when a family searches for a Muslim cleaning service near me or a halal cleaning service near me",
      "Owner-operator teams offering weekly and biweekly recurring cleans, deep cleans, move-in and move-out cleans and post-renovation cleans, who lose work to slow replies and to shared leads",
      "Small cleaning companies losing bookings to lead platforms, where the same inquiry is sold to several companies and the fastest reply wins"
    ],
    "deliverables": [
      "Local SEO and Google Business Profile optimisation, so 'Muslim cleaning service near me', 'halal cleaning service near me' and 'women only cleaning service near me' find your business first in your city, with your real service area, hours and reviews shown plainly",
      "Faith-aware landing pages — female-only cleaning team option, prayer-area cleaning with tahara in mind, halal cleaning products free of alcohol and pork-derived ingredients, a dedicated no-pet vacuum and equipment, shoe covers, and prayer-time respect — in your own wording, approved by you before anything goes live",
      "An online and WhatsApp booking and recurring-plan funnel: a family can book a one-off deep clean or a weekly or biweekly plan in a few taps, with a clear price and a clear statement of what happens next",
      "Seasonal deep-clean pages — holiday deep cleans before guests arrive in November and December, and pre-Ramadan deep cleans before Ramadan — that catch the two biggest booking waves of the year",
      "Trust-building short videos — team introductions, a prayer-corner cleaning demo, and before-and-after footage of the work — never filming a family's private spaces without written consent",
      "A free cleaning visibility audit first: what a Muslim family finds when they search for a cleaning service in your city today, and how many bookings you are likely losing",
      "A short monthly report: inquiries received, cleans booked, recurring plans sold, and where they came from"
    ],
    "extraImages": [
      {
        "after": "problem",
        "alt": "Woman cleaner in hijab and gloves carefully dusting a wooden shelf in a home prayer corner, a folded prayer mat, prayer beads and a carved wooden Quran stand arranged with care",
        "caption": "The prayer corner is where trust is decided. A team that cleans it with tahara in mind — and says so plainly on the page — is the team the family books.",
        "src": "/images/services/faith-aware-home-cleaning-funnel-prayer-corner.jpg"
      },
      {
        "after": "deliverables",
        "alt": "Friendly professional cleaner in hijab, modest dress and apron carrying a tidy cleaning caddy with spray bottles and cloths, standing at the front door of a bright family home in the morning sun",
        "caption": "A booked clean starts at the front door: a named team member, on time, with her own products — that is what turns one deep clean into a customer every two weeks.",
        "src": "/images/services/faith-aware-home-cleaning-funnel-arrival.jpg"
      }
    ],
    "faqs": [
      {
        "a": "No — never. We do no cleaning of any kind. We build the funnel that brings you qualified booking inquiries from Muslim families. The cleaning itself, your team, your products and your prices stay entirely with you and your company.",
        "q": "Do you do the cleaning yourselves?"
      },
      {
        "a": "No, and you should distrust any agency that does. Response times and prices are yours alone — they depend on your schedule, your team and your market, things no agency controls. What we promise is the work that earns the booking: pages families trust, a profile they can find, and replies that arrive fast.",
        "q": "Do you guarantee response times or prices?"
      },
      {
        "a": "Yes — the female-only team option is one of the first things on the page, in your own wording. Many Muslim families will only book a company that offers it, and a page that states it plainly wins the booking from a listing that says nothing about who is coming into the home.",
        "q": "Can families ask for a female-only team?"
      },
      {
        "a": "Never without the family's written consent — and we prefer never to film private spaces at all. Our videos show team introductions, the prayer-corner cleaning demo and before-and-after footage of the work itself, not the family's rooms or the people living there.",
        "q": "Will you film inside our customers' homes?"
      },
      {
        "a": "It is free. We check what a Muslim family finds when they search for a cleaning service in your city today, how your profile compares with the companies Google shows instead of you, and how many bookings you are likely losing. You see the facts first, and then decide whether the funnel is worth building.",
        "q": "What is the cleaning visibility audit, and what does it cost?"
      }
    ],
    "image": "/images/services/faith-aware-home-cleaning-funnel-hero.jpg",
    "imageAlt": "Two professional Muslim women cleaners in hijab, modest dress and aprons cleaning a bright family living room, one wiping a table and one vacuuming a rug, a folded prayer mat and wooden Quran stand in the background",
    "imageCaption": "The booking is won before the clean starts: a family that can see a trusted, professional team — and reach them on the first message — books the slot.",
    "isNew": true,
    "name": "Faith-Aware Home Cleaning Booking Funnel",
    "priceLabel": "$1,000–$2,000 build + $399–$699/mo",
    "priceNote": "The one-time funnel build is $1,000–$2,000, plus a $399–$699 monthly booking retainer. Start with the free cleaning visibility audit, see where you stand, and decide with the facts in front of you.",
    "problem": [
      "It is a Thursday evening in Houston and guests are coming for the weekend. A mother looks at the kitchen, the bathrooms and the prayer corner, and knows the house needs a proper clean before Saturday — and she knows she does not have the hours to do it herself. She picks up her phone and searches for a Muslim cleaning service near her. She messages the first company on the list. No reply. She messages the second. An automated reply, then silence. The third answers within minutes, offers a female-only team, explains the prayer-area cleaning and the halal products plainly, and books a Friday slot. The first two companies never knew she existed — and by the time they reply, the clean is already booked, and the family will remember the name of the company that answered.",
      "The arithmetic makes every slow reply expensive. A typical recurring clean costs about $120 to $200 a visit, and a family books every two weeks — so one new recurring client is worth roughly $3,000 to $5,000 a year. Two or three new recurring clients cover a whole year of a marketing retainer. And there is a second problem on top of the slow replies: trust. A Muslim family is inviting strangers into their home, often when the women of the house are alone there. They want to know who is coming, whether the team is female-only, whether the prayer area will be cleaned with tahara in mind, whether the products are halal, whether a dedicated no-pet vacuum is used, and whether prayer times will be respected. A cleaning company that cannot answer those questions before the visit never gets the chance to prove its work."
    ],
    "process": [
      {
        "text": "We search the way a busy family searches — 'Muslim cleaning service near me', 'halal cleaning service near me' plus your city — and report what they find: your profile, your pages, your reviews, and the companies Google shows instead of you. We also show you what the slow replies are costing you, in plain numbers.",
        "title": "Cleaning visibility audit"
      },
      {
        "text": "Profile, faith-aware landing pages, the online and WhatsApp booking funnel, the recurring-plan pages, the seasonal deep-clean pages and the trust-building videos, built with your approved wording. We never do any cleaning, never set your prices, and never write a claim about your team, your products or your work that you have not approved.",
        "title": "We build the funnel"
      },
      {
        "text": "Inquiries and bookings arrive organised, with follow-up handled for you. Each month's report shows what came in and where it came from, so you can judge the funnel on your own recurring clients growing.",
        "title": "Bookings reach you, you clean them"
      }
    ],
    "proof": "The market is the proof: the US residential maid-services market is about $17.2 billion in 2025, forecast to grow about 5.5 percent in 2026, and 16 percent of US households now pay for cleaning, double the 8 percent of 2012. Residential cleaning is the fastest-growing segment of the whole cleaning industry at about 8.2 percent a year, and the global cleaning services market is about $470 to $482 billion in 2026, forecast to reach about $859 billion by 2034. Against that demand, the Muslim side of the market is wide open: Halal Maids in Houston is already marketing a prayer area cleaned with pakeezgi and a dedicated NOPET vacuum, and a London guide calls the Muslim housekeeping service a fairly recent trend, with families searching for tahara, modesty and same-gender teams — yet no Muslim-specific cleaning marketing specialist exists. One recurring client at $120 to $200 a visit, every two weeks, is worth roughly $3,000 to $5,000 a year, so two or three new recurring clients cover a whole year of the retainer. We start with a free cleaning visibility audit, so you see exactly what a family finds today before deciding anything.",
    "related": [
      "halal-local-seo",
      "gbp-fix-review-system"
    ],
    "short": "Done-for-you booking funnel for Muslim-owned residential cleaning companies — local SEO, Google Business Profile, faith-aware landing pages and a WhatsApp booking system that turns 'Muslim cleaning service near me' searches into recurring weekly and biweekly cleans.",
    "slug": "faith-aware-home-cleaning-funnel"
  }  ,
  {
    "audiences": [
      "Women-only driving schools and female driving instructors in UK, US and Canadian diaspora cities — London, Birmingham, Manchester, Bradford, New York and New Jersey, Houston, Dearborn and Michigan, Chicago, Toronto and Mississauga — whose bookings still come from referrals and word of mouth",
      "Solo female instructors (UK: DVSA-approved ADIs) who teach Muslim women learners and lose work to slow replies and to shared leads, while larger schools take the bookings",
      "Small ladies' driving schools offering weekly lessons and intensive courses, whose websites and Google presence are too weak for learners to find them",
      "Driving schools that already serve Muslim women learners but say nothing about it on their pages, so the learners searching for a female instructor never find them"
    ],
    "deliverables": [
      "Local SEO and Google Business Profile optimisation, so 'female driving instructor near me', 'ladies driving school near me' and 'Muslim female driving instructor' find your school first in your city, with your real service area, hours and reviews shown plainly",
      "Privacy-first landing pages — female instructor guarantee, hijab-friendly lessons, home pick-up and drop-off, flexible timings, prayer-break respect, and an Urdu or Arabic-speaking instructor option — in your own wording, approved by you before anything goes live",
      "A lesson-booking and intensive-course funnel: a learner can book a first lesson or a full intensive course in a few taps, with a clear price and a clear statement of what happens next",
      "Test-slot and backlog pages — practical test waiting times in your area, how intensive courses work, and what to expect at each stage — that catch learners while the UK test backlog is at its peak",
      "Trust-building short videos — a 30-second instructor introduction, a car tour, and confidence-building tips — never filming a learner, with or without consent",
      "A free booking visibility audit first: what a Muslim woman finds when she searches for a female driving instructor in your city today, and how many bookings you are likely losing",
      "A short monthly report: inquiries received, lessons booked, intensive courses sold, and where they came from"
    ],
    "extraImages": [
      {
        "after": "problem",
        "alt": "Muslim woman learner in hijab in the driver's seat of a modern car, a female driving instructor in hijab beside her pointing encouragingly at the dashboard, both calm and smiling",
        "caption": "The first lesson is a trust decision, not a price decision. A learner who sees a female instructor beside her — patient, professional, in her own language — relaxes and learns.",
        "src": "/images/services/she-drives-booking-funnel-learner-lesson.jpg"
      },
      {
        "after": "deliverables",
        "alt": "Inside a clean modern driving-school car, a learner's hands on the steering wheel while the instructor points to the dashboard controls, a lesson checklist on a clipboard on the passenger seat",
        "caption": "The car is the classroom. A tidy dual-controlled car, a calm instructor and a clear plan for the lesson — that is what turns one trial lesson into forty-five hours of bookings.",
        "src": "/images/services/she-drives-booking-funnel-car-interior.jpg"
      }
    ],
    "faqs": [
      {
        "a": "No — never. We do no driving instruction of any kind. We build the funnel that brings you qualified lesson bookings from women learners. The teaching itself, your licence, your rates and your lesson policy stay entirely with you and your school.",
        "q": "Do you teach driving yourselves?"
      },
      {
        "a": "No, and you should distrust any agency that does. A test pass depends on the learner, the test and the day — things no agency controls. What we promise is the work that earns the booking: pages learners trust, a profile they can find, and replies that arrive fast.",
        "q": "Do you guarantee test passes?"
      },
      {
        "a": "Never — not even with consent. Our videos show instructor introductions, car tours and confidence-building tips, never a learner in a lesson. A learner's privacy is absolute, and a school that protects it is a school women recommend.",
        "q": "Will you film our learners?"
      },
      {
        "a": "Yes — a solo instructor is a common starting point. The funnel is built around your real capacity: the privacy-first pages, the booking funnel and the follow-up all work whether you teach ten learners a week or forty. A solo instructor who answers first beats a large school that does not answer at all.",
        "q": "We are a solo instructor — can this still work?"
      },
      {
        "a": "It is free. We check what a Muslim woman finds when she searches for a female driving instructor in your city today, how your profile compares with the schools Google shows instead of you, and how many bookings you are likely losing. You see the facts first, and then decide whether the funnel is worth building.",
        "q": "What is the booking visibility audit, and what does it cost?"
      }
    ],
    "image": "/images/services/she-drives-booking-funnel-hero.jpg",
    "imageAlt": "Friendly Muslim woman driving instructor in hijab and modest dress smiling beside a clean white car with a red L learner plate, holding the car keys, on a bright suburban street",
    "imageCaption": "The booking is won before the first lesson: a learner who can see a friendly female instructor — and reach her on the first message — books the slot.",
    "isNew": true,
    "name": "She Drives Booking Funnel",
    "priceLabel": "$1,000–$2,000 build + $399–$699/mo",
    "priceNote": "The one-time funnel build is $1,000–$2,000, plus a $399–$699 monthly booking retainer. Start with the free booking visibility audit, see where you stand, and decide with the facts in front of you.",
    "problem": [
      "It is a Tuesday evening in Birmingham and a young mother has finally decided to learn to drive. She has put it off for two years — not because she does not want to drive, but because the thought of sitting in a closed car for an hour with a strange man is the one thing stopping her. She picks up her phone and searches for a female driving instructor near her. She messages the first school on the list. No reply. She messages the second. An automated reply, then silence. The third answers within minutes, guarantees a female instructor, explains the home pick-up and the prayer-break respect plainly, and books a first lesson for Thursday. The first two schools never knew she existed — and by the time they reply, the lesson is already booked, and she will tell her sisters and her friends the name of the school that answered.",
      "The arithmetic makes every slow reply expensive. In the UK a single learner is worth £1,400 to £2,800 to a school — about 45 hours of lessons at £35 to £45 an hour — so one new learner covers a whole year of a marketing retainer several times over. And there is a second problem on top of the slow replies: trust. A Muslim woman is spending hours alone in a closed car with her instructor. She wants to know that the instructor is a woman, that she can wear her hijab comfortably, that she will be picked up from home, that prayer breaks will be respected, and that she can ask for an Urdu or Arabic-speaking instructor. A driving school that cannot answer those questions before the first lesson never gets the chance to prove its teaching."
    ],
    "process": [
      {
        "text": "We search the way a learner searches — 'female driving instructor near me', 'ladies driving school near me' plus your city — and report what she finds: your profile, your pages, your reviews, and the schools Google shows instead of you. We also show you what the slow replies are costing you, in plain numbers.",
        "title": "Booking visibility audit"
      },
      {
        "text": "Profile, privacy-first landing pages, the lesson and intensive-course booking funnel, the test-slot pages and the trust-building videos, built with your approved wording. We never teach driving, never set your prices, and never write a claim about your licence or your teaching that you have not approved.",
        "title": "We build the funnel"
      },
      {
        "text": "Inquiries and lesson bookings arrive organised, with follow-up handled for you. Each month's report shows what came in and where it came from, so you can judge the funnel on your own diary filling up.",
        "title": "Bookings reach you, you teach them"
      }
    ],
    "proof": "The market is the proof: the UK practical driving test backlog is at its peak — the DVSA's July 2026 data puts the median wait at 11.1 weeks, with some centres at 24 weeks or more and London at 20 to 22 weeks — and the DVSA took a record 2.169 million tests in 2025–26 yet still does not expect to meet its 7-week target before the end of 2027. Learners are waiting months, and lesson demand is structural, not seasonal. Against that demand, the women-only side of the market is wide open: Salam Driving School in London opened in 2019 because Muslim women — especially hijab and niqab wearers — needed female instructors, Abbies Driving School in Newham runs on Muslim female instructors, a 'She Drives' women-only flyer went viral with 410 likes and 150 comments of women tagging their friends, and Lahore's government opened 10 female-only driving schools in 2026 — yet no marketing agency specialises in bringing bookings to these schools. One UK learner at £1,400 to £2,800 is worth several years of the retainer. We start with a free booking visibility audit, so you see exactly what a learner finds today before deciding anything.",
    "related": [
      "halal-local-seo",
      "gbp-fix-review-system"
    ],
    "short": "Done-for-you booking funnel for women-only driving schools and female driving instructors — local SEO, Google Business Profile, privacy-first landing pages and a lesson-booking system that turns 'female driving instructor near me' searches into booked lessons and intensive courses.",
    "slug": "she-drives-booking-funnel"
  }  ,
  {
    "audiences": [
      "Muslim-friendly banquet halls and wedding venues in the US, UK and Canada — nikah and walima halls for 100 to 1,000 guests — whose dates still fill through referrals and masjid word of mouth",
      "Single-owner venues in diaspora cities — Dearborn, Houston, Chicago, New Jersey and New York, Dallas, London, Birmingham, Toronto and Mississauga — with no marketing team and a website that shows no dates, no capacity and no way to book a tour",
      "Venues that already welcome Muslim families — alcohol-free, prayer room, halal catering — but say almost none of it on Google, so the families searching for a halal venue never find them",
      "Venues preparing for the wave right now: engagement season runs November to February, December is the busiest proposal month, and the bulk of venue bookings land January to April"
    ],
    "deliverables": [
      "Local SEO and Google Business Profile optimisation, so 'Muslim wedding venue near me', 'halal banquet hall near me' and 'Islamic wedding hall near me' find your venue first in your city, with your real capacity, dates and reviews shown plainly",
      "Faith-aware landing pages — alcohol-free policy, prayer room and wudu facilities, separate seating option, halal catering in-house or external caterer welcome, dry-hire flexibility, and multi-day nikah plus walima packages — in your own wording, approved by you before anything goes live",
      "A tour-booking and date-hold funnel: a family can see your capacity and date availability, book a tour in a few taps, and hold a date while they decide — because the venue that gives the first tour and holds the date wins the booking",
      "An availability calendar that shows which dates are open for 100 to 1,000 guests, so families stop asking and start booking, and your diary stops filling by phone tag",
      "Cinematic venue tour videos — an empty-hall walkthrough, the stage and ballroom, the prayer room — never filming a couple or a guest, ever",
      "A free venue visibility audit first: what a Muslim family finds when they search for a halal wedding venue in your city today, and how many tour bookings you are likely losing",
      "A short monthly report: tours booked, dates held, bookings won, and where they came from"
    ],
    "extraImages": [
      {
        "after": "problem",
        "alt": "Muslim mother wearing a hijab at home in the evening searching for a wedding venue on her smartphone, a wedding invitation and a notebook with venue notes beside her, a laptop showing banquet hall photos on the coffee table",
        "caption": "The search happens at home, in the evening, usually while comparing five to ten venues at once. The venue that answers first and books the tour wins the date.",
        "src": "/images/services/halal-venue-booking-funnel-search.jpg"
      },
      {
        "after": "deliverables",
        "alt": "Elegant empty wedding venue ballroom seen through open double doors, white chairs along a flower-lined aisle, a floral stage with drapes, and a prayer room door visible at the side",
        "caption": "The tour is the product being sold. When a family can walk the empty hall, see the stage, the prayer room and the seating — before the event — the date stops being a price comparison.",
        "src": "/images/services/halal-venue-booking-funnel-tour.jpg"
      }
    ],
    "faqs": [
      {
        "a": "No — never. We do not run a venue, manage weddings, or take a booking on your behalf. We build the funnel that brings you qualified tour bookings and date-holds from Muslim families. The hall, the dates, the capacity and every claim about them stay entirely with you and your venue.",
        "q": "Do you run the venue or manage weddings yourselves?"
      },
      {
        "a": "No, and you should distrust any agency that does. A date depends on your calendar and your capacity, and a booking depends on the family, the date and the price — things no agency controls. What we promise is the work that earns tours: pages families trust, a profile they can find, and replies that arrive fast.",
        "q": "Do you guarantee dates or bookings?"
      },
      {
        "a": "Never — not even with consent. Our videos show empty-hall walkthroughs, the stage and ballroom, and the prayer room, never a couple or a guest at an event. A family's wedding day is private, and a venue that protects it is a venue families recommend.",
        "q": "Will you film or photograph our couples or guests?"
      },
      {
        "a": "Yes — most Muslim-friendly venues are single-owner small businesses, and that is exactly who this funnel is built for. The pages, the tour offer and the follow-up all work whether your hall seats a hundred guests or a thousand. A small venue that answers fast beats a large hall that does not answer at all.",
        "q": "We are a small single-owner hall — can this still work?"
      },
      {
        "a": "It is free. We check what a Muslim family finds when they search for a halal wedding venue in your city today, how your profile compares with the venues Google shows instead of you, and how many tour bookings you are likely losing. You see the facts first, and then decide whether the funnel is worth building.",
        "q": "What is the venue visibility audit, and what does it cost?"
      }
    ],
    "image": "/images/services/halal-venue-booking-funnel-hero.jpg",
    "imageAlt": "Elegant empty Muslim-friendly wedding banquet hall with a decorated stage, white and gold draped ceiling, warm chandeliers, round tables with white linen and floral centrepieces, no people",
    "imageCaption": "The booking is won at the tour, not on a directory listing: a family that can see the hall, the capacity and the date stops comparing venues.",
    "isNew": true,
    "name": "Halal Venue Booking Funnel",
    "priceLabel": "$1,000–$2,000 build + $499–$799/mo",
    "priceNote": "The one-time funnel build is $1,000–$2,000, plus a $499–$799 monthly booking retainer. Start with the free venue visibility audit, see where you stand, and decide with the facts in front of you.",
    "problem": [
      "A mother in Dearborn is planning her daughter's nikah and walima for four hundred guests. She searches 'Muslim wedding venue near me' on her phone and opens five halls in one evening. Four of them have the same thin website: a phone number, a few photos, and nothing that tells her whether the hall is alcohol-free, whether there is a prayer room, whether halal catering is welcome, whether the hall seats four hundred, or which dates are still open. She sends a message to all five. One answers the next morning with a tour time and a date-hold offer. The other four answer two days later — or never. By the end of the week she has walked the hall that replied first, held the date, and booked the venue there. The hall with the better ballroom never knew she existed, because she could not find it, could not trust what she found, or could not book a tour without a phone call.",
      "The arithmetic makes the invisibility expensive. The venue is the biggest line in a wedding budget — 24 to 40 percent of it — and the average venue costs $12,200 to $12,900 (The Knot 2026 Real Weddings Study, 10,474 couples). One venue booking is $6,000 to $12,000 or more in rental alone, so a single new booking covers a whole year of a marketing retainer several times over. The market itself is growing: US wedding services were about $66 billion in 2025, forecast to reach about $95.35 billion by 2030 at 6.8 percent a year. Yet about 35,829 venues in the US are mostly single-owner small businesses — 71.8 percent of them — with no marketing team, thin websites, and no tour funnel. No Muslim-specific venue-marketing specialist serves them; generic venue agencies chase the big hotel chains, and a single-owner Muslim banquet hall is too small for them to bother with. So the gap stays open, and the timing is unforgiving: 35 to 50 percent of proposals happen between November and February, December is the busiest month at about 19 percent, and the bulk of venue bookings land January to April — families engaged this winter are researching venues right now."
    ],
    "process": [
      {
        "text": "We search the way a family searches — 'Muslim wedding venue near me', 'halal banquet hall near me' plus your city — and report what they find: your profile, your pages, your capacity and date offer, and the venues Google shows instead of you. We also show you what the slow replies are costing you, in plain numbers.",
        "title": "Venue visibility audit"
      },
      {
        "text": "Profile, faith-aware landing pages, the tour-booking and date-hold funnel, the availability calendar and the cinematic venue tour videos, built with your approved wording. We never run a venue, never set your prices, and never write a claim about your capacity, your dates or your faith features that you have not approved.",
        "title": "We build the funnel"
      },
      {
        "text": "Tour bookings and date-holds arrive organised, with follow-up handled for you. Each month's report shows what came in and where it came from, so you can judge the funnel on your own dates filling up.",
        "title": "Families reach you, you host the weddings"
      }
    ],
    "proof": "The market is the proof: a US wedding services market of about $66 billion in 2025 growing to about $95.35 billion by 2030, the venue taking 24 to 40 percent of the budget at an average $12,200 to $12,900 — against a $499 to $799 monthly retainer. One booking at $6,000 to $12,000 or more in rental alone covers a whole year of the funnel, and the timing is a season, not a hope: 35 to 50 percent of proposals happen November to February, December is the busiest month, and the bulk of venue bookings land January to April. The demand is already visible in real venues: Froyle Park near London, a Muslim weddings specialist for 300 guests; Meridian Grand in North London, 800 guests with in-house halal catering; Prested Hall in Essex, a nikah venue with a prayer room and dry hire; Vibe Venue in Dearborn Heights, 100 percent halal with no alcohol; Matrimony Manor in London, 1,000 capacity and Shariah-conscious; Grand Cinnamon in Toronto and Scarborough with halal catering — yet none of them has a Muslim-specific funnel bringing them tour bookings. We start with a free venue visibility audit, so you see exactly what a family finds today before deciding anything.",
    "related": [
      "halal-local-seo",
      "gbp-fix-review-system"
    ],
    "short": "Done-for-you tour and date-hold funnel for Muslim-friendly banquet halls and wedding venues — local SEO, Google Business Profile, faith-aware landing pages, an availability calendar and cinematic venue tour videos that turn searches into booked tours and held dates.",
    "slug": "halal-venue-booking-funnel"
  }  ,
  {
    "audiences": [
      "Small Muslim-owned halal pet food brands in the US, UK and Canada — HMC-certified dry, wet and raw food and treats sold on Shopify, Amazon and TikTok Shop — whose trial orders still come from a founder's own Instagram and an Amazon listing",
      "UK brands already on the shelf — in Morrisons stores or independent pet shops — whose subscription base is still tiny because nobody has built them a trial-to-subscriber funnel",
      "US and Canadian brands where halal pet food barely exists yet, and where the first brand with a proper funnel wins the category before the giants arrive",
      "Brands about to launch a new line — dog food after cat food, wet food after dry, treats after meals — and needing each launch to land with subscribers, not just a post"
    ],
    "deliverables": [
      "Search and Google Business Profile optimisation, so 'halal pet food', 'halal cat food' and 'halal dog food' find your brand first in your city and country, with your certification and your trial offer shown plainly",
      "Trial-box landing pages with a feeding-plan quiz — the pet's weight and age decide the plan — so a first-time buyer can try a small box at a trial price instead of committing to a full bag they have not tested",
      "A Subscribe & Save funnel that turns the trial into a monthly refill: the right bag, the right size, arriving before the last one runs out, with pause and skip always one tap away",
      "An email and WhatsApp retention flow — refill reminders, subscription pause and skip help, and review requests — so subscribers stay because the service is easy, not because cancelling is hard",
      "Twelve pet Shorts and Reels a month — the pet eating, the trial box being opened, the founder's story, what is in the bag and why — because the pet is the star and pet content is the most shared content on the internet",
      "A free pet-brand visibility audit first, plus a free 30-second demo Reel of your hero product with a pet and a trial box, so you see the quality before spending anything",
      "A short monthly report: trial orders, subscribers gained, subscribers kept, and where they came from"
    ],
    "extraImages": [
      {
        "after": "problem",
        "alt": "Open pet food trial subscription box on a wooden table with dry food bags, treat pouches, a 7-day feeding plan card and a measuring scoop, a curious tabby cat sniffing the box edge",
        "caption": "The trial box is the moment a stranger becomes a customer. A small box, a clear feeding plan, and a pet that finishes the bowl — that is what turns a search into a subscription.",
        "src": "/images/services/halal-pet-food-subscription-funnel-trial.jpg"
      },
      {
        "after": "deliverables",
        "alt": "Laptop on a desk showing a pet feeding-plan quiz asking a dog's weight and age with a build-my-plan button, a bowl of kibble and a happy beagle sitting beside the desk",
        "caption": "The quiz does the selling a product page cannot: it asks about the pet, not the buyer, and answers with a plan sized for that animal. Owners trust a plan made for their pet.",
        "src": "/images/services/halal-pet-food-subscription-funnel-quiz.jpg"
      }
    ],
    "faqs": [
      {
        "a": "No — never. We do not make pet food, sell pet food, or handle a single bag. We build the funnel that brings you qualified trial-box orders and subscriptions from Muslim pet owners. The food, the recipes, the certification and every claim about them stay entirely with you and your brand.",
        "q": "Do you make or sell the pet food yourselves?"
      },
      {
        "a": "No. A subscription depends on your food, your price and the pet finishing the bowl. What we promise is the work that earns trials: pages owners trust, a quiz that fits the pet, and a subscription that is easy to keep. One subscriber is worth about £238 a year, so fifteen to twenty-five new ones cover a whole year of the retainer.",
        "q": "Do you guarantee subscribers or sales?"
      },
      {
        "a": "Never. We make no veterinary, health or nutrition claim of any kind, and we never write a claim about your food that you have not approved in your own wording. Your certification and your ingredients are shown exactly as your certifier and your own labels state them — that wording is the trust, and we do not touch it.",
        "q": "Will you make health or nutrition claims about our food?"
      },
      {
        "a": "Yes — most halal pet brands are founder-run kitchen-table operations, and that is exactly who this funnel is built for. The trial box, the quiz and the twelve Shorts a month all work whether you sell one recipe or ten. A small brand that answers the halal question first beats a big brand that never mentions it.",
        "q": "We are a tiny founder-run brand — can this still work?"
      },
      {
        "a": "It is free. We check what a Muslim pet owner finds when they search for halal pet food in your market today, how your brand compares with the brands Google and Amazon show instead of you, and how many trial orders you are likely losing. We also make a free 30-second demo Reel of your hero product, so you can judge the quality before deciding.",
        "q": "What is the pet-brand visibility audit, and what does it cost?"
      }
    ],
    "image": "/images/services/halal-pet-food-subscription-funnel-hero.jpg",
    "imageAlt": "Happy ginger cat and golden retriever sitting side by side in a bright modern kitchen with a full food bowl and a plain premium pet food bag beside them",
    "imageCaption": "The owner asks one question first — is this food halal for my pet? A brand that answers it plainly, with its certification shown, wins the subscriber before price is ever compared.",
    "isNew": true,
    "name": "Halal Pet Food Subscription Funnel",
    "priceLabel": "$1,000–$2,000 build + $499–$799/mo",
    "priceNote": "The one-time funnel build is $1,000–$2,000, plus a $499–$799 monthly subscription retainer. Start with the free pet-brand visibility audit and a free 30-second demo Reel, see where you stand, and decide with the facts in front of you.",
    "problem": [
      "It is ten o'clock at night in Manchester and a cat owner has just noticed the food bag is nearly empty. Her cat eats only halal food — she has checked every label since she got him — so she searches 'halal cat food' on her phone. She finds an Amazon listing with a long name and no clear answer about certification, a big-brand page that never mentions halal at all, and one small brand whose Instagram looks lovely but whose website has no trial box, no feeding plan, and no way to subscribe. She adds the Amazon bag to her basket because it is the only option with a buy button — and the small halal brand she would have preferred never knew she existed, because she could not find it, could not trust what she found, or could not try it without buying a full bag first.",
      "The arithmetic makes the invisibility expensive. A Hurayra bag costs £22 and a subscription £19.80 a month, so one subscriber is worth about £238 a year — which means fifteen to twenty-five new subscribers cover a whole year of a marketing retainer. The market itself is growing about twice as fast as ordinary pet food: the global halal pet food market was about $2.5 billion in 2025, growing at about 7.8 percent a year, with the halal segment growing near 14 percent a year against about 6 percent for pet food in general. Nestlé Purina and Mars have already launched halal lines, and in the UK small brands are scaling now — Hurayra of Leeds launched the UK's first HMC-certified halal cat food and has been stocked in Morrisons stores since September 2025, Maya Halal Pet Food of Manchester sells the world's first HMC-certified wet, raw food and treats, and Healthy Pets UK sells halal-certified dog food. There are more than 600,000 Muslim pet owners in the UK alone, and in the US and Canada halal pet food barely exists — yet almost none of these brands has a subscription funnel bringing them subscribers. The demand is already searching; the funnel is what is missing."
    ],
    "process": [
      {
        "text": "We search the way a Muslim pet owner searches — 'halal pet food', 'halal cat food', 'halal dog food' plus your city — and report what they find: your brand, your pages, your certification story, and the brands Google and Amazon show instead of you. We also show you what the missing trial box is costing you, in plain numbers, and we make you a free 30-second demo Reel of your hero product so you can judge our work before deciding anything.",
        "title": "Pet-brand visibility audit"
      },
      {
        "text": "Search and profile, the trial-box landing pages, the feeding-plan quiz, the Subscribe & Save funnel, the retention flow and the twelve pet Shorts a month, built with your approved wording. We never make or sell pet food, never set your prices, and never write a veterinary, health or nutrition claim — your certification and ingredients are shown in your own wording, exactly as your certifier states them.",
        "title": "We build the funnel"
      },
      {
        "text": "Trial orders and subscriptions arrive organised, with follow-up handled for you. Each month's report shows what came in and where it came from, so you can judge the funnel on your own subscriber count growing.",
        "title": "Trial orders reach you, you feed the pets"
      }
    ],
    "proof": "The market is the proof: a global halal pet food market of about $2.5 billion in 2025, growing at about 7.8 percent a year — and the halal segment growing near 14 percent a year, about twice the pace of ordinary pet food. The giants have already noticed: Nestlé Purina and Mars have launched halal lines, which is what happens just before a category goes mainstream. The live proof is in the UK: Hurayra of Leeds launched the UK's first HMC-certified halal cat food and has been stocked in Morrisons stores since September 2025, at £22 a bag, £19.80 a month on subscription and £13.50 for a trial pack; Maya Halal Pet Food of Manchester sells HMC-certified wet, raw food and treats; Healthy Pets UK sells halal-certified dog food — yet none of them has a Muslim-specific subscription funnel bringing them trial orders. Against a $499 to $799 monthly retainer, one subscriber is worth about £238 a year, and fifteen to twenty-five new subscribers cover a whole year of the funnel. We start with a free pet-brand visibility audit and a free demo Reel, so you see exactly what a pet owner finds today before deciding anything.",
    "related": [
      "halal-meal-prep-funnel",
      "halal-supplements-funnel"
    ],
    "short": "Done-for-you subscription funnel for halal pet food brands — SEO, trial-box landing pages, a feeding-plan quiz, Subscribe & Save and twelve pet Shorts a month that turn 'halal cat food' searches into monthly subscribers.",
    "slug": "halal-pet-food-subscription-funnel"
  }  ,
  {
    "audiences": [
      "Muslim homeschool curriculum providers in the US, UK and Canada — print curricula like IQRA', Safar and Noorart, live-online programs like Zaid Academy, unit-study providers like Allamah — whose enrollments still come from word of mouth and a Facebook group",
      "New Islamic curriculum entrants launching in 2026 and 2027 — Ihsaan Home Academy's free K–High School guide, the Clear Deen, FAITH and AI RoboVision curricula from ISLA's first Curriculum Palooza — that need their first families, not just a launch post",
      "Established providers whose product is real — Al-Azhar certified teachers, grade-wise lessons, sibling pricing — but whose marketing is nearly zero: a handful of followers and no trial funnel at all",
      "Providers about to open a mid-year intake or a January switch window, when families change curriculum mid-year and the providers that answer first win the family"
    ],
    "deliverables": [
      "Search and local SEO, so 'Muslim homeschool curriculum', 'Islamic homeschool program' and 'Muslim homeschool near me' find your program first in your city and country, with your trial offer and your grade range shown plainly",
      "Grade-wise landing pages with sample lessons, teacher credentials and sibling pricing, so a parent can see exactly what her child will learn before she ever messages you",
      "A parent-inquiry and free trial-class booking funnel — the family books a live trial in one tap, with a reminder before the class — because the provider that books the trial first wins the family",
      "A fast, human reply to every inquiry within minutes, not days, with the trial link already in the first message",
      "Trust-building short videos — sample-lesson clips and teacher intros — made with your approved wording, and children filmed only with written parental consent",
      "A free enrollment visibility audit first, plus a free 30-second demo Reel of one of your sample lessons, so you see the quality before spending anything",
      "A short monthly report: trial classes booked, families enrolled, and where they came from"
    ],
    "extraImages": [
      {
        "after": "problem",
        "alt": "Laptop on a tidy home desk showing a free trial class booking page with a calendar and a 'Book a free trial class' button, a notebook and pencil beside it, a cup of tea",
        "caption": "The trial class is the moment a stranger becomes a family. A parent who can book a free live lesson in one tap — with a clear time and no card required — stops comparing and starts deciding.",
        "src": "/images/services/homeschool-enrollment-funnel-trial.jpg"
      },
      {
        "after": "deliverables",
        "alt": "Neat stack of colourful Islamic homeschool curriculum books and printed lesson sheets on a wooden desk, a small globe and coloured pencils beside them, Arabic alphabet flashcards visible",
        "caption": "The curriculum is the product, and it has to be visible. Grade-wise sample lessons, teacher credentials and sibling pricing on the page — a parent who can see the lessons trusts the program before the first message.",
        "src": "/images/services/homeschool-enrollment-funnel-curriculum.jpg"
      }
    ],
    "faqs": [
      {
        "a": "No — never. We do not make curriculum and we do not teach. We build the funnel that brings you qualified trial bookings and enrollments from Muslim parents. The curriculum, the teachers, the lessons and every claim about them stay entirely with you and your program.",
        "q": "Do you make the curriculum or teach the children yourselves?"
      },
      {
        "a": "No, and you should distrust any agency that does. An enrollment depends on your program, your price and the family — things no agency controls. What we promise is the work that earns trials: pages parents trust, a booking funnel that answers fast, and sample-lesson videos that show the teaching. Three or four new families cover a whole year of the retainer.",
        "q": "Do you guarantee enrollments?"
      },
      {
        "a": "Never — not even with consent for marketing. Our videos show sample lessons and teacher intros, and a child appears only with written parental consent, in a lesson the parents have approved. A family's children are private, and a provider that protects them is a provider parents recommend.",
        "q": "Will you film our students?"
      },
      {
        "a": "Yes — most Muslim homeschool providers are small, often mom- or teacher-run, and that is exactly who this funnel is built for. The grade-wise pages, the trial booking and the demo Reel all work whether you serve twenty families or two hundred. A small provider that answers fast beats a large program that does not answer at all.",
        "q": "We are a tiny mom-run program — can this still work?"
      },
      {
        "a": "It is free. We check what a Muslim parent finds when they search for a homeschool curriculum in your market today, how your program compares with the providers Google shows instead of you, and how many trial bookings you are likely losing. We also make a free 30-second demo Reel of one of your sample lessons, so you can judge the quality before deciding.",
        "q": "What is the enrollment visibility audit, and what does it cost?"
      }
    ],
    "image": "/images/services/homeschool-enrollment-funnel-hero.jpg",
    "imageAlt": "Muslim mother in a hijab sitting beside her young daughter at a small desk, both looking at a laptop showing a colourful Islamic homeschool lesson, open storybooks and a globe on the desk",
    "imageCaption": "The enrollment is won at the trial class, not on a directory listing: a parent who can see a sample lesson, the teacher and the price stops comparing programs.",
    "isNew": true,
    "name": "Homeschool Enrollment Funnel",
    "priceLabel": "$1,000–$2,000 build + $399–$699/mo",
    "priceNote": "The one-time funnel build is $1,000–$2,000, plus a $399–$699 monthly enrollment retainer. Start with the free enrollment visibility audit and a free 30-second demo Reel of one of your sample lessons, see where you stand, and decide with the facts in front of you.",
    "problem": [
      "It is a Sunday evening in Houston and a mother has just decided her daughter will not go back to the same school next term. She has heard about Islamic homeschooling from a friend, so she searches 'Muslim homeschool curriculum' on her phone and opens four providers in one evening. Three of them have the same thin presence: a Facebook page with a few posts, no sample lesson, no teacher names, no price, and no way to book a trial class without sending a message and waiting. One answers the next morning with a free trial class time and a sample lesson link. The other three answer two days later — or never. By the end of the week her daughter has sat in the trial class, liked the teacher, and enrolled. The provider with the better curriculum never knew she existed, because she could not find it, could not trust what she found, or could not book a trial without a phone call.",
      "The arithmetic makes the invisibility expensive. A live program like Zaid Academy charges $40 to $80 a month per student, so one new family with two children is worth about $960 to $1,920 a year to the provider — which means three or four new families cover a whole year of a marketing retainer. Print curriculum sets sell for $80 to $350 each, so every new family is direct revenue twice over. The market itself is at its highest level ever: homeschooled children in the US grew from about 1.7 million in 2016 to more than 3.4 million in 2025–26 — about 6 to 7 percent of school-age children, more than double since 2019 — and in 2025–26, 17 of 22 reporting states were still growing. Yet the Muslim providers serving this wave are tiny and nearly invisible: Zaid Academy has a real product — Al-Azhar certified teachers and more than 200 families — but only 43 followers on Instagram and 390 on Facebook, and new providers are launching right now, from Ihsaan Home Academy's free K–High School curriculum guide in 2027 to the curricula shown at ISLA's first Curriculum Palooza in 2026. No Muslim-specific marketing agency serves them; generic edtech agencies chase the big curriculum brands, and a mom-run Islamic program is too small for them to bother with. So the gap stays open, and the timing is unforgiving: the mid-year switch window in January is weeks away, and parents comparing programs this winter are booking trials now."
    ],
    "process": [
      {
        "text": "We search the way a parent searches — 'Muslim homeschool curriculum', 'Islamic homeschool program' plus your city — and report what they find: your program, your pages, your sample lessons, and the providers Google shows instead of you. We also show you what the slow replies are costing you, in plain numbers, and we make you a free 30-second demo Reel of one of your sample lessons.",
        "title": "Enrollment visibility audit"
      },
      {
        "text": "Search and local pages, the grade-wise landing pages with sample lessons and sibling pricing, the trial-class booking funnel, the fast-reply system and the sample-lesson videos, built with your approved wording. We never make curriculum, never teach, and never write a claim about your program — your lessons, your teachers or your outcomes — that you have not approved.",
        "title": "We build the funnel"
      },
      {
        "text": "Trial bookings and enrollments arrive organised, with follow-up handled for you. Each month's report shows what came in and where it came from, so you can judge the funnel on your own families enrolling.",
        "title": "Families reach you, you teach the children"
      }
    ],
    "proof": "The market is the proof: homeschooled children in the US grew from about 1.7 million in 2016 to more than 3.4 million in 2025–26 — about 6 to 7 percent of school-age children, more than double since 2019 — and the Johns Hopkins Homeschool Hub reported in September 2026 that 17 of 22 reporting states were still growing, with many at their highest numbers ever. The demand is already visible in real providers: Zaid Academy runs a live program with Al-Azhar certified teachers and more than 200 families at $40 to $80 a month per student, yet has only 43 Instagram followers and 390 on Facebook; Ihsaan Home Academy is launching a free K–High School curriculum guide in 2027; ISLA held its first Curriculum Palooza in 2026, launching new Islamic curricula; and Muslimhomeschool.com updated its comparison page on 14 November 2026 because parents are actively comparing right now. Against a $399 to $699 monthly retainer, one new family with two children is worth about $960 to $1,920 a year, so three or four new families cover a whole year of the funnel — and the mid-year switch window in January is weeks away. We start with a free enrollment visibility audit and a free demo Reel, so you see exactly what a parent finds today before deciding anything.",
    "related": [
      "islamic-schools-admissions",
      "quran-academy-enrollment-funnel"
    ],
    "short": "Done-for-you enrollment funnel for Muslim homeschool curriculum providers and online Islamic homeschool programs — SEO, grade-wise landing pages, free trial-class booking and sample-lesson videos that turn parent searches into enrolled families.",
    "slug": "homeschool-enrollment-funnel"
  },
  {
    "audiences": [
      "Small Islamic home decor e-commerce brands in the US, UK and Canada — Shopify and Etsy sellers of calligraphy wall art, lanterns, Ramadan and Eid decor sets, prayer rugs and Islamic gift sets — whose sales still come from an Etsy listing and a founder-run Instagram",
      "Founder-run decor brands that make beautiful products but have no gift-guide pages, no bundle pages and no retention flow, so every sale depends on a customer who already knows their name",
      "Brands launching a Ramadan collection for 2027 that need their funnel live before December, when 'Ramadan decor' searches start rising, not in February when the wave is already passing",
      "Gift-focused decor brands selling nikah, housewarming and Eid gifts, where the buyer is not decorating her own home but choosing a gift for someone else — and needs a gift guide, not a catalogue"
    ],
    "deliverables": [
      "Search and local SEO, so 'Islamic wall art', 'Ramadan decor' and 'Islamic home decor' find your brand first in your city and country, with your gift sets and your Ramadan collection shown plainly",
      "Product and collection landing pages written around the way customers actually shop — by room, by occasion and by gift — with your own products, your own prices and your own photos only",
      "Gift-guide pages — 'Nikah gift', 'Housewarming gift', 'Ramadan decor set' — that answer the buyer's real question, which is what to give, not what to browse",
      "Bundle and gift-set pages that lift the average order, so a $30 wall art sale becomes a $50 to $150 gift set instead",
      "An abandoned-cart and email and WhatsApp retention flow, plus Ramadan and Eid countdown campaigns, so the shopper who left comes back before the season ends",
      "Twelve product Shorts and Reels a month — styling demos showing how a piece looks in a real room, unboxings and gift-set reveals — made with your products and your approved wording",
      "A free decor visibility audit first, plus a free 30-second styling Reel of your hero product, so you see the quality before spending anything",
      "A short monthly report: orders, average order value, and where they came from"
    ],
    "extraImages": [
      {
        "after": "problem",
        "alt": "An open Islamic gift box on a wooden table with a framed Arabic calligraphy art print, a brass lantern and a folded patterned prayer rug beside it, crescent moon fairy lights glowing around them",
        "caption": "The gift set is the product that sells the season: a buyer choosing a nikah or housewarming gift does not want a catalogue — she wants one beautiful box she can trust.",
        "src": "/images/services/islamic-home-decor-sales-funnel-gift-guide.jpg"
      },
      {
        "after": "deliverables",
        "alt": "A wooden mantel and shelf styled for Ramadan at dusk, with glowing crescent moon and star fairy lights, brass lanterns with candles, a framed Arabic calligraphy print and a bowl of dates",
        "caption": "Styling is the selling in decor. A shopper who can see the lantern lit on a mantel at dusk can already picture it in her own home — and that picture is what closes the order.",
        "src": "/images/services/islamic-home-decor-sales-funnel-ramadan-styling.jpg"
      }
    ],
    "faqs": [
      {
        "a": "No — never. We do not make decor and we do not sell decor. We build the funnel that brings you qualified orders and traffic from shoppers searching for Islamic home decor. The products, the prices, the photos and every claim about them stay entirely with you and your brand.",
        "q": "Do you make or sell the decor yourselves?"
      },
      {
        "a": "No, and you should distrust any agency that does. An order depends on your products, your prices and the shopper — things no agency controls. What we promise is the work that earns orders: pages shoppers trust, gift guides that answer the real question, a cart flow that follows up, and styling videos that show the product in a real room. Fifteen to twenty-five extra orders a month cover a whole year of the retainer.",
        "q": "Do you guarantee sales?"
      },
      {
        "a": "Yes — most Islamic decor brands are small, often founder-run Etsy or Shopify shops, and that is exactly who this funnel is built for. The gift-guide pages, the bundle pages and the twelve Shorts a month all work whether you sell five products or fifty. A small brand that answers 'what should I gift?' beats a big homeware store that never mentions Ramadan at all.",
        "q": "We are a tiny Etsy shop — can this still work?"
      },
      {
        "a": "It is free. We check what a shopper finds when she searches for Islamic wall art or Ramadan decor in your market today, how your brand compares with the brands Google, Amazon and Etsy show instead of you, and how many orders you are likely losing. We also make a free 30-second styling Reel of your hero product, so you can judge the quality before deciding.",
        "q": "What is the decor visibility audit, and what does it cost?"
      },
      {
        "a": "Never. Our styling videos are shot with your products in a styled room we set up — no customer home, no customer family, no private space ever filmed. Your products are the stars; the room is a set, and nobody's home is ever on camera.",
        "q": "Will you film inside customers' homes?"
      }
    ],
    "image": "/images/services/islamic-home-decor-sales-funnel-hero.jpg",
    "imageAlt": "Bright elegant living room styled with Islamic home decor, a large framed Arabic calligraphy wall art above a sofa, glowing brass lanterns and a patterned prayer rug draped over an armchair",
    "imageCaption": "The sale is won in the room, not on a listing: a shopper who can see the calligraphy art on a real wall, the lantern lit, the rug in place, stops comparing shops.",
    "isNew": true,
    "name": "Islamic Home Decor Sales Funnel",
    "priceLabel": "$1,000–$2,000 build + $399–$699/mo",
    "priceNote": "The one-time funnel build is $1,000–$2,000, plus a $399–$699 monthly sales retainer. Start with the free decor visibility audit and a free 30-second styling Reel of your hero product, see where you stand, and decide with the facts in front of you.",
    "problem": [
      "It is a December evening in London and a woman is looking for Ramadan decor for her new flat. She searches 'Ramadan decor' on her phone and opens four shops in one evening. Three of them have the same thin presence: an Etsy listing with one flat photo, no gift guide, no bundle, no way to see how the lantern looks lit in a real room, and no reminder when she leaves the cart. One shop answers her real question — a 'Ramadan decor set' page that shows the lantern, the lights and the calligraphy art styled together, with a gift box option and a clear price. She orders the set. The other three never knew she existed, because she could not find them, could not trust what she found, or could not see the product the way it would look in her home.",
      "The arithmetic makes the invisibility expensive. A decor order is about $30 to $80 on average, and a gift bundle about $50 to $150 — which means fifteen to twenty-five extra orders a month cover a whole year of a marketing retainer. The market itself is large and still growing: the Islamic holiday decoration market is projected at about $3.7 billion by 2026, with Ramadan alone driving about 53 percent of consumption spikes, and UK Muslims spend more than £200 million a year on Ramadan preparations, home decoration and lighting included. The demand is already searching: Amazon Trends data shows 'Ramadan Decorations 2026' rising from an average sales count of 8 in October 2025 to 268 in March 2026, Google Trends shows 'Ramadan decor' searches rising from December and peaking in late January, and 'Islamic wall art' search interest reached its peak in February 2026. Yet almost none of these small brands has a sales funnel bringing them orders — they sell through a founder's Instagram and an Etsy listing, while generic homeware stores take the searches. The demand is already searching; the funnel is what is missing."
    ],
    "process": [
      {
        "text": "We search the way a shopper searches — 'Islamic wall art', 'Ramadan decor', 'Islamic home decor' plus your city — and report what they find: your brand, your pages, your gift sets, and the brands Google, Amazon and Etsy show instead of you. We also show you what the missing gift guide is costing you, in plain numbers, and we make you a free 30-second styling Reel of your hero product so you can judge our work before deciding anything.",
        "title": "Decor visibility audit"
      },
      {
        "text": "Search and profile, the product and collection landing pages, the gift-guide and bundle pages, the abandoned-cart and retention flow, the Ramadan and Eid countdown campaigns and the twelve styling Shorts a month, built with your approved wording. We never make or sell decor, never set your prices, and never show another brand's products as if they were yours — your products and your prices, exactly as you state them.",
        "title": "We build the funnel"
      },
      {
        "text": "Orders arrive organised, with follow-up handled for you. Each month's report shows what came in, the average order value, and where it came from, so you can judge the funnel on your own order count growing.",
        "title": "Orders reach you, you ship the decor"
      }
    ],
    "proof": "The market is the proof: an Islamic holiday decoration market of about $3.7 billion projected by 2026, with Ramadan driving about 53 percent of consumption spikes, and UK Muslims spending more than £200 million a year on Ramadan preparations. The demand is measurable in real numbers: Amazon Trends shows 'Ramadan Decorations 2026' rising from an average sales count of 8 in October 2025 to 268 in March 2026, with retail sales volume up about 97 percent month on month in September; Google Trends shows 'Ramadan decor' searches rising from December and peaking in late January 2026, and 'Islamic wall art' reaching peak search interest in February 2026; e-commerce uplift during Ramadan in the UK is about 51 percent, and global Ramadan retail spending is over $66 billion. Against a $399 to $699 monthly retainer, one gift bundle is worth $50 to $150, so fifteen to twenty-five extra orders a month cover a whole year of the funnel. And the timing is a window, not a hope: Ramadan 2027 begins around 8 February 2027, decor searches start rising in December, and the brands setting up their funnel now are the ones that catch the wave. We start with a free decor visibility audit and a free styling Reel, so you see exactly what a shopper finds today before deciding anything.",
    "related": [
      "halal-beauty-sales-funnel",
      "halal-meal-prep-funnel"
    ],
    "short": "Done-for-you sales funnel for Islamic home decor brands — SEO, gift-guide and bundle pages, abandoned-cart and retention flows, Ramadan countdown campaigns and twelve styling Shorts a month that turn 'Ramadan decor' searches into orders.",
    "slug": "islamic-home-decor-sales-funnel"
  }  ,
  {
    "audiences": [
      "Small Muslim-owned halal perfume and attar brands in the US, UK and Canada — Shopify and Etsy sellers of alcohol-free attar oils, oud, musk and discovery sets — whose sales still come from an Etsy listing and a founder-run Instagram",
      "Founder-run fragrance brands that make beautiful scents but have no discovery-set funnel, no gift pages and no retention flow, so every sale depends on a customer who already knows their name",
      "Brands launching a new scent or collection for the November–December gifting peak and Ramadan 2027 that need their funnel live before December, when 'halal perfume' searches surge, not in February when the wave is already passing",
      "Gift-focused fragrance brands selling oud, musk and attar gift sets for Eid, nikah and housewarming, where the buyer is choosing a gift for someone else — and needs a gift guide and a discovery set, not a catalogue"
    ],
    "deliverables": [
      "Search and local SEO, so 'halal perfume', 'alcohol-free attar' and 'oud perfume' find your brand first in your city and country, with your discovery sets and your Ramadan collection shown plainly",
      "Product and collection landing pages written around the way customers actually shop — by scent family, by occasion and by gift — with your own scents, your own prices and your own photos only",
      "Discovery-set funnel pages — sample vial sets that let a shopper try the scent before committing to a full bottle, with the 25–40% full-size conversion path built in",
      "Gift-guide pages — 'Eid gift', 'Nikah gift', 'Oud gift set' — that answer the buyer's real question, which is what to give, not what to browse",
      "Bundle and gift-set pages that lift the average order, so a $30 bottle sale becomes a $50 to $150 gift set instead",
      "An abandoned-cart and email and WhatsApp retention flow, plus Ramadan and Eid gifting campaigns and refill reminders, so the shopper who left comes back before the season ends",
      "Twelve scent-story Shorts and Reels a month — layering demos, unboxings and gifting moments — made with your scents and your approved wording",
      "A free fragrance visibility audit first, plus a free 30-second scent-story Reel of your hero scent, so you see the quality before spending anything",
      "A short monthly report: orders, average order value, and where they came from"
    ],
    "extraImages": [
      {
        "after": "problem",
        "alt": "An open kraft gift box on a light wooden table holding six small glass sample vials of attar perfume oil in amber, rose and golden tones, with a folded scent card beside the box",
        "caption": "The discovery set is the answer to fragrance's hardest problem: nobody can smell a scent through a screen. A sample set lets the shopper try before she commits — and a quarter to two-fifths of them come back for the full bottle.",
        "src": "/images/services/halal-fragrance-sales-funnel-discovery-set.jpg"
      },
      {
        "after": "deliverables",
        "alt": "Hands in modest long sleeves holding a small glass attar perfume bottle up to soft window light, with a wooden tray of oud wood chips and a brass incense burner below",
        "caption": "Fragrance is the most emotional product a Muslim brand sells. A thirty-second scent-story video — the bottle held to the light, the oud on the tray — tells a shopper more than a whole page of notes.",
        "src": "/images/services/halal-fragrance-sales-funnel-scent-story.jpg"
      }
    ],
    "faqs": [
      {
        "a": "No — never. We do not make perfume and we do not sell perfume. We build the funnel that brings you qualified orders and traffic from shoppers searching for halal perfume and alcohol-free attar. The scents, the prices, the photos and every claim about them stay entirely with you and your brand.",
        "q": "Do you make or sell the perfume yourselves?"
      },
      {
        "a": "No, and you should distrust any agency that does. An order depends on your scents, your prices and the shopper — things no agency controls. What we promise is the work that earns orders: pages shoppers trust, discovery sets that answer the real problem, a cart flow that follows up, and scent-story videos that show the fragrance in a real moment. Fifteen to twenty-five extra orders a month cover a whole year of the retainer.",
        "q": "Do you guarantee sales?"
      },
      {
        "a": "Yes — most halal perfume brands are small, often founder-run Etsy or Shopify shops, and that is exactly who this funnel is built for. The discovery-set pages, the gift guides and the twelve Shorts a month all work whether you sell five scents or fifty. A small brand that answers 'can I try it first?' beats a big beauty store that never mentions alcohol-free at all.",
        "q": "We are a tiny Etsy shop — can this still work?"
      },
      {
        "a": "It is free. We check what a shopper finds when she searches for halal perfume or alcohol-free attar in your market today, how your brand compares with the brands Google, Amazon and Etsy show instead of you, and how many orders you are likely losing. We also make a free 30-second scent-story Reel of your hero scent, so you can judge the quality before deciding.",
        "q": "What is the fragrance visibility audit, and what does it cost?"
      },
      {
        "a": "Never. We only ever present your brand's own original scents, in your own words. No 'designer dupe' or counterfeit positioning, ever — that is a boundary written into the funnel, because a brand built on someone else's name collapses the first time a customer compares the two.",
        "q": "Will you copy designer scents or call our attar a dupe of a famous perfume?"
      }
    ],
    "image": "/images/services/halal-fragrance-sales-funnel-hero.jpg",
    "imageAlt": "Amber glass attar perfume oil bottles with gold caps arranged on a warm wooden table beside dark oud wood, dried rose petals and a small brass incense burner with a thin wisp of smoke",
    "imageCaption": "The sale is won before the first spray: a shopper who can see the oud, the amber oil and the brass burner already believes the scent — and that belief is what closes the order.",
    "isNew": true,
    "name": "Halal Fragrance Sales Funnel",
    "priceLabel": "$1,000–$2,000 build + $399–$699/mo",
    "priceNote": "The one-time funnel build is $1,000–$2,000, plus a $399–$699 monthly sales retainer. Start with the free fragrance visibility audit and a free 30-second scent-story Reel of your hero scent, see where you stand, and decide with the facts in front of you.",
    "problem": [
      "It is a November evening in Dearborn and a woman is looking for a gift for her sister's nikah. She searches 'halal perfume gift set' on her phone and opens four shops in one evening. Three of them have the same thin presence: an Etsy listing with one flat photo, no discovery set, no gift guide, no way to know what the scent smells like, and no reminder when she leaves the cart. One shop answers her real question — a discovery set page that lets her try six scents for $15 to $25, with a gift box option and a clear price, and a thirty-second scent-story video showing the oud and the amber oil in the light. She orders the set. The other three never knew she existed, because she could not find them, could not trust what she found, or could not try the scent before committing to a full bottle.",
      "The arithmetic makes the invisibility expensive. A fragrance bottle is about $30 to $80, and a discovery set about $15 to $25 — which means fifteen to twenty-five extra orders a month cover a whole year of a marketing retainer, and discovery sets convert 25 to 40 percent of triers into full-size buyers. The market itself is surging: 'Arabian perfume' interest is up about 63 percent year on year and 'oud perfume' about 20.5 percent, Lattafa went from near-invisible in the US to more than $100 million in Amazon sales in twelve months, and Al Rehab's Choco Musk roll-on sells about 8,000 units a month on Amazon US. Yet almost none of these small halal brands has a sales funnel bringing them orders — they sell through a founder's Instagram and an Etsy listing, while generic beauty agencies chase designer brands and cannot write the alcohol-free, prayer-safe story. The demand is already searching; the funnel is what is missing."
    ],
    "process": [
      {
        "text": "We search the way a shopper searches — 'halal perfume', 'alcohol-free attar', 'oud perfume' plus your city — and report what they find: your brand, your pages, your discovery sets, and the brands Google, Amazon and Etsy show instead of you. We also show you what the missing discovery set is costing you, in plain numbers, and we make you a free 30-second scent-story Reel of your hero scent so you can judge our work before deciding anything.",
        "title": "Fragrance visibility audit"
      },
      {
        "text": "Search and local pages, the product and collection landing pages, the discovery-set and gift-guide pages, the abandoned-cart and retention flow, the Ramadan and Eid gifting campaigns and the twelve scent-story Shorts a month, built with your approved wording. We never make or sell perfume, never set your prices, never call your scents a dupe of a designer perfume, and never show another brand's products as if they were yours — your scents and your prices, exactly as you state them.",
        "title": "We build the funnel"
      },
      {
        "text": "Orders arrive organised, with follow-up handled for you. Each month's report shows what came in, the average order value, and where it came from, so you can judge the funnel on your own order count growing.",
        "title": "Orders reach you, you ship the scent"
      }
    ],
    "proof": "The market is the proof: the attar and perfume oils market is about $764.7 million in 2026 and forecast to reach about $1,449 million by 2036, and the Middle East fragrances market is about $4.8 billion in 2026 growing toward $10.17 billion by 2035. The demand is measurable in real numbers: 'Arabian perfume' interest is up about 63 percent year on year and 'oud perfume' about 20.5 percent; Lattafa reached more than $100 million in Amazon US sales in twelve months with Spate popularity up about 105 percent year on year, about 89 percent of it from TikTok; Al Rehab's Choco Musk roll-on sells about 8,000 units a month on Amazon US, with 50 percent month-on-month growth in July 2026; and halal cosmetics overall are about $60 billion heading past $85 billion by 2030, with Indonesia making halal certification mandatory for cosmetics from October 2026. Against a $399 to $699 monthly retainer, one gift set is worth $50 to $150, so fifteen to twenty-five extra orders a month cover a whole year of the funnel. And the timing is a window, not a hope: November to December is the peak perfume gifting season, then Ramadan 2027 begins around 8 February 2027, and the brands setting up their funnel now are the ones that catch both waves. We start with a free fragrance visibility audit and a free scent-story Reel, so you see exactly what a shopper finds today before deciding anything.",
    "related": [
      "halal-beauty-sales-funnel",
      "islamic-home-decor-sales-funnel"
    ],
    "short": "Done-for-you sales funnel for halal perfume and attar brands — SEO, discovery-set and gift pages, abandoned-cart and retention flows, Ramadan and Eid gifting campaigns and twelve scent-story Shorts a month that turn 'halal perfume' searches into orders.",
    "slug": "halal-fragrance-sales-funnel"
  }  ,
  {
    "audiences": [
      "Solo Muslim wedding photographers in the US, UK and Canada — nikah, mehndi, barat and walima coverage — whose bookings still come from Instagram and referrals, with no page that answers a family's first questions",
      "Small female-led studios offering a female photographer for the ladies' side, segregated coverage and ladies-only sessions, whose strongest selling point is invisible on Google",
      "Photographers who lose inquiries because they reply a day late — families talk to two or three photographers in the same week, and the first fast, clear reply wins the consult",
      "Photographers covering multi-day weddings who need package pages that show the whole nikah-to-walima journey, your availability and a consult booking, not a single price list"
    ],
    "deliverables": [
      "Local SEO and Google Business Profile optimisation, so 'Muslim wedding photographer near me', 'female wedding photographer near me' and 'nikah photographer' find you first in your city, with your real packages, dates and reviews shown plainly",
      "Privacy-first landing pages — a female photographer for the ladies' side, segregated coverage, a private gallery, and discreet coverage during prayer and the signing — written in the family's own language of trust",
      "Multi-day package pages for nikah, mehndi, barat and walima, with your own packages and your own prices only — never a generic price list",
      "An availability and inquiry funnel with a fast response and a consult booking, so the family that finds you at 9pm is talking to you by the next morning, before they have booked your competitor",
      "Portfolio-driven short videos — your photographer intro and a 'how your wedding coverage will work' explainer — made with client photos and video only with written consent",
      "Follow-up for every inquiry that goes quiet, so a family that liked your work but got busy still comes back to book",
      "Engagement-season campaign pages for November to February, when the year's proposals happen and the 2026–27 wedding dates are being booked",
      "A free booking visibility audit first: what a Muslim family finds when they search for a photographer in your city today, and how many bookings you are likely losing",
      "A short monthly report: inquiries, consults booked, and where they came from"
    ],
    "extraImages": [
      {
        "after": "problem",
        "alt": "A female photographer's hands in modest long sleeves holding a professional camera, an elegant wedding venue with warm lights blurred in the background",
        "caption": "For many families the deciding question is simple: is there a female photographer for the ladies' side? A page that answers it plainly wins the inquiry before price is ever discussed.",
        "src": "/images/services/faith-aware-photography-booking-funnel-female-photographer.jpg"
      },
      {
        "after": "deliverables",
        "alt": "A laptop showing a blurred private photo gallery with a lock icon and a professional camera beside it on a wooden desk in warm light",
        "caption": "A wedding's photographs are a lifetime's trust. A private gallery — locked, shared only with the family — is the promise that turns a cautious inquiry into a booked date.",
        "src": "/images/services/faith-aware-photography-booking-funnel-private-gallery.jpg"
      }
    ],
    "faqs": [
      {
        "a": "No — never. We do not take photographs and we do not shoot weddings. We build the funnel that brings qualified booking inquiries to licensed photographers: the pages, the search visibility and the fast-reply inquiry flow. Your packages, your prices and your work stay entirely with you, and a client's photo or video appears anywhere — portfolio included — only with that client's written consent.",
        "q": "Do you do the photography yourselves?"
      },
      {
        "a": "No, and you should distrust any agency that does. A booking depends on your photography, your prices and your availability — things no agency controls. What we promise is the work that earns bookings: pages a family trusts, a fast reply to every inquiry, and a consult in the calendar. One booking at the $3,000 average fee covers a whole year of the retainer several times over.",
        "q": "Do you guarantee bookings?"
      },
      {
        "a": "Never without written consent — that is a boundary written into the funnel, not a preference. Galleries are private and shared only with the family, portfolio videos use only material a client has agreed in writing to share, and coverage stays discreet during prayer and the signing. Families book the photographer they trust with a lifetime of photographs, and protecting those photographs is how that trust is earned.",
        "q": "How do you handle privacy — will our clients' wedding photos appear online?"
      },
      {
        "a": "Yes — this funnel is built for solo photographers and small female-led studios, not big agencies. The local pages, the multi-day package pages and the fast-reply inquiry flow all work whether you shoot eight weddings a year or thirty. A solo photographer who answers a family's real questions — a female photographer, segregated coverage, a private gallery — beats a big studio that never mentions them.",
        "q": "We are a solo photographer — can this still work?"
      },
      {
        "a": "It is free. We search the way a Muslim family searches — 'Muslim wedding photographer near me', 'female wedding photographer near me' and 'nikah photographer' plus your city — and report what they find: your pages, your reviews, and the photographers Google shows instead of you. You also see how many bookings you are likely losing, so you decide with the facts in front of you.",
        "q": "What is the booking visibility audit, and what does it cost?"
      }
    ],
    "image": "/images/services/faith-aware-photography-booking-funnel-hero.jpg",
    "imageAlt": "A female photographer in a hijab holding a professional camera at an elegantly decorated nikah venue with soft lights, draped fabric and floral arrangements",
    "imageCaption": "The booking is won before the first photo: a family that sees a female photographer, a private gallery and segregated coverage already trusts you — and that trust is what closes the booking.",
    "isNew": true,
    "name": "Faith-Aware Photography Booking Funnel",
    "priceLabel": "$1,000–$2,000 build + $399–$699/mo",
    "priceNote": "The one-time funnel build is $1,000–$2,000, plus a $399–$699 monthly booking retainer. Start with the free booking visibility audit, see what a Muslim family finds when they search for a photographer in your city today, and decide with the facts in front of you.",
    "problem": [
      "It is a November evening in Dearborn and a mother is planning her daughter's nikah. She searches 'Muslim wedding photographer near me' on her phone and opens three photographers in one evening. Two of them have the same thin presence: an Instagram grid, a phone number, and nothing that answers her real questions — is there a female photographer for the ladies' side, is segregated coverage possible, will the photographs stay private, and what does a nikah-to-walima package cost? She messages all three. One answers within the hour with a clear consult time. The other two answer the next day — or never. By the end of the week she has met the photographer who replied first, and booked the wedding there. The photographer with the better eye never knew she existed, because she could not find them, could not trust what she found, or could not get an answer without waiting days.",
      "The arithmetic makes the invisibility expensive. American couples averaged $3,000 on a photographer in 2025 — a median of $2,800 and an upper quartile of $4,700, in The Knot's 2026 Real Weddings Study of 10,474 couples, with Zola putting the average at $4,400 — so a single booking covers a whole year of a marketing retainer several times over. The market itself is growing fast: global wedding photography is about $26.92 billion in 2026, forecast to reach about $52.04 billion by 2034 at 8.59 percent a year (Fortune Business Insights). The Muslim side of that demand is already live: Birmingham's Ikonic Media sells segregated and female-photographer coverage, with a five-hour package from £850; Karachi's Moon Light Studio has run for twenty years on its female photographer Kanood Khan, hijab-friendly and ladies-only; and WeddingWala has launched a segregated and female-staff wedding finder. Yet almost no Muslim photographer has a booking funnel — they market on Instagram and referrals while families search Google. And the timing is unforgiving: engagement season runs November to February, and the 2026–27 wedding dates are being booked right now."
    ],
    "process": [
      {
        "text": "We search the way a Muslim family searches — 'Muslim wedding photographer near me', 'female wedding photographer near me' and 'nikah photographer' plus your city — and report what they find: your pages, your reviews, your availability, and the photographers Google shows instead of you. We also show you, in plain numbers, how many bookings the missing pages and the slow replies are likely costing you. The audit is free, and you decide with the facts in front of you.",
        "title": "Booking visibility audit"
      },
      {
        "text": "Local search and Google Business Profile, the privacy-first landing pages, the multi-day nikah-to-walima package pages, the availability and inquiry funnel with fast replies and consult bookings, and the portfolio-driven short videos — built with your approved wording and your own packages and prices. We never do the photography, never set your prices, never show a client's photo or video without written consent, and never give religious rulings — your work and your faith-aware promises, exactly as you state them.",
        "title": "We build the funnel"
      },
      {
        "text": "Bookings arrive organised, with follow-up handled for every inquiry that goes quiet. Each month's report shows what came in, how many consults were booked, and where the inquiries came from, so you can judge the funnel on your own booking calendar filling up.",
        "title": "Inquiries reach you, you shoot the wedding"
      }
    ],
    "proof": "The market is the proof: global wedding photography is about $26.92 billion in 2026, forecast to reach about $52.04 billion by 2034 at 8.59 percent a year (Fortune Business Insights), and American couples averaged $3,000 on a photographer in 2025 — median $2,800, upper quartile $4,700, across 10,474 couples in The Knot's 2026 Real Weddings Study, with Zola's average at $4,400. Against a $399 to $699 monthly retainer, one booking covers a whole year of the funnel several times over. The funnel itself is what separates the busy from the quiet: the industry average is 8 to 12 weddings a year, while the top quartile books 22 to 30, and a typical inquiry-to-booking rate of about 18 percent rises into the high 30s with a repositioned funnel (Advocate Studio) — 'same talent, very different visibility'. And the timing is a window, not a hope: engagement season runs November to February, the 2026–27 dates are booking now, and the photographers setting up their funnel now are the ones who catch this season. We start with a free booking visibility audit, so you see exactly what a Muslim family finds today before deciding anything.",
    "related": [
      "halal-wedding-booking",
      "halal-venue-booking-funnel"
    ],
    "short": "Done-for-you booking funnel for Muslim wedding photographers — local SEO, privacy-first pages and a fast-reply inquiry flow that turn 'Muslim wedding photographer near me' searches into bookings.",
    "slug": "faith-aware-photography-booking-funnel"
  }  ,
  {
    "audiences": [
      "Small Muslim-owned halal baby food brands in the US, UK and Canada — pouches, weaning meals and toddler snacks sold on Shopify, Amazon and Instagram — whose orders still come from a founder's own posts and a marketplace listing",
      "UK brands already on the shelf — For Aisha pouches in the weaning aisle, Baby Likes lamb meals in independent shops — whose subscription base is still tiny because nobody has built them a trial-to-subscriber funnel",
      "US and Canadian brands where halal baby food barely exists yet — Li'l Hala, Bismillah Baby Foods, Tiny Table — and where the first brand with a proper funnel wins the category before the giants arrive",
      "Brands about to launch a new line — toddler snacks after weaning pouches, a 12-month stage after the 6-month stage — and needing each launch to land with subscribers, not just a post"
    ],
    "deliverables": [
      "Search and Google Business Profile optimisation, so 'halal baby food', 'halal baby food near me' and 'halal weaning pouches' find your brand first in your city and country, with your certification and your trial offer shown plainly",
      "Age-stage landing pages — 6 months, 12 months, 24 months — with your certification and ingredients told as a clear story, so a mother can see in seconds that this food fits her child's stage",
      "A trial-box offer that lets a stranger try a small box at a trial price instead of committing to a full subscription they have not tested — the single step that turns a search into a first order",
      "A Subscribe & Save funnel that turns the trial into a monthly delivery: the right pouches, the right stage, arriving before the last box runs out, with pause and skip always one tap away",
      "An email and WhatsApp repeat-purchase flow — subscription reminders, stage-upgrade prompts as the child grows, and review requests — so families stay because the service is easy, not because cancelling is hard",
      "Twelve Shorts and Reels a month — weaning guides, ingredient explainers, the founder's story, unboxing — product and founder only, because a baby's food is a trust product and trust is built on the brand, not on a child's face",
      "A free brand visibility audit first, plus a free 30-second demo Reel of your hero product, so you see the quality before spending anything — and a short monthly report: trial orders, subscribers gained, subscribers kept, and where they came from"
    ],
    "extraImages": [
      {
        "after": "problem",
        "alt": "Open baby food subscription trial box on a wooden table with halal baby food pouches, small jars of puree, plain age-stage cards for 6 months, 12 months and 24 months, and a measuring spoon",
        "caption": "The trial box is the moment a stranger becomes a customer. A small box, a clear age-stage plan, and a pouch the baby finishes — that is what turns a search into a subscription.",
        "src": "/images/services/halal-baby-food-subscription-funnel-trial.jpg"
      },
      {
        "after": "deliverables",
        "alt": "Laptop on a desk showing a baby food plan quiz asking a child's age with 6 months, 12 months and 24 months buttons and a build-my-plan button, baby food pouches and a jar beside it",
        "caption": "The quiz does the selling a product page cannot: it asks about the child, not the buyer, and answers with a plan sized for that age. Mothers trust a plan made for their baby.",
        "src": "/images/services/halal-baby-food-subscription-funnel-quiz.jpg"
      }
    ],
    "faqs": [
      {
        "a": "No — never. We do not make baby food, sell baby food, or handle a single pouch. We build the funnel that brings you qualified trial orders and subscriptions from Muslim mothers. The food, the recipes, the certification and every claim about them stay entirely with you and your brand.",
        "q": "Do you make or sell the baby food yourselves?"
      },
      {
        "a": "No. A subscription depends on your food, your price and the baby finishing the pouch. What we promise is the work that earns trials: pages mothers trust, a trial box that is easy to try, and a subscription that is easy to keep. One subscribing family is worth $60 to $100 a month for two to three years, so two or three new ones cover a year of the retainer.",
        "q": "Do you guarantee subscribers or sales?"
      },
      {
        "a": "Never. We make no nutrition, health or medical claim of any kind, and we never write a claim about your food that you have not approved in your own wording. Your certification and your ingredients are shown exactly as your certifier and your own labels state them, and that wording is the trust, and we do not touch it.",
        "q": "Will you make nutrition or health claims about our food?"
      },
      {
        "a": "Yes, most halal baby food brands are founder-run kitchen-table operations started by parents, and that is exactly who this funnel is built for. The trial box, the age-stage pages and the twelve Shorts a month all work whether you sell three pouches or thirty. A small brand that answers the halal question first beats a big brand that never mentions it.",
        "q": "We are a tiny founder-run brand — can this still work?"
      },
      {
        "a": "It is free. We check what a Muslim mother finds when she searches for halal baby food in your market today, how your brand compares with the brands Google and Amazon show instead of you, and how many trial orders you are likely losing. We also make a free 30-second demo Reel of your hero product, so you can judge the quality before deciding.",
        "q": "What is the brand visibility audit, and what does it cost?"
      }
    ],
    "image": "/images/services/halal-baby-food-subscription-funnel-hero.jpg",
    "imageAlt": "Mother in a hijab spoon-feeding her baby in a high chair in a bright modern kitchen, colourful halal baby food pouches and small jars on the shelf behind them",
    "imageCaption": "The mother asks one question first — is this food halal for my baby? A brand that answers it plainly, with its certification shown, wins the subscriber before price is ever compared.",
    "isNew": true,
    "name": "Halal Baby Food Subscription Funnel",
    "priceLabel": "$1,000–$2,000 build + $399–$699/mo",
    "priceNote": "The one-time funnel build is $1,000–$2,000, plus a $399–$699 monthly subscription retainer. Start with the free brand visibility audit and a free 30-second demo Reel of your hero product, see where you stand, and decide with the facts in front of you.",
    "problem": [
      "It is nine o'clock at night in Houston and a new mother has just started weaning her six-month-old. The high chair is out, the first spoon is ready, and she wants halal baby food — pouches she can trust, no pork, no alcohol, meat that is actually zabiha. She picks up her phone and searches 'halal baby food near me'. She finds a big-brand page that never mentions halal, an Amazon listing with a long name and no clear answer about certification, and one small halal brand whose Instagram looks lovely but whose website has no trial box, no age-stage plan, and no way to subscribe. She adds the Amazon pouch to her basket because it is the only option with a buy button. The small halal brand she would have preferred never knew she existed, because she could not be found, could not be trusted from what she found, or could not be tried without buying a full box first.",
      "The arithmetic makes the invisibility expensive. A subscribing family spends roughly $60 to $100 a month and stays for two to three years, so one subscriber is worth about $1,440 to $3,600 over their lifetime — which means two or three new subscribing families cover a whole year of a marketing retainer. The market behind them is large and still young: the global halal food market was about $2.5 to $3.0 trillion in 2025, heading for $5.7 to $6.4 trillion by 2034, and the global baby food market is about $69.4 billion in 2026 — while halal-organic baby food is its fastest-growing corner, with organic baby food in the Middle East and Africa growing at 9.7 percent a year. Yet no marketing agency specialises in bringing subscribers to halal baby food brands. The brands are real, the mothers are already searching, and the funnel is missing."
    ],
    "process": [
      {
        "text": "We search the way a mother searches — 'halal baby food near me', 'halal weaning pouches' plus your city — and report what she finds: your profile, your pages, your certification story, and the brands Google and Amazon show instead of you. We also show you what the slow or missing replies are costing you, in plain numbers.",
        "title": "Brand visibility audit"
      },
      {
        "text": "Search and profile work, age-stage landing pages, the trial-box offer, the Subscribe & Save funnel and the first twelve Shorts, built with your approved wording. We never make or sell baby food, never write a nutrition claim, and never show a claim about your certification that you have not approved.",
        "title": "We build the funnel"
      },
      {
        "text": "Trial orders and subscriptions arrive organised, with follow-up handled for you. Each month's report shows what came in and where it came from, so you can judge the funnel on your own subscriber count growing.",
        "title": "Mothers subscribe, you ship the food"
      }
    ],
    "proof": "The market is the proof: a global halal food market of about $2.5 to $3.0 trillion in 2025 growing to about $5.7 to $6.4 trillion by 2034, a global baby food market of about $69.4 billion in 2026, and organic baby food in the Middle East and Africa growing at 9.7 percent a year — against a $399 to $699 monthly retainer. One subscribing family is worth roughly $60 to $100 a month for two to three years, so two or three new subscribers cover a whole year of the funnel. The demand is already visible in real brands: Li'l Hala, the first halal baby food in the US, selling hand-slaughtered meat pouches on Amazon and Shopify and preparing for Target and Whole Foods; For Aisha, halal-certified weaning pouches in the UK; Baby Likes, halal and organic lamb in the UK; Bismillah Baby Foods in the US; Tiny Table in Canada — yet none of them has a halal-baby-food specialist bringing them subscribers. We start with a free brand visibility audit and a free 30-second demo Reel, so you see exactly where you stand before deciding anything.",
    "related": [
      "halal-meal-prep-funnel",
      "halal-supplements-funnel"
    ],
    "short": "Done-for-you sales and subscription funnel for small halal baby food brands — SEO, age-stage landing pages, a trial-box offer, Subscribe & Save and twelve Shorts a month that turn searches into subscribing families.",
    "slug": "halal-baby-food-subscription-funnel"
  }  ,
  {
    "audiences": [
      "Small Muslim-owned halal meat delivery brands in the US, UK and Canada — zabiha-certified beef, chicken, lamb and goat boxes sold on Shopify and Instagram — whose orders still come from a founder's own posts and a marketplace listing",
      "Brands already shipping nationwide — Boxed Halal-style subscription boxes, One Stop Halal-style fresh delivery — whose subscriber base is still tiny because nobody has built them a trial-to-subscriber funnel",
      "UK and Canadian brands where halal meat delivery barely exists yet as a subscription — and where the first brand with a proper funnel wins the category before the bigger names arrive",
      "Brands about to launch a new box — a Ramadan box, a grill box for summer, a lamb box for Eid — and needing each launch to land with subscribers, not just a post"
    ],
    "deliverables": [
      "Search and Google Business Profile optimisation, so 'halal meat delivery', 'halal meat delivery near me' and 'zabiha meat box' find your brand first in your city and country, with your certification and your trial offer shown plainly",
      "Build-your-own-box landing pages — beef, chicken, lamb, goat — with your certification and sourcing told as a clear story, so a family can see in seconds that this meat fits their table",
      "A trial-box offer that lets a stranger try a small box at a trial price instead of committing to a full subscription they have not tested — the single step that turns a search into a first order",
      "A Subscribe & Save funnel that turns the trial into a regular delivery: the right cuts, the right box, arriving before the last box runs out, with pause and skip always one tap away",
      "An email and WhatsApp repeat-purchase flow — delivery reminders, cut-plan prompts as the seasons change, and review requests — so families stay because the service is easy, not because cancelling is hard",
      "Twelve Shorts and Reels a month — unboxing, cut explainers, recipe demos, the farm and founder story — product and founder only, because meat is a trust product and trust is built on the brand, not on a stranger's kitchen",
      "A free brand visibility audit first, plus a free 30-second demo Reel of your hero box, so you see the quality before spending anything — and a short monthly report: trial orders, subscribers gained, subscribers kept, and where they came from"
    ],
    "extraImages": [
      {
        "after": "problem",
        "alt": "Open halal meat trial box on a wooden table with vacuum-sealed packs of beef sirloin and chicken, a printed meal-plan card listing the cuts inside, a measuring cup and a sprig of rosemary beside it",
        "caption": "The trial box is the moment a stranger becomes a customer. A small box, a clear meal plan, and meat the family finishes — that is what turns a search into a subscription.",
        "src": "/images/services/halal-meat-box-subscription-funnel-trial.jpg"
      },
      {
        "after": "deliverables",
        "alt": "Laptop on a desk showing a meat subscription box builder page with buttons for beef, chicken and lamb and a monthly delivery calendar, a small insulated delivery box and gel ice packs beside it",
        "caption": "The builder does the selling a product page cannot: it asks about the household, not the buyer, and answers with a box sized for that family. Families trust a box made for them.",
        "src": "/images/services/halal-meat-box-subscription-funnel-builder.jpg"
      }
    ],
    "faqs": [
      {
        "a": "No — never. We do not sell meat, handle a single cut, or certify anything halal. We build the funnel that brings you qualified trial orders and subscriptions from Muslim families. The meat, the sourcing, the certification and every claim about them stay entirely with you and your brand.",
        "q": "Do you sell the meat yourselves?"
      },
      {
        "a": "No. A subscription depends on your meat, your price and the family finishing the box. What we promise is the work that earns trials: pages families trust, a trial box that is easy to try, and a subscription that is easy to keep. One subscribing family is worth roughly $170 to $310 a box, so two or three new ones can cover a year of the retainer.",
        "q": "Do you guarantee subscribers or sales?"
      },
      {
        "a": "Never. We make no claim about your certification that you have not approved in your own wording, and we never write a claim about your meat that your certifier has not stated. Your certification and your sourcing are shown exactly as your certifier and your own labels state them, and that wording is the trust, and we do not touch it.",
        "q": "Will you make halal certification claims about our meat?"
      },
      {
        "a": "Yes, most halal meat delivery brands are founder-run operations started by butchers and families, and that is exactly who this funnel is built for. The trial box, the build-your-own-box pages and the twelve Shorts a month all work whether you ship three boxes or thirty. A small brand that answers the halal question first beats a big brand that never mentions it.",
        "q": "We are a tiny founder-run brand — can this still work?"
      },
      {
        "a": "It is free. We check what a Muslim family finds when they search for halal meat delivery in your market today, how your brand compares with the brands Google and Amazon show instead of you, and how many trial orders you are likely losing. We also make a free 30-second demo Reel of your hero box, so you can judge the quality before deciding.",
        "q": "What is the brand visibility audit, and what does it cost?"
      }
    ],
    "image": "/images/services/halal-meat-box-subscription-funnel-hero.jpg",
    "imageAlt": "Open insulated halal meat subscription box on a bright kitchen counter with vacuum-sealed packs of beef steak, chicken breast and lamb chops, gel ice packs and a printed card on top",
    "imageCaption": "The family asks one question first — is this meat really halal? A brand that answers it plainly, with its certification shown, wins the subscriber before price is ever compared.",
    "isNew": true,
    "name": "Halal Meat Box Subscription Funnel",
    "priceLabel": "$1,000–$2,000 build + $399–$699/mo",
    "priceNote": "The one-time funnel build is $1,000–$2,000, plus a $399–$699 monthly subscription retainer. Start with the free brand visibility audit and a free 30-second demo Reel of your hero box, see where you stand, and decide with the facts in front of you.",
    "problem": [
      "It is Thursday evening in Dearborn and a family is planning the week's cooking. The freezer is nearly empty, the weekend is coming, and they want halal meat — beef for stew, chicken for the children's lunches, lamb for Friday. They pick up the phone and search 'halal meat delivery near me'. They find a big-brand page that never mentions halal, an Amazon listing with a long name and no clear answer about certification, and one small halal brand whose Instagram looks lovely but whose website has no trial box, no build-your-own-box page, and no way to subscribe. They drive to the butcher instead, because it is the only option with a buy button. The small halal brand they would have preferred never knew they existed, because they could not be found, could not be trusted from what they found, or could not be tried without buying a full box first.",
      "The arithmetic makes the invisibility expensive. A subscribing family spends roughly $170 to $310 per box, delivered every two to eight weeks, so one subscriber is worth roughly $2,000 to $4,000 a year — which means two or three new subscribing families can cover a whole year of a marketing retainer. The market behind them is large and still young: the global halal meat market is growing at about 8.6 percent a year, heading for about $1.78 trillion by 2034, and the US halal food market alone is forecast at about $124 billion by 2032 — while halal meat delivery brands like Boxed Halal, One Stop Halal and Midamar already ship nationwide. Yet no marketing agency specialises in bringing subscribers to halal meat box brands. The brands are real, the families are already searching, and the funnel is missing."
    ],
    "process": [
      {
        "text": "We search the way a family searches — 'halal meat delivery near me', 'zabiha meat box' plus your city — and report what they find: your profile, your pages, your certification story, and the brands Google and Amazon show instead of you. We also show you what the slow or missing replies are costing you, in plain numbers.",
        "title": "Brand visibility audit"
      },
      {
        "text": "Search and profile work, build-your-own-box landing pages, the trial-box offer, the Subscribe & Save funnel and the first twelve Shorts, built with your approved wording. We never sell meat, never certify anything halal, and never show a claim about your certification that you have not approved.",
        "title": "We build the funnel"
      },
      {
        "text": "Trial orders and subscriptions arrive organised, with follow-up handled for you. Each month's report shows what came in and where it came from, so you can judge the funnel on your own subscriber count growing.",
        "title": "Families subscribe, you ship the meat"
      }
    ],
    "proof": "The market is the proof: a global halal meat market growing at about 8.6 percent a year towards about $1.78 trillion by 2034, a US halal food market forecast at about $124 billion by 2032, and a halal food market overall heading from about $2.5 trillion towards about $5.2 trillion — against a $399 to $699 monthly retainer. One subscribing family is worth roughly $170 to $310 a box, delivered every two to eight weeks, so two or three new subscribers can cover a whole year of the funnel. The demand is already visible in real brands: Boxed Halal, HFSAA-certified hand-slaughtered meat in subscription boxes with free shipping, which says roughly three in ten of its customers are not Muslim; One Stop Halal, HFSAA-certified hand-cut zabiha with no pre-slaughter stunning, shipping fresh nationwide from Los Angeles; Midamar, certifying halal meat since 1974 and shipping to 48 states — yet none of them has a halal-meat-box specialist bringing them subscribers. We start with a free brand visibility audit and a free 30-second demo Reel, so you see exactly where you stand before deciding anything.",
    "related": [
      "halal-meal-prep-funnel",
      "halal-baby-food-subscription-funnel"
    ],
    "short": "Done-for-you sales and subscription funnel for small halal meat delivery brands — SEO, build-your-own-box pages, a trial-box offer, Subscribe & Save and twelve Shorts a month that turn searches into subscribing families.",
    "slug": "halal-meat-box-subscription-funnel"
  }  ,
  {
    "audiences": [
      "Small Muslim-owned car dealerships in the US, UK and Canada — family lots in Dearborn and Hamtramck, Houston and Dallas, Chicago suburbs, northern New Jersey, London and Toronto — whose cars still sell by walk-in traffic and word of mouth",
      "Franchise dealers with Arabic- or Urdu-speaking sales staff who already serve Muslim buyers every week but never say so on their website, so Google never sends them the buyers searching for it",
      "Dealers who already work with a halal financing provider — UIF, IjaraCDC or a local Islamic finance house — but whose website never explains it, so the buyer has to find the provider alone and the dealer gets no credit for it",
      "Dealers heading into the year-end clearance season who need November and December buyers now — the biggest car-buying window of the year — and cannot wait for a slow brand campaign to work"
    ],
    "deliverables": [
      "Search and Google Business Profile optimisation, so 'Muslim car dealer near me', 'halal car financing [city]' and 'halal auto financing near me' find your lot first in your city and country, with your financing story and your test-drive offer shown plainly",
      "Halal-financing explainer landing pages — Murabaha and Ijara explained in simple words, with the provider's own wording and a clear path to them — so a buyer understands the halal route before ever stepping onto the lot",
      "Arabic- and Urdu-speaking sales-team pages, so a buyer who prefers to discuss a $30,000 purchase in their own language can see the person they will talk to before they call",
      "An inventory and WhatsApp inquiry funnel — every car listed with real photos, a price, and a one-tap WhatsApp message — so the dealer who answers first and books the test drive first wins the sale",
      "Twelve Shorts and Reels a month — 30-second car walkarounds of your actual inventory, one car at a time, in your own voice or text-led — because a buyer who has already walked around the car on video arrives ready to buy",
      "A free buyer visibility audit first, plus a free 30-second demo walkaround Reel of your hero car, so you see the quality before spending anything — and a short monthly report: inquiries, test drives booked, cars sold, and where they came from"
    ],
    "extraImages": [
      {
        "after": "problem",
        "alt": "Car dealership lot at golden hour with rows of clean used family cars and SUVs, a Muslim family walking between the cars looking at a silver SUV with a friendly salesman",
        "caption": "The buyer is already on the lot in their head before they ever drive to it. A dealer whose cars are visible, priced and explained online is the dealer they drive to first.",
        "src": "/images/services/halal-auto-buyer-funnel-inventory.jpg"
      },
      {
        "after": "deliverables",
        "alt": "Man filming a short car walkaround video with a smartphone on a small tripod beside the open door of a clean family SUV inside a bright dealership, showing the interior",
        "caption": "One honest walkaround does the work of ten listings. A buyer who has seen the seats, the boot and the dashboard on video arrives at the lot ready to drive, not still deciding.",
        "src": "/images/services/halal-auto-buyer-funnel-walkaround.jpg"
      }
    ],
    "faqs": [
      {
        "a": "No — never. We are not a car dealer, a lender, a broker or a financing provider. We build the funnel that brings qualified Muslim buyers to your licensed dealership. The cars, the prices and every detail of halal financing stay with you and the financing provider, in their own wording.",
        "q": "Do you sell cars or arrange financing yourselves?"
      },
      {
        "a": "No. A sale depends on your inventory, your price and the buyer's financing approval. What we promise is the work that earns inquiries: pages buyers trust, a financing answer in plain words, replies in minutes and test drives booked fast. One extra sale, at roughly $2,000 to $3,000 gross, can cover a whole year of the retainer.",
        "q": "Do you guarantee car sales?"
      },
      {
        "a": "Yes, in plain words and only in the provider's own wording. We explain Murabaha and Ijara simply — the bank buys the car and sells it to the buyer at a disclosed markup, or leases it to own — and we always point the buyer to the provider for the details. We never issue a religious ruling and never quote a rate or a monthly payment.",
        "q": "Will you explain halal financing on our pages?"
      },
      {
        "a": "Yes — this funnel is built for small Muslim-owned lots, not franchise chains. The walkarounds, the Google profile and the WhatsApp funnel all work whether you stock twenty cars or two hundred. A small lot that answers the halal question first beats a big dealer that never mentions it.",
        "q": "We are a small lot, not a franchise — can this still work?"
      },
      {
        "a": "It is free. We check what a Muslim buyer finds when they search for a car dealer or halal car financing in your market today, how your lot compares with the dealers Google shows instead of you, and how many buyers you are likely losing. We also make a free 30-second demo walkaround Reel of your hero car, so you can judge the quality before deciding.",
        "q": "What is the buyer visibility audit, and what does it cost?"
      }
    ],
    "image": "/images/services/halal-auto-buyer-funnel-hero.jpg",
    "imageAlt": "Bearded Muslim car dealer in a smart navy shirt standing proudly beside a clean silver family SUV in a bright modern dealership showroom, large windows and other cars softly blurred behind him",
    "imageCaption": "The buyer asks one question first — can I buy this car without riba? A dealer who answers it plainly, with the halal financing path shown, wins the buyer before price is ever compared.",
    "isNew": true,
    "name": "Halal Auto Buyer Funnel",
    "priceLabel": "$1,000–$2,000 build + $499–$799/mo",
    "priceNote": "The one-time funnel build is $1,000–$2,000, plus a $499–$799 monthly buyer retainer. Start with the free buyer visibility audit and a free 30-second demo walkaround Reel of your hero car, see where you stand, and decide with the facts in front of you.",
    "problem": [
      "It is a Saturday morning in Dearborn and a young father needs a second car. The family has grown, the old sedan no longer fits, and he wants to buy without riba — a halal financing route, a dealer he can trust, and a price he can understand. He picks up his phone and searches 'halal car financing near me'. He finds an education site explaining Murabaha, a finance provider's page with no cars on it, and a big franchise dealer whose website never mentions halal at all. He drives to the dealer his cousin recommended instead, because it is the only option with a name he recognises. The small Muslim-owned lot two miles away, with the right SUV already on its forecourt and a halal financing path already in place, never knew he existed — because it could not be found, could not be trusted from what he found, or could not be reached without driving there first.",
      "The arithmetic makes the invisibility expensive. The average used car financed in the US is about $27,852 and the average new car about $43,610, and dealer gross on a used car is commonly around $2,000 to $3,000 — which means a single extra sale can cover a whole year of a marketing retainer several times over. The market behind the buyer is large and still young: the average new-car loan in the US carries a 6.35 percent APR on a $43,610 balance, about $765 a month, and total auto loan balances stand at about $1.71 trillion — while a 2026 HalalWallet report found halal auto financing was the number-one Muslim financial interest in New York, at 31 percent against a 22 percent national average. Yet no marketing agency specialises in bringing Muslim buyers to Muslim-owned car dealerships. The buyers are already searching, the dealers are already there, and the funnel is missing."
    ],
    "process": [
      {
        "text": "We search the way a Muslim buyer searches — 'Muslim car dealer near me', 'halal car financing' plus your city — and report what they find: your profile, your pages, your financing story, and the dealers Google shows instead of you. We also show you what the slow or missing replies are costing you, in plain numbers.",
        "title": "Buyer visibility audit"
      },
      {
        "text": "Search and profile work, halal-financing explainer pages, the inventory and WhatsApp inquiry funnel, the Arabic- and Urdu-speaking team pages and the first twelve walkaround Shorts, built with your approved wording. We never sell cars, never arrange financing, and never show a claim about halal financing that your provider has not approved.",
        "title": "We build the funnel"
      },
      {
        "text": "Inquiries and test drives arrive organised, with follow-up handled for you. Each month's report shows what came in and where it came from, so you can judge the funnel on your own test-drive calendar filling up.",
        "title": "Buyers arrive, you sell the cars"
      }
    ],
    "proof": "The market is the proof: an average new-car loan of 6.35 percent APR on a $43,610 balance, about $765 a month, with $1.71 trillion in auto loans outstanding and $211 billion in new loans in a single quarter — against a $499 to $799 monthly retainer. One extra used-car sale is worth roughly $2,000 to $3,000 in gross, so a single sale can cover a whole year of the funnel. The demand is already visible in real numbers: HalalWallet's 2026 report put halal auto financing at 31 percent of Muslim financial interest in New York, the number-one interest there, and only five halal auto-financing providers are registered in the US, with UIF the only one offering full purchase financing — yet none of them brings buyers to dealers, and no dealer-marketing agency speaks to Muslim buyers. We start with a free buyer visibility audit and a free 30-second demo walkaround Reel, so you see exactly where you stand before deciding anything.",
    "related": [
      "halal-homebuyer-funnel",
      "halal-wealth-funnel"
    ],
    "short": "Done-for-you buyer funnel for Muslim-owned car dealerships — SEO, halal-financing explainer pages, inventory + WhatsApp inquiries, test-drive booking and twelve walkaround Shorts a month that turn searches into buyers on your lot.",
    "slug": "halal-auto-buyer-funnel"
  }  ,
  {
    "audiences": [
      "Muslim-owned tutoring centers in the US, UK and Canada — small founder-run centers in Houston, Dearborn and Detroit, New York and New Jersey, Chicago, Dallas, London, Birmingham, Toronto and Mississauga — whose seats still fill by word of mouth and masjid noticeboards",
      "SAT, ACT and AP test-prep academies whose tutors already raise scores every season but whose website never shows it, so Google never sends them the parents searching for it",
      "Online one-to-one tutoring operations — including Muslim tutors teaching K-12 maths, science and English from home — that need a steady flow of trial lessons instead of a new scramble for students every term",
      "Centers heading into the college-application season who need November-to-January enrollments now — regular-decision deadlines fall around 1 January 2027 and spring SAT and ACT preparation starts now — and cannot wait for a slow brand campaign to work"
    ],
    "deliverables": [
      "Search and Google Business Profile optimisation, so 'Muslim tutoring near me', 'SAT prep near me' and 'math tutor [city]' find your center first in your city and country, with your subjects, your test-prep results and your trial offer shown plainly",
      "Subject and test-prep landing pages — one page per subject and per test, with the trial lesson, the score-improvement plan and the parent progress reports explained — so a parent lands on the exact page for their child's need, not a generic homepage",
      "A free-trial and diagnostic-test booking funnel — one tap to book a trial lesson or a diagnostic test, with a reply in minutes — so the center that answers first and books the trial first wins the student, because parents often try three or four centers in a single week",
      "Tutor-introduction and parent-FAQ pages, showing the tutor, the subjects they teach and the way they teach, with same-gender tutor options, prayer-break respect and Urdu- or Arabic-speaking tutors stated plainly where they apply",
      "Twelve Shorts and Reels a month — tutor intros, 'how to raise your SAT score' explainers and parent FAQs, filmed with your tutors in your center — because a parent who has already met the tutor on video books the trial with confidence",
      "A free enrollment visibility audit first, plus a free 30-second demo Reel of your lead tutor, so you see the quality before spending anything — and a short monthly report: trial lessons booked, diagnostic tests taken, students enrolled, and where they came from"
    ],
    "extraImages": [
      {
        "after": "problem",
        "alt": "Muslim mother in a hijab and bearded father talking with a tutor at the reception desk of a bright modern tutoring center, the tutor holding a tablet showing the trial lesson schedule",
        "caption": "The enrollment is decided at the front desk before it is ever decided in the classroom. Parents who can see the trial times, the subjects and the tutor in one conversation book the trial — the center that answers first gets the student.",
        "src": "/images/services/tutoring-enrollment-funnel-parents.jpg"
      },
      {
        "after": "deliverables",
        "alt": "Muslim woman tutor in a hijab recording a short SAT explainer video with a smartphone on a tripod beside a whiteboard with a maths problem, SAT prep books and a laptop on the desk",
        "caption": "One honest explainer does the work of ten adverts. A parent who has watched your tutor solve a real SAT problem already trusts the teaching — the trial lesson only confirms what they already decided.",
        "src": "/images/services/tutoring-enrollment-funnel-videos.jpg"
      }
    ],
    "faqs": [
      {
        "a": "No — never. We do not tutor children, we do not set scores and we do not run classes. We build the funnel that brings qualified trial bookings and enrollments to your licensed center or your tutors. The teaching, the tutors, the credentials and the prices stay with you, in your own wording.",
        "q": "Do you tutor children yourselves?"
      },
      {
        "a": "No. A score depends on the student, the tutor and the work put in between lessons. What we promise is the work that earns trials: pages parents trust, a diagnostic test that shows the starting point, replies in minutes and trial lessons booked fast. Two or three new students, at roughly $200 to $400 a month each, can cover a whole year of the retainer.",
        "q": "Do you guarantee SAT score increases?"
      },
      {
        "a": "Only ever with written parental consent, and only the tutor-facing content we agree with you in advance. Our Shorts feature your tutors, your explainers and your center — never a child on camera without a parent's written permission. A child's privacy is not a marketing asset, and we treat it that way.",
        "q": "Will you film our students for the Shorts?"
      },
      {
        "a": "Yes — this funnel is built for small founder-run centers, not franchise chains. The trial funnel, the Google profile and the tutor videos all work whether you teach twenty students or two hundred. A small center that answers the trust question first beats a big franchise that never mentions it.",
        "q": "We are a small center, not a franchise — can this still work?"
      },
      {
        "a": "It is free. We check what a Muslim parent finds when they search for tutoring or SAT prep in your market today, how your center compares with the centers Google shows instead of you, and how many students you are likely losing. We also make a free 30-second demo Reel of your lead tutor, so you can judge the quality before deciding.",
        "q": "What is the enrollment visibility audit, and what does it cost?"
      }
    ],
    "image": "/images/services/tutoring-enrollment-funnel-hero.jpg",
    "imageAlt": "Bearded Muslim tutor in a cap and waistcoat explaining a quadratic equation on a small whiteboard in a bright tutoring center, laptop and SAT prep books on the desk",
    "imageCaption": "The parent asks one question first — can I trust this tutor with my child's future? A center whose tutors are visible, whose subjects are clear and whose trial is one tap away wins the enrollment before price is ever compared.",
    "isNew": true,
    "name": "Tutoring Enrollment Funnel",
    "priceLabel": "$1,000–$2,000 build + $399–$699/mo",
    "priceNote": "The one-time funnel build is $1,000–$2,000, plus a $399–$699 monthly enrollment retainer. Start with the free enrollment visibility audit and a free 30-second demo Reel of your lead tutor, see where you stand, and decide with the facts in front of you.",
    "problem": [
      "It is a November evening in Houston and a mother is worried about her son's SAT score. The college applications are due around the first of January, the spring test dates are coming, and his last practice score was a hundred points below the college he wants. She picks up her phone and searches 'SAT prep near me'. She finds a big franchise page that never mentions a Muslim environment, a marketplace listing with a tutor's hourly rate and no face behind it, and one small Muslim tutoring center whose Instagram looks warm but whose website has no trial lesson, no diagnostic test, and no way to book. She messages the franchise instead, because it is the only option with a book button. The small center two miles away, with the right tutor already on its staff and a free trial already on offer, never knew she existed — because it could not be found, could not be trusted from what she found, or could not be booked without driving there first.",
      "The arithmetic makes the invisibility expensive. A tutoring student is commonly worth roughly $200 to $400 a month to a center, and a SAT or ACT specialist commonly charges $100 to $200 an hour — which means two or three new students can cover a whole year of a marketing retainer. The market behind the parent is large and still growing: the global private tutoring market is forecast to grow from about $133.8 billion in 2025 to about $143.4 billion in 2026 and about $248.4 billion by 2034, and test preparation is its fastest-growing segment at about 9.13 percent a year. More than two million students took the SAT in the class of 2025, 97 percent of them on the digital test. Yet no marketing agency specialises in bringing students to Muslim tutoring centers. The parents are already searching, the centers are already there, and the funnel is missing."
    ],
    "process": [
      {
        "text": "We search the way a Muslim parent searches — 'Muslim tutoring near me', 'SAT prep' plus your city — and report what they find: your profile, your pages, your tutor story, and the centers Google shows instead of you. We also show you what the slow or missing replies are costing you, in plain numbers.",
        "title": "Enrollment visibility audit"
      },
      {
        "text": "Search and profile work, subject and test-prep landing pages, the trial-lesson and diagnostic-test booking funnel, the tutor-introduction pages and the first twelve tutor Shorts, built with your approved wording. We never tutor, never set a score, and never film a child without written parental consent.",
        "title": "We build the funnel"
      },
      {
        "text": "Trial lessons and diagnostic tests arrive organised, with follow-up handled for you. Each month's report shows what came in and where it came from, so you can judge the funnel on your own enrollment numbers growing.",
        "title": "Parents book trials, you enroll the students"
      }
    ],
    "proof": "The market is the proof: a global private tutoring market of about $133.8 billion in 2025 growing to about $143.4 billion in 2026 and about $248.4 billion by 2034, with test preparation its fastest-growing segment at about 9.13 percent a year — against a $399 to $699 monthly retainer. One student is worth roughly $200 to $400 a month and often stays for years, so two or three new students can cover a whole year of the funnel. The demand is already visible in real centers: SAHA Institute in Kenner, Louisiana, charging about $30 an hour for academics and $500 for ten test-prep sessions; Minaret Tutoring, a masjid-based operation at about $18 an hour; Muhammad Educational Academy, coaching SAT and ACT online — yet none of them has a Muslim tutoring specialist bringing them students, and the big franchises, Kumon, Mathnasium, Sylvan and Huntington, sell an English-generic product that never answers the faith-aware questions parents actually ask. We start with a free enrollment visibility audit and a free 30-second demo Reel, so you see exactly where you stand before deciding anything.",
    "related": [
      "quran-academy-enrollment-funnel",
      "islamic-schools-admissions"
    ],
    "short": "Done-for-you enrollment funnel for Muslim tutoring centers and SAT/ACT test-prep academies — local SEO, subject and test-prep landing pages, trial-lesson and diagnostic-test booking, and twelve tutor Shorts a month that turn searches into enrolled students.",
    "slug": "tutoring-enrollment-funnel"
  }  ,
  {
    "audiences": [
      "Overnight and residential Islamic youth camps in the US, UK and Canada — 100 or more campers, fees of $400 or more a week — whose sessions fill fast when families can find them, and sit half-empty when they cannot",
      "Masjid-run and Islamic-school day camps for ages 5 to 18 that fill by word of mouth and masjid announcements, and want registrations from beyond their own congregation",
      "Established camps that already fill in record time and turn families away — camps that need a waitlist funnel, so no interested family is ever lost and next summer starts with a list, not a blank page",
      "New or growing camps heading into the December-to-February registration season that need their first full summer — and cannot wait for a slow brand campaign to work"
    ],
    "deliverables": [
      "Search and Google Business Profile optimisation, so 'Islamic summer camp near me', 'Muslim youth camp' and 'Muslim summer camp [city]' find your camp first in your city and country, with your dates, your fees and your faith-aware promise shown plainly",
      "Faith-aware landing pages — halal meals, prayer schedule, gender-separated activities, safety and staff credentials, sibling discounts — so a parent's first five questions are answered before they ever have to ask",
      "A registration and waitlist funnel with a fast reply — every inquiry answered in minutes on WhatsApp, spots confirmed while the family is still deciding, and a waitlist that captures every family a full session would otherwise lose",
      "Trust-building short videos — a facility tour, director and counselor introductions, and past campers' written reviews shown on screen — because a parent who has seen the cabins, the dining hall and the people in charge sends their child with confidence",
      "A free enrollment visibility audit first, plus a free 30-second demo Reel of your camp, so you see the quality before spending anything",
      "A short monthly report: inquiries, registrations confirmed, waitlist sign-ups, and where they came from — so you judge the funnel on your own registration list filling up"
    ],
    "extraImages": [
      {
        "after": "problem",
        "alt": "Muslim mother in a hijab and bearded father talking with a camp director in a bright camp office, the director pointing at a brochure showing halal meals, prayer times and activities, a laptop showing a registration page",
        "caption": "The registration decision is made at the kitchen table in December, not at the camp gate in June. A camp that answers the family's questions online is the camp that gets the registration.",
        "src": "/images/services/camp-enrollment-funnel-families.jpg"
      },
      {
        "after": "deliverables",
        "alt": "Young Muslim camp counsellor in a cap recording a facility tour video with a smartphone on a tripod at a sunny summer camp, wooden cabins and a sports field behind him",
        "caption": "One honest tour does the work of ten brochures. A parent who has seen the cabins, the dining hall and the director on video sends their child with confidence, not with worry.",
        "src": "/images/services/camp-enrollment-funnel-videos.jpg"
      }
    ],
    "faqs": [
      {
        "a": "No — never. We are not a camp operator, a childcare provider or a licensing body. We build the funnel that brings qualified registrations and waitlist inquiries to your licensed camp. The program, the staff, the safety standards and every fee stay with you, shown in your own wording. We bring the families; you run the camp.",
        "q": "Do you run the camp yourselves?"
      },
      {
        "a": "No. A registration depends on your program, your dates, your fees and the family's decision. What we promise is the work that earns inquiries: pages parents trust, a faith-aware answer in plain words, replies in minutes and spots confirmed fast. Two or three new campers, at $400 to $1,100 a week overnight, can cover a whole year of the retainer.",
        "q": "Do you guarantee every seat will fill?"
      },
      {
        "a": "Only with written parental consent, every time, without exception. Children are never filmed or photographed for marketing unless a parent has signed for it in writing. Most of our trust videos need no children at all: the facility tour, the director and counselor introductions, and past campers' written reviews shown on screen say everything a parent needs to see.",
        "q": "Will you film our campers?"
      },
      {
        "a": "The full funnel is built first for bigger camps — overnight and residential camps with 100 or more campers and fees of $400 or more a week, where the budget exists. A small masjid day camp with a tight budget is better served by a cheaper package we offer later, with the same audit and landing pages at a smaller scale. Ask us, and we will tell you which fits.",
        "q": "We are a small masjid day camp, not a big overnight camp — can this still work?"
      },
      {
        "a": "It is free. We check what a Muslim parent finds when they search for an Islamic summer camp or Muslim youth camp in your market today, how your camp compares with the camps Google shows instead of you, and how many families you are likely losing. We also make a free 30-second demo Reel of your camp, so you can judge the quality before deciding anything.",
        "q": "What is the enrollment visibility audit, and what does it cost?"
      }
    ],
    "image": "/images/services/islamic-summer-camp-enrollment-funnel-hero.jpg",
    "imageAlt": "Bearded Muslim camp director in a white cap and waistcoat greeting a Muslim family at a camp welcome desk, colourful cabins and a small mosque with a dome behind them, bunting flags overhead",
    "imageCaption": "A parent sends their child to a camp they can see and trust. A camp whose program, safety and faith-aware promise are visible online is the camp parents register for first.",
    "isNew": true,
    "name": "Camp Enrollment Funnel",
    "priceLabel": "$1,000–$2,000 build + $399–$699/mo",
    "priceNote": "The one-time funnel build is $1,000–$2,000, plus a $399–$699 monthly enrollment retainer for the December-to-August season. Start with the free enrollment visibility audit and a free 30-second demo Reel of your camp, see where you stand, and decide with the facts in front of you.",
    "problem": [
      "It is a December evening in Houston and a mother is planning her children's summer. The school year is half over, the camp her friend recommended filled in record time last year, and she wants a camp where her children will eat halal, pray on time and be safe with staff she can trust. She picks up her phone and searches 'Islamic summer camp near me'. She finds a generic camp directory, a big YMCA page, and one Islamic camp whose website has no dates, no fees, no halal meal information and no way to register — just a phone number nobody answers. She messages the camp her cousin mentioned instead, because it is the only one with a name she recognises. The camp two towns away, with the right program already planned and empty bunks waiting, never knew she existed — because it could not be found, could not be trusted from what she found, or could not be reached without driving there first.",
      "The arithmetic makes the invisibility expensive. The US summer-camp market is worth about $4.6 billion, with roughly 20,000 camps and more than 26 million campers, and the average weekly fee is $551 — up 43.9 percent since 2014 — while parents budgeted an average of $1,648 for camp in 2025, 30 percent more than the year before. The Muslim demand is already visible: Roswell Community Masjid's youth and family program grew 146 percent between 2022 and 2026, CampNWMI filled its 2026 spots in record time and opened a waitlist, and the MAS Tarbiya and Ilm Camp has served more than 6,000 campers since 2001. Yet no marketing agency specialises in bringing Muslim families to Islamic camps. The parents are already searching, the camps are already there, and the funnel is missing."
    ],
    "process": [
      {
        "text": "We search the way a Muslim parent searches — 'Islamic summer camp near me', 'Muslim youth camp' plus your city — and report what they find: your profile, your pages, your dates and fees, and the camps Google shows instead of you. We also show you what the slow or missing replies are costing you, in plain numbers.",
        "title": "Enrollment visibility audit"
      },
      {
        "text": "Search and profile work, faith-aware landing pages, the registration and waitlist funnel, the facility tour and counselor videos, built with your approved wording and your camp's own safety credentials and fees. We never run camps, never set your fees, and never show a claim about safety or halal meals that you have not approved.",
        "title": "We build the funnel"
      },
      {
        "text": "Registrations and waitlist sign-ups arrive organised, with follow-up handled for you. Each month's report shows what came in and where it came from, so you can judge the funnel on your own registration list filling up — and next summer starts with a waitlist, not a blank page.",
        "title": "Camps fill seats"
      }
    ],
    "proof": "The market is the proof: a US summer-camp market worth about $4.6 billion, roughly 20,000 camps and more than 26 million campers, with an average weekly fee of $551 and parents budgeting an average of $1,648 for camp in 2025 — against a $399 to $699 monthly retainer. A single overnight camper at $400 to $1,100 a week is worth more than a month of the retainer, so two or three new campers can cover a whole year of the funnel. The demand is already visible in real numbers: Roswell Community Masjid's youth program grew 146 percent from 2022 to 2026, CampNWMI filled its 2026 spots in record time and opened a waitlist, the MAS Tarbiya and Ilm Camp has served more than 6,000 campers since 2001, and the UK Muslim Youth Alliance grew its residential access from 120 to 2,000 young people. Yet no agency specialises in bringing Muslim families to Islamic camps — the camps are found by masjid announcements and word of mouth, and their websites are weak. We start with a free enrollment visibility audit and a free 30-second demo Reel, so you see exactly where you stand before deciding anything.",
    "related": [
      "islamic-schools-admissions",
      "tutoring-enrollment-funnel"
    ],
    "short": "Done-for-you enrollment funnel for Islamic summer camps and Muslim youth camps — local SEO, faith-aware landing pages, registration and waitlist funnels, and trust-building short videos that turn searches into filled seats.",
    "slug": "camp-enrollment-funnel"
  }  ,
  {
    "audiences": [
      "Small clinics and dental practices in the US, UK and Canada whose front desk is one person, and whose phone rings while that person is with a patient",
      "Tradesmen and home-services businesses — plumbers, electricians, HVAC, roofing — whose best-paying jobs come by phone, and whose phone is missed while they are on a job",
      "Women-only salons, Muslim-owned restaurants and small service businesses whose callers often prefer Urdu or Arabic, and hang up when nobody answers in their language",
      "Any small service business that already has our funnel or Shorts work and wants the same treatment for the phone — the one channel a website can never answer"
    ],
    "deliverables": [
      "A done-for-you AI receptionist on your own business number — it answers every call, day and night, in Urdu, Arabic and English, and books the appointment while the caller is still on the line",
      "Trilingual call scripts written for your business — your services, your prices, your hours, your booking rules — in the words your callers actually use, not a generic robot script",
      "Booking-system integration, so the AI books straight into your calendar and the appointment is real before the call ends — no double bookings, no paper diary to check later",
      "A missed-call safety net — every call the AI cannot complete gets an instant SMS or WhatsApp callback, so no caller is ever left wondering whether you received them",
      "A call summary after every call, sent to you — who called, what they wanted, what was booked — so you read your whole day in two minutes each morning",
      "A free one-week demo on your own number first, with a report of the missed calls from that week, so you see the value before spending anything"
    ],
    "extraImages": [
      {
        "after": "problem",
        "alt": "Muslim woman in a hijab talking happily on her mobile phone in her bright living room, a cup of tea on the table, booking an appointment in her own language",
        "caption": "A caller who can speak her own language does not hang up — she books. The Urdu and Arabic scripts are the part of this setup no generic AI tool will ever give your business.",
        "src": "/images/services/ai-receptionist-setup-trilingual-calls.jpg"
      },
      {
        "after": "deliverables",
        "alt": "Laptop on a small business desk showing a call-summary dashboard with booked appointments and answered calls, a smartphone beside it showing a missed-call callback message, coffee cup nearby",
        "caption": "Every call ends with a summary in your inbox — who called, what they wanted, what was booked. You read your whole day in two minutes each morning, and nothing slips through.",
        "src": "/images/services/ai-receptionist-setup-demo-dashboard.jpg"
      }
    ],
    "faqs": [
      {
        "a": "No. We do not build an AI tool, and we never pretend to. We set up your receptionist on established platforms such as Retell, Bland or Vapi, and we do the part those platforms do not sell: the trilingual scripts, the booking-system integration, the missed-call follow-up and the care plan that keeps it working month after month.",
        "q": "Do you build the AI receptionist tool yourselves?"
      },
      {
        "a": "No, and any agency that promises a number is selling certainty it does not control. A booking depends on your prices, your availability and the caller's decision. What we promise is the work that earns bookings: every call answered in seconds, in the caller's language, with a booking offered and a summary sent to you.",
        "q": "Do you guarantee every call will be answered or booked?"
      },
      {
        "a": "Yes — always, and in plain words at the start of the call. Callers are told they are speaking with your AI assistant, and they can ask for a human at any time. That honesty is not a limitation; it is why callers trust the system enough to book with it.",
        "q": "Will callers know they are talking to an AI?"
      },
      {
        "a": "Yes. The scripts are written in Urdu, Arabic and English, in the words your callers actually use — not machine-translated phrases. A Muslim-owned clinic or salon whose callers switch languages mid-sentence gets an answering service that switches with them, which is exactly what generic AI tools do not offer.",
        "q": "Can the AI really speak Urdu and Arabic?"
      },
      {
        "a": "We run the AI receptionist on your own business number for one full week, free. At the end of the week you get a report: how many calls came in, how many would have been missed, and what was booked. You judge the setup on your own numbers, then decide — the demo costs you nothing.",
        "q": "What does the free one-week demo include?"
      }
    ],
    "image": "/images/services/ai-receptionist-setup-hero.jpg",
    "imageAlt": "Bearded Muslim small-business owner in a smart waistcoat answering a ringing desk phone with a smile in a bright modern clinic reception, a laptop beside him showing a call dashboard",
    "imageCaption": "The phone is where your best customers arrive — and where most of them are lost. A business whose phone is answered in seconds, in the caller's own language, wins the booking before price is ever compared.",
    "isNew": true,
    "name": "AI Receptionist Setup",
    "priceLabel": "$499–$999 setup + $149–$299/mo",
    "priceNote": "The one-time setup is $499–$999, plus a $149–$299 monthly care plan for script updates, call summaries and booking-system integration. The AI tool subscription itself (about $49–$199 a month) is your own cost, stated upfront — never hidden inside our fee. Start with the free one-week demo on your own number, see the missed calls from that week, and decide with the facts in front of you.",
    "problem": [
      "It is a Tuesday afternoon in Houston and a plumber is under a sink, his hands full, his phone ringing in his van. The caller is a homeowner with a burst pipe who needs someone today. The phone rings four times, goes to voicemail, and the homeowner does what 82 percent of callers do — she calls the next plumber on the list. The first plumber never knew she existed, never knew the job was worth $1,200, and never knew that the call he missed at 2:40 in the afternoon was the most expensive call of his week. His website is fine, his reviews are fine, and his phone — the one channel every customer uses first — is the leak nobody measures.",
      "The arithmetic makes the leak expensive. About 62 percent of small-business calls go unanswered, 85 percent of those callers never ring back, and a single missed call is worth $425 in legal services and up to $1,200 in home services. A ten-person service business loses roughly $4,000 to $7,000 every month to missed calls alone. Yet the phone is treated as an afterthought: a voicemail, a missed-call list nobody returns, a receptionist who is busy with the customer standing in front of them. The customers are already calling, the jobs are already there, and the answering is missing."
    ],
    "process": [
      {
        "text": "We run the AI receptionist on your own business number for one week, free, and report what it caught: how many calls came in, how many would have been missed, and what was booked. You judge the setup on your own numbers before spending anything.",
        "title": "Free one-week demo"
      },
      {
        "text": "Your services, prices, hours and booking rules, written into Urdu, Arabic and English scripts in the words your callers actually use, connected to your calendar so bookings are real before the call ends. We never build a tool — we set up an established platform, and we test every script with real calls before it goes live.",
        "title": "We build the setup"
      },
      {
        "text": "Every call is answered in seconds, every booking lands in your calendar, every call ends with a summary sent to you, and the care plan keeps the scripts, the booking rules and the follow-up working month after month. Each month's report shows what was answered, what was booked, and what you recovered.",
        "title": "Your phone never misses a caller again"
      }
    ],
    "proof": "The numbers are the proof: about 62 percent of small-business calls go unanswered, 85 percent of those callers never ring back, and 82 percent call a competitor straight away — while a ten-person service business loses roughly $4,000 to $7,000 a month to missed calls. The market behind the fix is growing fast: the AI receptionist market is forecast to grow from about $2.7 billion in 2025 to about $31.3 billion by 2035, and RingCentral's AI Receptionist reached 16,400 customers in the second quarter of 2026, up 400 percent in a year. An AI receptionist costs about $600 to $4,800 a year against $30,000 to $60,000 for a human receptionist — yet no one sells a done-for-you setup with Urdu and Arabic scripts to the small Muslim-owned businesses whose callers need them most. We start with a free one-week demo on your own number, so you see exactly what you are losing before deciding anything.",
    "related": [
      "clinic-shorts-retainer",
      "trusted-tradesman-funnel"
    ],
    "short": "Done-for-you AI receptionist for small service businesses — 24/7 phone answering in Urdu, Arabic and English, appointments booked while the caller is still on the line, missed calls followed up by SMS and WhatsApp, and a summary of every call sent to you.",
    "slug": "ai-receptionist-setup"
  }  ,
  {
    "audiences": [
      "Small and mid-size Shia ziyarat tour operators in the US, UK and Canada",
      "Family-run karwan organisers running Shaban, Ramzan and Arbaeen groups to Karbala and Najaf",
      "Operators whose bookings still come only from masjid announcements and WhatsApp groups",
      "Operator owners who are organisers first and marketers second"
    ],
    "deliverables": [
      "Google Business Profile optimisation: correct categories, services, hours and photos, so \"Karbala ziyarat from [your city]\" and \"ziyarat tours near me\" find you first",
      "Local SEO pages for your city and your trips — Shaban ziyarat, Ramzan ziyarat, Arbaeen group — in the words Shia families actually search",
      "A landing page for every group trip: Islamic and Gregorian dates, hotel distance from the Haram, inclusions, ground price and seats left — so a family can compare without calling three operators",
      "A WhatsApp inquiry and group-booking funnel, so a family that messages in the evening reaches a real person fast, and no enquiry is ever missed silently",
      "Trust-building short videos — operator introduction, hotel-near-Haram walkthrough, past pilgrims' written reviews on screen — never claiming shrine footage or a real trip",
      "A free ziyarat visibility audit first: what a family finds when it searches for ziyarat tours in your city today",
      "A short monthly report: enquiries, group inquiries, and where they came from"
    ],
    "extraImages": [
      {
        "after": "problem",
        "alt": "Muslim family with two children sitting together at a dining table at home in the evening, parents looking at a laptop showing pilgrimage travel packages",
        "caption": "One search, one family decision. The operator that appears with a complete profile, clear trip pages and a working inquiry is the one the family trusts in that moment.",
        "src": "/images/services/ziyarat-group-booking-funnel-search.jpg"
      },
      {
        "after": "deliverables",
        "alt": "Smartphone on a wooden desk showing a friendly chat conversation with a travel agency about Karbala trip dates, a passport and printed itinerary beside it",
        "caption": "The booking is won in the reply, not in the advert: a family that gets a clear answer in minutes stops calling other operators.",
        "src": "/images/services/ziyarat-group-booking-funnel-whatsapp.jpg"
      }
    ],
    "faqs": [
      {
        "a": "No — never. We are not a travel agency, not a visa agent, and not an Iraq or Iran permit handler. We build the funnel that brings you qualified group-booking inquiries. The travel itself, the visa, the permits and the hotels stay entirely with you as the licensed operator.",
        "q": "Are you a travel agency or visa agent?"
      },
      {
        "a": "No, and you should distrust any agency that does. We make no visa guarantee, no price guarantee and no safety guarantee — prices change, visas and permits are decided by the authorities, and conditions in Iraq and Iran can change. What we promise is the work that earns enquiries: trip pages families trust, a profile they can find, and replies that arrive fast.",
        "q": "Do you guarantee visas, prices or safety?"
      },
      {
        "a": "No — we never claim shrine footage, never present a stock clip as a real trip, and never use a past pilgrim's words without permission. The videos show your operation, your trips and written reviews on screen. Trust is the whole business here, and a funnel that fakes it is not a funnel.",
        "q": "Do your videos show the shrines or real pilgrims?"
      },
      {
        "a": "The one-time funnel build is $1,000 to $2,000, plus a $499 to $799 monthly group-booking retainer. We start with a free ziyarat visibility audit, so you see what families find today before deciding anything, and we confirm your exact figure before you commit.",
        "q": "How much does a Ziyarat Group Booking Funnel cost?"
      },
      {
        "a": "Yes — a small family-run karwan is a common starting point. The funnel is built around your real capacity: the trip pages, the WhatsApp inquiry flow and the follow-up all work whether you run two groups a year or twenty. A small operator that answers fast beats a large agency that does not answer at all.",
        "q": "I run a small family karwan. Can this still work?"
      }
    ],
    "image": "/images/services/ziyarat-group-booking-funnel-hero.jpg",
    "imageAlt": "Warm modern travel agency office interior with a consultant desk, pilgrimage tour brochures, a large wall map of the Middle East and a framed certificate on the wall",
    "imageCaption": "The first booking is decided in a search, not in the office: a family that finds an operator that explains its trips plainly is a family that inquires.",
    "isNew": true,
    "name": "Ziyarat Group Booking Funnel",
    "priceLabel": "$1,000–$2,000 build + $499–$799/mo",
    "priceNote": "The one-time funnel build is $1,000–$2,000, plus a $499–$799 monthly group-booking retainer. Start with the free ziyarat visibility audit, see where you stand, and decide with the facts in front of you.",
    "problem": [
      "A Shia family in Houston has been saving for two years for their first ziyarat to Karbala. The parents, the grandmother and two adult children will travel together, and the decision is the biggest the family will make all year — which Shaban or Ramzan group, which hotel, how far the walk to the Haram will be for the grandmother, and whether the price they are quoted today will still be the price when they pay. They search \"Karbala ziyarat from Houston\" and find big aggregator sites, one operator whose website lists no trips at all, and a Facebook page last updated nine months ago. Nobody answers their message that evening. They give up and ask at the masjid instead. The small licensed operator three streets away that could have helped them never knew the family existed — because the family could not find it.",
      "The arithmetic makes the invisibility expensive. About 22 million pilgrims travelled to Karbala for Arbaeen 2026 — up from about 21.1 million in 2025 — with about 5 million foreign pilgrims from 172 countries, and Iraq's tourism revenue rose 25% in 2024 to $5.7 billion. A single group trip is worth about $26,000 in ground-package revenue — 40 adults at about $650 each, before airfare — so one extra filled group repays a whole year of a marketing retainer several times over. And the timing is unforgiving: Shaban groups depart in early January 2027 and the Ramzan trip runs from late February, with families booking months ahead. Yet most small ziyarat operators still run on referrals and masjid announcements, with no trip-specific pages on Google and no specialist marketing agency serving them at all. So the gap stays open, in every city where Shia families are searching for their next ziyarat."
    ],
    "process": [
      {
        "text": "We search the way a Shia family searches — \"Karbala ziyarat from [your city]\", \"Najaf ziyarat packages\" — and report what they find: your profile, your reviews, and the operators Google shows instead of you.",
        "title": "Ziyarat visibility audit"
      },
      {
        "text": "Profile, local pages, a landing page for every group trip, the WhatsApp inquiry funnel and trust-building videos, built with your approved wording and your real prices with a price-check date. We never claim shrine footage and never guarantee a visa, a price or safety.",
        "title": "We build the funnel"
      },
      {
        "text": "Enquiries arrive organised, with follow-up handled for you. Each month's report shows what came in and where it came from, so you can judge the funnel on your own groups filling up — especially as the Shaban and Ramzan booking windows open.",
        "title": "Families reach you, you fill the group"
      }
    ],
    "proof": "The demand is the proof: about 22 million pilgrims at Arbaeen 2026, about 5 million of them foreign — up from 4.1 million in 2025 — Iraq's tourism revenue up 25% in a year to $5.7 billion, and the government earmarking about $620 million for Karbala and Najaf infrastructure. Small operators already prove the group model works: KBM Tours of Richmond Hill, New York, has run more than 2,000 pilgrims over ten years and is now on its 45th and 46th groups. Against a $499 to $799 monthly retainer, one extra filled group — about $26,000 in ground-package revenue — repays the whole year several times over. We start with a free ziyarat visibility audit, so you see exactly what a family finds today before deciding anything.",
    "related": [
      "umrah-booking-funnel",
      "halal-local-seo"
    ],
    "short": "Done-for-you group-booking funnel for small and mid-size Shia ziyarat tour operators — local SEO, Google Business Profile, a landing page for every group trip and a WhatsApp inquiry funnel that turns searches into filled Karbala and Najaf groups.",
    "slug": "ziyarat-group-booking-funnel"
  }  ,
  {
    "audiences": [
      "Licensed Hajj travel agencies in the US, UK and Canada working with Saudi Nusuk operators",
      "Family-run Hajj agencies whose bookings still come only from masjid announcements and referrals",
      "Agencies whose pilgrims are confused by Nusuk verification, package phases, the e-wallet and package tiers",
      "Agency owners who are organisers first and marketers second"
    ],
    "deliverables": [
      "Pre-registration waitlist capture: the family that gives you their details first is the family you guide first — before the quota fills",
      "Nusuk step-by-step guidance pages — account, verification, package phases, e-wallet and visa — in plain words pilgrims and their children can follow",
      "Package-tier comparison pages — Economy, Mid and Premium — with hotel distance from the Haram, Mina camp details and group flights, so a family can compare without calling five agencies",
      "Local SEO pages for your city — \"Hajj packages from [your city]\" — plus Google Business Profile optimisation, so the search finds you first",
      "A WhatsApp inquiry and callback funnel, so an elderly pilgrim or their son who messages in the evening reaches a real person fast",
      "Trust-building short videos — pre-departure seminar clips, group-leader and imam introductions, past pilgrims' written reviews on screen — never claiming Haram footage or a real trip",
      "A free Hajj 2027 readiness audit first: what a family finds when it searches for Hajj packages in your city today, plus a short monthly report of enquiries and where they came from"
    ],
    "extraImages": [
      {
        "after": "problem",
        "alt": "Muslim family with two children sitting together at a dining table at home in the evening, parents looking at a laptop showing pilgrimage travel packages",
        "caption": "One search, one family decision. The agency that appears with a complete profile, clear guidance pages and a working inquiry is the one the family trusts in that moment.",
        "src": "/images/services/nusuk-hajj-readiness-funnel-search.jpg"
      },
      {
        "after": "deliverables",
        "alt": "Smartphone on a wooden desk showing a friendly chat conversation with a travel agency about Hajj trip dates, a passport and printed itinerary beside it",
        "caption": "The booking is won in the reply, not in the advert: a family that gets a clear answer in minutes stops calling other agencies.",
        "src": "/images/services/nusuk-hajj-readiness-funnel-whatsapp.jpg"
      }
    ],
    "faqs": [
      {
        "a": "No — never. We are not a travel agency, not a visa agent, and not a Nusuk operator. We build the funnel that brings you qualified pre-registrations and inquiries. The travel itself, the visa, the Nusuk booking and the hotels stay entirely with you as the licensed agency working with your Saudi Nusuk operator.",
        "q": "Are you a Hajj travel agency?"
      },
      {
        "a": "No, and you should distrust any agency that does. Hajj places are quota-limited and set by the Saudi Ministry, booking happens only on Nusuk Hajj, and prices change. What we promise is the work that earns pre-registrations: guidance pages families trust, a profile they can find, and replies that arrive fast.",
        "q": "Can you guarantee us a Hajj place, a visa or a price?"
      },
      {
        "a": "No — we never claim Haram footage, never present a stock clip as a real trip, and never use a past pilgrim's words without permission. The videos show your operation, your group leader, your seminars and written reviews on screen. Trust is the whole business here, and a funnel that fakes it is not a funnel.",
        "q": "Do your videos show the Haram or real pilgrims?"
      },
      {
        "a": "The one-time funnel build is $1,000 to $2,000, plus a $399 to $699 monthly retainer for the December to May Hajj season. We start with a free Hajj 2027 readiness audit, so you see what families find today before deciding anything, and we confirm your exact figure before you commit.",
        "q": "How much does a Nusuk Hajj Readiness Funnel cost?"
      },
      {
        "a": "Yes — a small family-run agency is a common starting point. The funnel is built around your real capacity: the waitlist, the guidance pages and the WhatsApp flow all work whether you run one group a year or ten. A small agency that answers fast beats a large agency that does not answer at all.",
        "q": "We are a small family-run agency. Can this still work?"
      }
    ],
    "image": "/images/services/nusuk-hajj-readiness-funnel-hero.jpg",
    "imageAlt": "Warm modern travel agency office interior with a consultant desk, Hajj travel brochures, a large wall map of the Middle East and a framed certificate on the wall",
    "imageCaption": "The first pre-registration is decided in a search, not in the office: a family that finds an agency that explains the Nusuk process plainly is a family that inquires.",
    "isNew": true,
    "name": "Nusuk Hajj Readiness Funnel",
    "priceLabel": "$1,000–$2,000 build + $399–$699/mo",
    "priceNote": "The one-time funnel build is $1,000–$2,000, plus a $399–$699 monthly retainer for the December to May Hajj season. Start with the free Hajj 2027 readiness audit, see where you stand, and decide with the facts in front of you.",
    "problem": [
      "A family in Houston has been saving for years for their first Hajj — the parents, the grandmother and two adult children travelling together. It is the biggest decision the family will make all year: which group, which hotel, how far the walk to the Haram will be for the grandmother, and whether the price they are quoted today will still be the price when they pay. Verification for Hajj 2027 opened on Nusuk on 9 November 2026, and the family searches \"Hajj packages from Houston\" — and finds big aggregator sites, one agency whose website lists no groups at all, and a Facebook page last updated months ago. Nobody answers their message that evening. They give up and ask at the masjid instead. The small licensed agency three streets away that could have guided them never knew the family existed — because the family could not find it.",
      "The arithmetic makes the invisibility expensive. In 2023 more than 40,000 Americans applied for Hajj and only about 4,000 performed it, and in 2024 to 2026 only about 8,000 US pilgrims a year made the journey. In the UK, all 3,500 slots for Hajj 2025 filled within two hours, and Hajj 2026 sold out at record speed. A single extra pilgrim is worth thousands of dollars to an agency — US packages run from about $9,000 to $12,000, with premium tiers at $15,000 to $25,000 — so one or two extra pilgrims repay a whole year of a $399 to $699 monthly retainer. And the window is unforgiving: verification is already open, package sales open in early 2027, and the Day of Arafah falls around 15 May 2027. Yet most small Hajj agencies still run on referrals and masjid announcements, with no pre-registration page on Google and no specialist marketing serving them at all. So the gap stays open, in every city where families are searching for their next Hajj."
    ],
    "process": [
      {
        "text": "We search the way a family searches — \"Hajj packages from [your city]\", \"Nusuk Hajj verification\" — and report what they find: your profile, your pages, and the agencies Google shows instead of you.",
        "title": "Hajj 2027 readiness audit"
      },
      {
        "text": "Pre-registration waitlist, Nusuk guidance pages, tier-comparison pages, the WhatsApp inquiry funnel and trust-building videos, built with your approved wording and your real package details with a price-check date. We never sell Hajj packages, never guarantee a Hajj place, a visa or a price — booking happens only on Nusuk Hajj, and the quota is set by the Saudi Ministry.",
        "title": "We build the funnel"
      },
      {
        "text": "Pre-registrations arrive organised, with follow-up handled for you. Each month's report shows what came in and where it came from, so you can judge the funnel on your own groups filling up — especially as package sales open in early 2027.",
        "title": "Pilgrims reach you, you fill the group"
      }
    ],
    "proof": "The demand is the proof: more than 40,000 US applicants in 2023 against about 4,000 places, about 8,000 US pilgrims a year since, the UK's 3,500 slots gone in two hours for Hajj 2025, and 1,673,230 pilgrims in total for Hajj 2025. Against a $399 to $699 monthly retainer, one extra pilgrim — a package worth $9,000 to $25,000 — repays the whole season several times over. Verification for Hajj 2027 opened on 9 November 2026, so the agencies that are findable now take the pre-registrations. We start with a free Hajj 2027 readiness audit, so you see exactly what a family finds today before deciding anything.",
    "related": [
      "umrah-booking-funnel",
      "halal-local-seo"
    ],
    "short": "Done-for-you Nusuk readiness funnel for US, UK and Canadian Hajj travel agencies — pre-registration waitlist, step-by-step Nusuk guidance pages, package-tier comparison and a WhatsApp inquiry funnel that turns confused pilgrims into filled Hajj 2027 groups.",
    "slug": "nusuk-hajj-readiness-funnel"
  }  ,
  {
    "audiences": [
      "Women-only halal tour operators in the US, UK, Canada and Australia running ladies-only departures to Morocco, Turkey, Bosnia, Malaysia, Jordan and Uzbekistan",
      "Muslim women's retreat companies whose trips sell out by word of mouth but whose next departure is invisible on Google",
      "Founder-led operators of 2 to 10 people whose bookings still come only from Facebook groups and referrals",
      "Operators who need a booking funnel that understands modesty, prayer timings, halal meals and female guides — not a generic travel template"
    ],
    "deliverables": [
      "A page for every trip — dates, itinerary, hotel, halal meals, prayer timings, female guides, seats-left urgency and deposit amount — so a woman can decide without messaging five operators",
      "Waitlist and deposit capture: the woman who leaves her details first is the woman you confirm first — before the 12 to 16 seats are gone",
      "Local SEO pages for your city — \"women only halal tour from [your city]\" — plus Google Business Profile optimisation, so the search finds you first",
      "A WhatsApp inquiry and callback funnel, so a woman who messages in the evening about dates, rooms or the deposit gets a clear answer fast",
      "Trust-building short videos — destination scenery, your female guides, past travellers' written reviews on screen — never filming a traveller without written consent",
      "A 2027 departure calendar across 2 to 3 trips per operator, so a seasonal April-to-October business still earns a year-round retainer",
      "A free trip visibility audit first: what a woman finds when she searches for a women-only halal trip in your city today, plus a short monthly report of enquiries and where they came from"
    ],
    "extraImages": [
      {
        "after": "problem",
        "alt": "A laptop on a wooden desk showing a women-only group trip booking page with travel dates and hotel options, a folded travel map and a passport beside it, a steaming cup of tea",
        "caption": "One search, one decision. The operator that appears with a complete trip page, clear dates and a working inquiry is the one she trusts in that moment.",
        "src": "/images/services/sisterhood-travel-booking-funnel-search.jpg"
      },
      {
        "after": "deliverables",
        "alt": "Close-up of a smartphone on a desk showing a friendly chat with a travel operator about a ladies-only Morocco trip, a blank notebook with a pen and a small potted plant beside it",
        "caption": "The booking is won in the reply, not in the advert: a woman who gets a clear answer in minutes stops messaging other operators.",
        "src": "/images/services/sisterhood-travel-booking-funnel-whatsapp.jpg"
      }
    ],
    "faqs": [
      {
        "a": "No — never. We are not a tour operator, not a travel agent, and not a visa handler. We build the funnel that brings you qualified booking inquiries and deposits. The travel itself, the hotels, the guides and the visas stay entirely with you as the licensed operator.",
        "q": "Are you a tour operator?"
      },
      {
        "a": "No, and you should distrust any agency that does. A departure holds 12 to 16 seats, prices change, and safety and visas are never ours to promise. What we promise is the work that earns bookings: trip pages women trust, a profile they can find, and replies that arrive fast.",
        "q": "Can you guarantee our trips will sell out, or guarantee safety, visas or prices?"
      },
      {
        "a": "Only with written consent — never otherwise. The videos show your destinations, your female guides and your operation, with past travellers' written reviews on screen. A funnel that films women without permission is not a funnel we will build, and trust is the whole business here.",
        "q": "Do your videos show our travellers?"
      },
      {
        "a": "The one-time funnel build is $1,000 to $2,000, plus a $399 to $699 monthly retainer. We start with a free trip visibility audit and a free demo page for your next departure, so you see what women find today before deciding anything, and we confirm your exact figure before you commit.",
        "q": "How much does a Sisterhood Travel Booking Funnel cost?"
      },
      {
        "a": "Yes — that is exactly why the funnel is built around a calendar, not a single trip. Most departures run April to October, so we plan 2 to 3 trips per operator across the year, keep the waitlist warm between departures, and report every month on enquiries, deposits and where they came from.",
        "q": "Our trips are seasonal — April to October. Is a monthly retainer still worth it?"
      }
    ],
    "image": "/images/services/sisterhood-travel-booking-funnel-hero.jpg",
    "imageAlt": "Four Muslim women in hijab and modest dress walking through a Moroccan riad courtyard with carved arches, mosaic tiles and a fountain, seen from behind",
    "imageCaption": "The booking is decided in a search, not in the office: a woman who finds a trip page with dates, halal meals and prayer timings is a woman who inquires.",
    "isNew": true,
    "name": "Sisterhood Travel Booking Funnel",
    "priceLabel": "$1,000–$2,000 build + $399–$699/mo",
    "priceNote": "The one-time funnel build is $1,000–$2,000, plus a $399–$699 monthly retainer. Start with the free trip visibility audit, see where you stand, and decide with the facts in front of you.",
    "problem": [
      "A mother in London has been saving for a trip with her sister — her first holiday in years where she will not have to explain herself. She wants a ladies-only group, halal food she does not have to negotiate, prayer times built into the itinerary, and a female guide. She searches \"women only halal tour from London\" in the evening — and finds generic women-only agencies whose Morocco trips cost $4,295 to $5,616 per person and serve alcohol, a Facebook group she cannot join without approval, and one operator whose website lists no 2027 dates at all. Nobody answers her message that evening. She closes the laptop and asks in a WhatsApp group instead. The small licensed operator in her own city that could have taken her booking never knew she existed — because she could not find it.",
      "The arithmetic makes the invisibility expensive. A single departure holds only 12 to 16 seats, and one extra traveller is worth $1,285 to $2,699 to an operator — Morocco Sisters at $2,299 per person, Turkey Sisters at $2,699 — so two or three extra travellers repay a whole year of a $399 to $699 monthly retainer. The demand is proven, not promised: the UK's Muslim Women's Travel Group has 55,000 members, has taken more than 1,000 women to 36 destinations, runs 24 departures next year — nearly double — and every trip carries a waitlist, while Sakinah Retreats in Sydney has taken 2,000 women and sold out its 2026 retreats. Yet most small operators still run on word of mouth and Facebook groups, with no trip page on Google and no specialist marketing serving them at all. So the gap stays open, in every city where women are searching for their next trip."
    ],
    "process": [
      {
        "text": "We search the way a woman searches — \"women only halal tour from [your city]\", \"Muslim women's retreat\" — and report what she finds: your profile, your pages, and the operators Google shows instead of you.",
        "title": "Trip visibility audit"
      },
      {
        "text": "A page for every trip, the waitlist and deposit funnel, the WhatsApp inquiry funnel and trust-building videos, built with your approved wording and your real dates, hotels and prices with a price-check date. We never act as a tour operator, never guarantee a seat, a visa, a price or safety — and we never film a traveller without written consent.",
        "title": "We build the funnel"
      },
      {
        "text": "Enquiries arrive organised, with follow-up handled for you. Each month's report shows what came in and where it came from, so you can judge the funnel on your own departures filling up — especially as the April-to-October 2027 booking window opens.",
        "title": "Travellers reach you, you fill the departure"
      }
    ],
    "proof": "The demand is the proof: the UK's Muslim Women's Travel Group has 55,000 members, more than 1,000 women taken to 36 destinations, 24 departures planned next year and a waitlist on every trip; Sakinah Retreats has taken 2,000 women and sold out its 2026 retreats; and Mastercard-CrescentRating counts about 63 million Muslim women travellers spending about £75 billion in a year, with about 28% travelling solo. Against a $399 to $699 monthly retainer, two or three extra travellers — at $1,285 to $2,699 each — repay the whole year. The 2027 departures are already listed, so the operators that are findable now take the bookings. We start with a free trip visibility audit, so you see exactly what a woman finds today before deciding anything.",
    "related": [
      "umrah-booking-funnel",
      "ziyarat-group-booking-funnel"
    ],
    "short": "Done-for-you booking funnel for women-only halal travel operators and Muslim women's retreat companies — a page for every trip, seats-left urgency, waitlist and deposit capture, and a WhatsApp reply funnel that turns waitlisted demand into filled 2027 departures.",
    "slug": "sisterhood-travel-booking-funnel"
  }  ,
  {
    "audiences": [
      "Halal catering companies in the US, UK, Canada and Australia serving weddings, masjid iftars, corporate lunches and family events of 50 to 500 guests",
      "Halal meal-prep kitchens whose weekly boxes sell by word of mouth but whose subscription page is invisible on Google",
      "Founder-led kitchens of 2 to 10 people whose orders still come only from WhatsApp groups and masjid flyers",
      "Caterers who need an order funnel that understands the Ramadan calendar, zabiha certification and per-head pricing — not a generic catering template"
    ],
    "deliverables": [
      "A page for every event type — nikah and walima catering, corporate lunch, masjid iftar, and weekly meal-prep subscription — each with its menu, per-head price, minimum order and delivery area, so a family can decide without messaging three caterers",
      "An instant-quote and WhatsApp order funnel: the family that gets a clear quote first is the family that books first — and families ask two or three caterers in the same week",
      "Local SEO pages for your city — \"halal caterer near me\", \"halal meal prep [your city]\" — plus Google Business Profile optimisation, so the search finds you first",
      "Food-first short videos — dish close-ups, kitchen behind-the-scenes, family-box unboxing — the food is the star, and nobody is ever filmed without written consent",
      "A weekly subscription funnel — plans, pause and skip options, delivery-day reminders — so one subscriber keeps ordering every week instead of once",
      "A Ramadan calendar plan — iftar and suhoor bundles, Eid pre-orders, and the December-to-January booking window — built before the season, not during it",
      "A free catering visibility audit first: what a family finds when it searches for a halal caterer in your city today, plus a short monthly report of enquiries and where they came from"
    ],
    "extraImages": [
      {
        "after": "problem",
        "alt": "A laptop on a wooden desk showing a catering menu page with dish photos and prices, a blank notebook and a cup of tea beside it",
        "caption": "One search, one decision. The caterer that appears with a real menu, clear prices and a working quote form is the caterer the family contacts first.",
        "src": "/images/services/halal-catering-meal-prep-order-funnel-search.jpg"
      },
      {
        "after": "deliverables",
        "alt": "Close-up of a smartphone on a desk showing a friendly chat about a catering booking, a blank notebook with a pen and a small potted plant beside it",
        "caption": "The order is won in the reply, not in the advert: a family that gets a clear quote in minutes stops asking other caterers.",
        "src": "/images/services/halal-catering-meal-prep-order-funnel-whatsapp.jpg"
      }
    ],
    "faqs": [
      {
        "a": "No — never. We do not cook, pack or deliver a single dish, and we do not certify anything halal. We build the funnel that brings you qualified quote requests and orders. The cooking, the delivery, the food safety and the halal certification stay entirely with you as the licensed caterer, and only your own certification wording ever appears on the pages.",
        "q": "Do you cook the food or deliver it?"
      },
      {
        "a": "No, and you should distrust any agency that does. Guest counts change, prices change, and taste is never ours to promise. What we promise is the work that earns orders: event pages families trust, a profile they can find, quotes that arrive fast, and a monthly report of every enquiry and where it came from.",
        "q": "Can you guarantee bookings, events or subscribers?"
      },
      {
        "a": "The one-time funnel build is $1,000 to $2,000, plus a $399 to $699 monthly retainer. We start with a free catering visibility audit and a free demo menu page for your next event, so you see what families find today before deciding anything, and we confirm your exact figure before you commit.",
        "q": "How much does a Halal Catering & Meal-Prep Order Funnel cost?"
      },
      {
        "a": "Yes — that is exactly why the funnel covers both sides of the business. Ramadan and wedding season fill the calendar with events, and the weekly meal-prep subscriptions keep orders coming every week in between. We plan the iftar and Eid pre-order pages in December and January, then keep the subscription funnel working all year.",
        "q": "Our busiest season is Ramadan — is a monthly retainer worth it the rest of the year?"
      },
      {
        "a": "Only with written consent — never otherwise. The videos show your food: dish close-ups, the kitchen at work, and family-box unboxing. Showing the food is the whole point, and it needs nobody's face. A funnel that films staff or guests without permission is not a funnel we will build.",
        "q": "Will your videos show our kitchen staff or our customers?"
      }
    ],
    "image": "/images/services/halal-catering-meal-prep-order-funnel-hero.jpg",
    "imageAlt": "An elegant halal catering buffet with golden chafing dishes of biryani and kebabs, bowls of dates and fresh fruit, candles and flowers on a white tablecloth",
    "imageCaption": "The booking is decided in a search, not in the kitchen: a family that finds a complete menu page with per-head prices and a working quote form is a family that orders.",
    "isNew": true,
    "name": "Halal Catering & Meal-Prep Order Funnel",
    "priceLabel": "$1,000–$2,000 build + $399–$699/mo",
    "priceNote": "The one-time funnel build is $1,000–$2,000, plus a $399–$699 monthly retainer. Start with the free catering visibility audit, see where you stand, and decide with the facts in front of you.",
    "problem": [
      "A mother in Dearborn is planning her daughter's walima for 200 guests. She needs a halal caterer she can trust with her family's most important evening — zabiha-certified, on time, and honest about the per-head price. She searches \"halal caterer near me\" in the evening and finds a WhatsApp group invite, a blurry masjid-flyer photo, and one caterer whose page lists no menu, no price and no minimum order. She messages three caterers. One replies two days later. The event goes to the caterer who quoted first — not the best cook in the city, because the best cook never appeared in the search at all.",
      "The arithmetic makes the invisibility expensive. One iftar or walima event for 100 guests at $15 to $25 per head is $1,500 to $2,500 of revenue for a caterer — so a single extra event repays a whole year of a $399 to $699 monthly retainer. A weekly meal-prep subscriber at $100 to $150 a week is worth more than $5,000 a year, so two or three new subscribers do the same. The demand is proven, not promised: prepared-meal delivery is growing from $17.49 billion in 2025 to $38.18 billion by 2030, and the North America halal food market is heading from about $100 billion toward $226 billion by 2033. Ramadan 2027 begins around 8 February 2027, and families and masajid book their iftar catering in December and January — the window is open right now, and the caterers who are findable now take the bookings."
    ],
    "process": [
      {
        "text": "We search the way a family searches — \"halal caterer near me\", \"halal meal prep [your city]\", \"iftar catering\" — and report what it finds: your profile, your pages, and the caterers Google shows instead of you.",
        "title": "Catering visibility audit"
      },
      {
        "text": "A page for every event type, the instant-quote and WhatsApp order funnel, the weekly subscription funnel, and food-first videos, built with your approved wording and your real menus and prices with a price-check date. We never cook or deliver, never guarantee an event or a subscriber, and never film staff or guests without written consent.",
        "title": "We build the funnel"
      },
      {
        "text": "Quote requests and orders arrive organised, with follow-up handled for you. Each month's report shows what came in and where it came from, so you can judge the funnel on your own calendar filling up — especially as the Ramadan 2027 booking window opens.",
        "title": "Orders reach you, you cook and deliver"
      }
    ],
    "proof": "The demand is the proof: prepared-meal delivery grows from $17.49 billion in 2025 to $38.18 billion by 2030 at 16.9% a year, the meal-kit market from $39.4 billion to $45.3 billion in a single year, and the North America halal food market from about $100 billion toward $226 billion by 2033. Against a $399 to $699 monthly retainer, one extra 100-guest event at $15 to $25 per head — $1,500 to $2,500 — or two or three new weekly subscribers at $100 to $150 a week repay the whole year. Ramadan 2027 begins around 8 February 2027 and its catering bookings are taken in December and January, so the caterers who are findable now take the season. We start with a free catering visibility audit, so you see exactly what a family finds today before deciding anything.",
    "related": [
      "halal-catering-booking-funnel",
      "halal-meal-prep-funnel"
    ],
    "short": "Done-for-you order funnel for halal caterers and meal-prep kitchens — a page for every event, menu with per-head prices, an instant-quote and WhatsApp order funnel, and food-first videos that turn searches into booked events and weekly subscribers.",
    "slug": "halal-catering-meal-prep-order-funnel"
  }  ,
  {
    "audiences": [
      "Modest bridal boutiques in the US, UK and Canada selling long-sleeve, high-neck, hijab-friendly gowns to Muslim brides",
      "Nikkah-dress ateliers and small bridal designers whose appointments still come only from Instagram DMs and referrals",
      "Founder-led boutiques of 2 to 10 people with beautiful gowns and no page a bride can find on Google",
      "Boutiques that need a funnel that understands women-only appointments, female stylists, private fitting rooms and hijab-friendly styling — not a mainstream bridal template"
    ],
    "deliverables": [
      "Privacy-first appointment pages — women-only appointments, female stylists, private fitting rooms and hijab-friendly styling, written in the bride's own language, so she books without having to ask whether she will be comfortable",
      "A page for every collection — nikkah dresses, modest gowns, bridesmaid dresses and alterations — each with real photos of your own gowns, prices and appointment slots, so a bride can decide before she messages you",
      "Local SEO pages for your city — \"modest bridal boutique near me\", \"Muslim wedding dress [your city]\", \"nikkah dress [your city]\" — plus Google Business Profile optimisation, so the search finds you first",
      "An appointment-booking and WhatsApp inquiry funnel: the boutique that answers first and books the fitting first is the boutique that makes the sale — brides visit three or four boutiques in a single week",
      "Dignified short videos — gown showcases on mannequins, boutique tours, styling close-ups — the dresses are the star, and a fitting room is never filmed",
      "An engagement-season calendar plan — November to February is proposal season and brides buy 9 to 12 months before the wedding, so the 2027 bookings are taken now, not in spring",
      "A free bridal visibility audit first: what a bride finds when she searches for a modest bridal boutique in your city today, plus a short monthly report of appointments and where they came from"
    ],
    "extraImages": [
      {
        "after": "problem",
        "alt": "A laptop on a wooden desk showing a bridal boutique appointment page with modest ivory gowns and a booking calendar, a blank notebook and a cup of tea beside it",
        "caption": "One search, one decision. The boutique that appears with real gowns, clear prices and a working appointment calendar is the boutique the bride contacts first.",
        "src": "/images/services/modest-bridal-appointment-funnel-search.jpg"
      }
    ],
    "faqs": [
      {
        "a": "No — never. We do not sell a single dress, run a fitting, or take a bride's measurements. We build the funnel that brings you qualified appointment bookings. The gowns, the fittings, the alterations and the sale stay entirely with you as the licensed boutique, and only your own gowns and prices ever appear on the pages.",
        "q": "Do you sell the dresses or run the fittings?"
      },
      {
        "a": "No, and you should distrust any agency that does. Brides change their minds, dates change, and a sale is never ours to promise. What we promise is the work that earns appointments: pages brides trust, a profile they can find, replies that arrive fast, and a monthly report of every appointment and where it came from.",
        "q": "Can you guarantee appointments, sales or a full appointment book?"
      },
      {
        "a": "The one-time funnel build is $1,000 to $2,000, plus a $399 to $699 monthly retainer. We start with a free bridal visibility audit and a free 30-second showcase Reel of one of your own gowns, so you see what brides find today before deciding anything, and we confirm your exact figure before you commit.",
        "q": "How much does a Modest Bridal Appointment Funnel cost?"
      },
      {
        "a": "Instagram reaches the brides who already follow you — it never reaches the bride who moved to your city last month and is searching Google tonight for a modest bridal boutique near her. The funnel puts your gowns in front of that bride, answers her appointment request in minutes, and keeps the bookings coming long after the post has stopped reaching anyone.",
        "q": "Our appointments already come from Instagram — why do we need a funnel?"
      },
      {
        "a": "Only with written consent — never otherwise. The videos show your gowns: showcases on mannequins, boutique tours, styling close-ups. A fitting room is never filmed, and no bride is ever shown trying on a dress without her written permission. A funnel that films brides without consent is not a funnel we will build.",
        "q": "Will your videos show our brides?"
      }
    ],
    "image": "/images/services/modest-bridal-appointment-funnel-hero.jpg",
    "imageAlt": "Four long-sleeve, high-neck ivory bridal gowns with lace on mannequins and a clothing rail in a bright boutique, with a chair, a round mirror and fresh flowers",
    "imageCaption": "The appointment is decided in a search, not in the shop: a bride who finds a boutique page with real gowns, women-only appointments and a working calendar is a bride who books.",
    "isNew": true,
    "name": "Modest Bridal Appointment Funnel",
    "priceLabel": "$1,000–$2,000 build + $399–$699/mo",
    "priceNote": "The one-time funnel build is $1,000–$2,000, plus a $399–$699 monthly retainer. Start with the free bridal visibility audit, see where you stand, and decide with the facts in front of you.",
    "problem": [
      "A bride in Dearborn is getting married next summer. She wants a modest gown — long sleeves, a high neck, a dress she can wear with hijab — and a boutique where she can try it on in a private fitting room with a female stylist, without a man walking past the curtain. She searches \"modest bridal boutique near me\" in the evening and finds a mainstream salon's strapless-gown page, an Instagram account with no address, and one boutique whose page lists no gowns, no prices and no way to book an appointment. She messages three boutiques. One replies two days later. The appointment goes to the boutique that answered first — not the best designer in the city, because the best designer never appeared in the search at all.",
      "The arithmetic makes the invisibility expensive. The average wedding dress costs $2,100, and alterations add $700 to $1,000 more — so one extra sale is worth about $2,800 to $3,100 to a boutique, which repays a whole year of a $399 to $699 monthly retainer. The demand is proven, not promised: engagement season runs November to February, brides buy their dress 9 to 12 months before the wedding, and \"modest Muslim wedding dresses\" search interest spiked to 97 in February 2026 after sitting at zero through 2025. The Islamic clothing market is heading from $300 billion in 2024 toward $500 billion by 2033, and bridal wear from $15.6 billion toward $24 billion by 2035 — yet no specialist agency serves modest boutiques at all. The brides are searching now. The only question is whether they can find you."
    ],
    "process": [
      {
        "text": "We search the way a bride searches — \"modest bridal boutique near me\", \"Muslim wedding dress [your city]\", \"nikkah dress [your city]\" — and report what she finds: your profile, your pages, and the boutiques Google shows instead of you.",
        "title": "Bridal visibility audit"
      },
      {
        "text": "Privacy-first appointment pages for every collection, the booking and WhatsApp inquiry funnel, the local search pages and Google Business Profile work, and dignified gown-showcase videos, built with your approved wording and your real gowns and prices with a price-check date. We never sell a dress, never guarantee a sale or an appointment, and never film a fitting room or a bride without written consent.",
        "title": "We build the funnel"
      },
      {
        "text": "Appointment requests arrive organised, with follow-up handled for you. Each month's report shows what came in and where it came from, so you can judge the funnel on your own appointment book filling up — especially as the engagement-season bookings for 2027 are taken now.",
        "title": "Appointments reach you, you dress the bride"
      }
    ],
    "proof": "The demand is the proof: the average wedding dress is $2,100 and alterations add $700 to $1,000, so one extra sale — about $2,800 to $3,100 — repays a whole year of a $399 to $699 monthly retainer. Engagement season runs November to February, brides buy 9 to 12 months before the wedding, and \"modest Muslim wedding dresses\" search interest spiked to 97 in February 2026 after sitting at zero through 2025. The Islamic clothing market grows from $300 billion in 2024 toward $500 billion by 2033, and bridal wear from $15.6 billion toward $24 billion by 2035, in a market so fragmented that the top 20 brands hold under 30% of it. The 2027 appointments are being booked now, so the boutiques that are findable now take them. We start with a free bridal visibility audit, so you see exactly what a bride finds today before deciding anything.",
    "related": [
      "halal-wedding-booking",
      "modest-salon-booking-funnel"
    ],
    "short": "Done-for-you appointment funnel for modest bridal boutiques and nikkah-dress ateliers — local SEO and Google Business Profile, privacy-first appointment pages, and a WhatsApp reply funnel that turns evening searches into booked fittings.",
    "slug": "modest-bridal-appointment-funnel"
  }  ,
  {
    "audiences": [
      "Small Muslim-owned halal supplement brands in the US, UK, Canada and Australia selling multivitamins, collagen, black seed oil, omega-3, vitamin D3 and kids gummies on Shopify, Amazon or TikTok Shop",
      "Founder-led brands of 2 to 10 people whose listings sell on referrals while the halal story — the certifier, the capsule source, the ingredients — is nowhere a buyer can find it",
      "Brands already selling $2,000 to $10,000 a month that are too small for the big Muslim-marketing agencies and too halal for a generic supplement agency",
      "Brands that need a funnel that understands HPMC capsules, pectin gummies, lichen D3 and zabiha or marine collagen — and the platform rules that punish a single wrong health claim"
    ],
    "deliverables": [
      "Certification-story product pages — every product gets a page that says plainly who certified it, what the capsules are made of and where the collagen comes from, in the brand's own approved wording, so a buyer trusts the bottle before she buys it",
      "Local and product SEO pages — \"halal vitamins\", \"halal collagen\", \"halal supplements near me\" and a page for every product, plus Google Business Profile work, so the search finds your brand first",
      "A subscription and refill funnel — subscribe and save, refill reminders and review requests that turn a one-time buyer into a 6 to 12 month subscriber, because repeat purchase is the whole business",
      "TikTok Shop creator content — short label walkthroughs, ingredient explainers and founder stories made for the creators who sell your product, with approved claims only and the category documents checked first",
      "12 Shorts and Reels a month — \"what is inside this capsule\" explainers, founder stories and customer reviews on screen, product and label only, never a medical claim",
      "An order and WhatsApp inquiry funnel — the brand that answers a certification question in minutes is the brand the buyer orders from, while the brand that replies two days later has already lost her",
      "A free supplement visibility audit first: what a buyer finds when she searches for your product today, plus a free 30-second demo Reel of your hero product, and a short monthly report of orders and where they came from"
    ],
    "extraImages": [
      {
        "after": "problem",
        "alt": "A laptop on a light wooden desk showing a blurred supplement shop page with plain product bottles, a blank open notebook and a cup of green tea beside it",
        "caption": "One search, one decision. The brand that appears with a clear halal story, real prices and a working subscription is the brand the buyer orders from.",
        "src": "/images/services/halal-supplement-sales-funnel-search.jpg"
      }
    ],
    "faqs": [
      {
        "a": "No — never. We do not make, sell or ship a single bottle, and we never write a health claim, a cure or a results promise. We build the funnel that brings you qualified orders and subscribers. The products, the formulation, the certification and the sale stay entirely with you as the licensed brand, and only your own certification wording and approved claims ever appear on the pages.",
        "q": "Do you sell the supplements or make health claims?"
      },
      {
        "a": "No, and you should distrust any agency that does. Buyers change their minds, platforms change their rules, and a subscription is never ours to promise. What we promise is the work that earns orders: pages buyers trust, a profile they can find, creator content that explains the product honestly, and a monthly report of every order and where it came from.",
        "q": "Can you guarantee orders, subscribers or a sold-out launch?"
      },
      {
        "a": "The one-time funnel build is $1,000 to $2,000, plus a $399 to $699 monthly retainer. We start with a free supplement visibility audit and a free 30-second demo Reel of your hero product, so you see what buyers find today before deciding anything, and we confirm your exact figure before you commit.",
        "q": "How much does a Halal Supplement Sales Funnel cost?"
      },
      {
        "a": "Amazon and TikTok reach the buyers who already found you — they never reach the buyer who moved to your city last month and is searching Google tonight for halal vitamins she can trust. The funnel puts your certification story in front of that buyer, answers her question in minutes, and keeps the orders and refills coming long after the listing has stopped ranking.",
        "q": "Our sales already come from Amazon and TikTok Shop — why do we need a funnel?"
      },
      {
        "a": "Never. The videos show the product and the label: ingredient explainers, \"what is inside this capsule\" walkthroughs, founder stories and customer reviews on screen. No dosage advice, no treatment claim, no before-and-after, and no claim your certifier has not approved. A funnel that risks your TikTok Shop or Amazon account with a wrong claim is not a funnel we will build.",
        "q": "Will your videos make medical claims about our products?"
      }
    ],
    "image": "/images/services/halal-supplement-sales-funnel-hero.jpg",
    "imageAlt": "Amber glass supplement bottles and white jars with blank cream labels, golden softgel capsules and white capsules in a ceramic dish, and a small wooden bowl of black seeds on a light oak table",
    "imageCaption": "The order is decided in a search, not on the shelf: a buyer who finds a product page with the certification story, the capsule source and a working subscription is a buyer who orders.",
    "isNew": true,
    "name": "Halal Supplement Sales Funnel",
    "priceLabel": "$1,000–$2,000 build + $399–$699/mo",
    "priceNote": "The one-time funnel build is $1,000–$2,000, plus a $399–$699 monthly retainer. Start with the free supplement visibility audit and a free 30-second demo Reel of your hero product, see where you stand, and decide with the facts in front of you.",
    "problem": [
      "A mother in Toronto is looking for a halal vitamin D3 for her children and a halal collagen for herself. She knows ordinary vitamins can hide pork gelatin capsules and D3 made from lanolin, so she searches \"halal vitamins for kids\" and \"halal collagen\" in the evening and finds a big generic brand, an Amazon listing with no certification story, and one small halal brand whose page lists no certifier, no capsule source and no subscription. She messages two brands with one question — who certified this, and what is the capsule made of? One answers the same evening. The order goes to the brand that answered first — not the best formula in the market, because the best formula never appeared in the search at all.",
      "The arithmetic makes the invisibility expensive. One supplement bottle sells for about $25 to $35 a month, and a subscriber stays 6 to 12 months — so a single new subscriber is worth roughly $150 to $420 to a brand, and 8 to 10 new subscribers a month repay a whole year of a $399 to $699 monthly retainer. The demand is proven, not promised: the halal nutritional supplements market grows from about $6.25 billion in 2025 toward $11.03 billion by 2032, collagen alone from $12 to $13 billion toward $30 billion by 2034, and on TikTok Shop a German black seed oil sold about €1.9 million through some 1,800 creators while a UK halal collagen bundle sold £764,300 through 885 creators. January brings the New Year health-resolutions wave and Ramadan 2027 begins around 8 February 2027 — the brands that are findable in December take both seasons."
    ],
    "process": [
      {
        "text": "We search the way a buyer searches — \"halal vitamins\", \"halal collagen\", \"halal supplements near me\" — and report what she finds: your listings, your pages, and the brands Google and TikTok show instead of you.",
        "title": "Supplement visibility audit"
      },
      {
        "text": "Certification-story product pages for every product, the subscription and refill funnel, the local search pages and Google Business Profile work, and the first month of Shorts, built with your approved wording, your real certification documents and your real prices with a price-check date. We never sell a supplement, never make a health claim, and never give dosage or medical advice.",
        "title": "We build the funnel"
      },
      {
        "text": "Order and subscription requests arrive organised, with follow-up handled for you. Each month's report shows what came in and where it came from, so you can judge the funnel on your own orders growing — especially as the January resolutions wave and Ramadan 2027 arrive.",
        "title": "Orders reach you, you ship the bottles"
      }
    ],
    "proof": "The demand is the proof: the halal nutritional supplements market grows from about $6.25 billion in 2025 toward $11.03 billion by 2032 at 8.45% a year, and collagen alone from $12 to $13 billion toward $30 billion by 2034. On TikTok Shop, a German black seed oil sold about €1.9 million through some 1,800 creators and a UK halal collagen bundle sold £764,300 through 885 creators — small halal brands selling through creators, not ad budgets. Against a $399 to $699 monthly retainer, one bottle at $25 to $35 a month kept for 6 to 12 months is $150 to $420 per subscriber, so 8 to 10 new subscribers a month repay the whole year. January brings the resolutions wave and Ramadan 2027 begins around 8 February 2027, so the brands that are findable in December take both seasons. We start with a free supplement visibility audit, so you see exactly what a buyer finds today before deciding anything.",
    "related": [
      "halal-supplements-funnel",
      "halal-beauty-sales-funnel"
    ],
    "short": "Done-for-you sales funnel for small halal supplement and vitamin brands — certification-story product pages, local SEO, a subscription and refill funnel, TikTok Shop creator content and 12 Shorts a month that turn searches into orders and one-time buyers into subscribers.",
    "slug": "halal-supplement-sales-funnel"
  }  ,
  {
    "audiences": [
      "Muslim-friendly Airbnb and Vrbo hosts with 1 to 10 properties in the US, UK, Canada, Australia, Turkey, Malaysia and the UAE",
      "Small property-management teams whose listings depend entirely on Airbnb or Vrbo and pay 15.5% on every single booking",
      "Hosts whose guests keep asking the same questions — prayer mat, Qibla direction, halal kitchen, no-pork and no-alcohol rules — and get no clear answer anywhere on the listing",
      "Hosts planning their 2027 season now who want repeat guests they can reach directly, instead of renting them back from a platform every time"
    ],
    "deliverables": [
      "A direct-booking website of your own — your properties, your prices, your house rules, built to take inquiries and bookings beside your Airbnb listing, never instead of it",
      "A landing page for every property — the prayer mat and Qibla direction, the halal kitchen utensils, the no-pork and no-alcohol house rules, the distance to the nearest masjid, and the family-privacy features, in the host's own words",
      "Local search pages and Google Business Profile work — \"Muslim friendly stay [your city]\", \"halal Airbnb [your city]\", \"prayer-friendly apartment near [masjid]\" — so the search finds your properties first",
      "A WhatsApp inquiry and direct-booking funnel — the family that messages three hosts books with the one that answers first with a clear price, the dates and the prayer-space answer",
      "A repeat-guest email list — Airbnb never gives you the guest's contact, so your own list is the only way a happy family books again at zero acquisition cost",
      "Property-tour short videos — the rooms, the kitchen, the prayer corner, filmed with the property empty, so a family can see the stay before she books it",
      "A free direct-booking audit first: what a family finds when she searches for a Muslim-friendly stay in your city today, plus a free demo booking page for one property, and a short monthly report of inquiries and where they came from"
    ],
    "extraImages": [
      {
        "after": "problem",
        "alt": "A laptop on a light wooden desk showing a blurred holiday-rental booking page, a blank open notebook with a pen, a folded prayer mat and a small potted plant beside it",
        "caption": "One search, one decision. The host who appears with clear Muslim-friendly features, real prices and a working booking page is the host the family books with.",
        "src": "/images/services/halal-stay-direct-booking-funnel-search.jpg"
      }
    ],
    "faqs": [
      {
        "a": "No — never. We do not manage a property, take a booking or touch a payment. We build the funnel that brings you qualified direct inquiries and bookings. The property, the calendar, the house rules, the payments and the guest stay entirely with you as the host, and only your own prices, policies and house rules ever appear on the pages.",
        "q": "Do you manage the property or handle bookings and payments?"
      },
      {
        "a": "No, and you should distrust any agency that does. Guests change their minds, seasons turn, and a booking is never ours to promise. We also never call a stay \"halal certified\" — we show only your own Muslim-friendly features: the prayer mat, the Qibla direction, the halal utensils and the no-pork and no-alcohol rules, in your own words.",
        "q": "Can you guarantee bookings or call our stays halal certified?"
      },
      {
        "a": "The one-time funnel build is $750 to $1,500, plus a $299 to $499 monthly retainer. We start with a free direct-booking audit and a free demo booking page for one of your properties, so you see what families find today before deciding anything, and we confirm your exact figure before you commit.",
        "q": "How much does a Halal Stay Direct-Booking Funnel cost?"
      },
      {
        "a": "Airbnb reaches the guests who found you — it never reaches the family who moved to your city last month and is searching Google tonight for a Muslim-friendly stay she can trust. The funnel puts your properties in front of that family, answers her prayer-space question in minutes, and keeps direct bookings and repeat guests coming long after the listing has stopped ranking. Every direct booking saves the 15.5% fee.",
        "q": "We already list on Airbnb — why do we need a direct-booking funnel?"
      },
      {
        "a": "Never. The videos show the property empty: the rooms, the kitchen, the prayer corner, the street outside. No guest is ever filmed or photographed, and no family is ever named. A funnel that films guests without permission is not a funnel we will build, and a host whose trust is her business cannot afford one.",
        "q": "Will you film our guests?"
      }
    ],
    "image": "/images/services/halal-stay-direct-booking-funnel-hero.jpg",
    "imageAlt": "A bright short-term rental apartment living room with a cream sofa, a folded patterned prayer mat and a small brass Qibla compass on a wooden side table, and greenery by large windows",
    "imageCaption": "The booking is decided in a search, not on the platform: a family who finds a property page with the prayer mat, the Qibla direction and a working booking button is a family who books direct.",
    "isNew": true,
    "name": "Halal Stay Direct-Booking Funnel",
    "priceLabel": "$750–$1,500 build + $299–$499/mo",
    "priceNote": "The one-time funnel build is $750–$1,500, plus a $299–$499 monthly retainer. Start with the free direct-booking audit and a free demo booking page for one of your properties, see where you stand, and decide with the facts in front of you.",
    "problem": [
      "A Muslim family in London is planning a week in Toronto with two children. She wants a place where the children can pray, a kitchen where no pork has ever been cooked, and a host who answers before the flight is booked. She searches \"Muslim friendly stay Toronto\" and \"halal Airbnb Toronto\" in the evening and finds a dozen generic listings, a platform page with no prayer information at all, and one host whose page mentions a prayer mat but lists no prices and no way to book direct. She messages three hosts. One replies the same evening with the price, the dates and the prayer-space answer. The booking goes to the host who answered first — not the nicest apartment in the city, because the nicest apartment never appeared in the search at all.",
      "The arithmetic makes the invisibility expensive. A $600 three-night booking costs the host about $93 in Airbnb fees at 15.5% — and Booking.com takes up to 23% while Vrbo moved to 12% in late 2026 — so 3 to 4 direct bookings a month repay a whole year of a $299 to $499 monthly retainer, and the host keeps the saving on every booking after that. The demand is proven, not promised: the halal tourism market grows from $232.91 billion in 2025 toward $249.21 billion in 2026 and $336.99 billion by 2031, direct bookings rose 90% year on year, and shifting just 20% of bookings direct saves over $1,800 a year on a $60,000 portfolio. December is when hosts plan the 2027 season. The hosts who are findable now take it."
    ],
    "process": [
      {
        "text": "We search the way a family searches — \"Muslim friendly stay [your city]\", \"halal Airbnb [your city]\", \"prayer-friendly apartment near [masjid]\" — and report what she finds: your listings, your pages, and the hosts Google shows instead of you.",
        "title": "Direct-booking audit"
      },
      {
        "text": "Your own direct-booking website, a landing page for every property, the local search pages and Google Business Profile work, and the first property-tour videos, built with your approved wording, your real house rules and your real prices with a price-check date. We never manage a property, never handle a booking or a payment, and never call a stay halal certified.",
        "title": "We build the funnel"
      },
      {
        "text": "Direct inquiries arrive organised, with follow-up handled for you. Each month's report shows what came in and where it came from, so you can judge the funnel on your own calendar filling up — especially as the 2027 season is planned now, in December.",
        "title": "Bookings reach you, you host the family"
      }
    ],
    "proof": "The demand is the proof: the halal tourism market grows from $232.91 billion in 2025 toward $249.21 billion in 2026 and $336.99 billion by 2031, and \"vacation rentals with prayer facilities\" is a named segment inside it. HalalBooking alone did $89 million of gross booking value in 2025, up 23%, across 13,176 properties in 98 countries — and Muslim-friendly Airbnb listings in Tokyo, Manila and Malaysia already advertise prayer mats, Qibla compasses and halal utensils, some charging a halal set as a paid add-on. Against a $299 to $499 monthly retainer, one $600 three-night booking kept direct saves about $93 in Airbnb fees, so 3 to 4 direct bookings a month repay the whole year — and hosts report saving $500 to $2,000 per property a year. December is when hosts plan the 2027 season, so the hosts who are findable now take it. We start with a free direct-booking audit, so you see exactly what a family finds today before deciding anything.",
    "related": [
      "halal-direct-booking-funnel",
      "sisterhood-travel-booking-funnel"
    ],
    "short": "Done-for-you direct-booking funnel for Muslim-friendly short-term rental hosts and small property managers — your own booking website, local SEO, property pages that show the prayer mat, Qibla direction and halal kitchen, and a WhatsApp reply funnel that turns evening searches into direct bookings without the 15.5% platform fee.",
    "slug": "halal-stay-direct-booking-funnel"
  }  ,
  {
    "audiences": [
      "Muslim-owned independent pharmacies in the US, UK and Canada — retail and compounding, in Dearborn, Houston, New Jersey, New York, Chicago, London and Toronto",
      "Pharmacies sitting near a closed chain location, watching thousands of displaced patients search for a new pharmacy and finding a chain instead",
      "Pharmacies with Arabic or Urdu-speaking pharmacists whose community cannot find them on Google, because nothing on their page says so",
      "Pharmacies offering free delivery, vaccines, clinic services or compounding whose services are invisible online — patients ask for them in person, never in a search"
    ],
    "deliverables": [
      "A 2-minute prescription-transfer landing page — the patient gives her name and her old pharmacy only, and the transfer is done by your pharmacy, so she never has to phone the old one herself",
      "Local search pages and Google Business Profile work — \"pharmacy near me\", \"Muslim pharmacy near me\" and \"halal pharmacy near me\" — so the search finds your pharmacy first",
      "Free-delivery, vaccine and clinic-service pages — every service you offer gets its own page with real hours, real prices and a working transfer button",
      "Halal-medication pages in your own approved wording — pork-gelatin capsules, alcohol-based syrups, halal-certified vitamins and Ramadan fasting with medication timing, answered the way a careful family wants to hear them",
      "An Arabic and Urdu-speaking pharmacist angle — pages and videos that say plainly that patients can ask in their own language, because trust starts in the language she thinks in",
      "Trust-building short videos — a pharmacist introduction and a \"how the transfer works\" explainer, filmed at the counter and the shelves, never a patient and never a prescription",
      "A free transfer visibility audit first: what a patient finds when she searches for a pharmacy in your area today, plus a free demo transfer page for your pharmacy, and a short monthly report of transfers and where they came from"
    ],
    "extraImages": [
      {
        "after": "problem",
        "alt": "A laptop on a light wooden desk showing a blurred pharmacy search page, a blank open notebook with a pen, a small plain white medicine bottle and a cup of tea beside it",
        "caption": "One search, one decision. The pharmacy who appears with a clear halal-medication story, free delivery and a working transfer page is the pharmacy the patient transfers to.",
        "src": "/images/services/halal-pharmacy-transfer-funnel-search.jpg"
      }
    ],
    "faqs": [
      {
        "a": "No — never. We do not dispense medicine, sell a single tablet or give medical advice of any kind. We build the funnel that brings you qualified transfer inquiries. The dispensing, the counselling, the vaccines and the sale stay entirely with you as the licensed pharmacy, and only your own approved wording ever appears on the pages. We also never collect patient health information in a form.",
        "q": "Do you dispense medicine or give medical advice?"
      },
      {
        "a": "No, and you should distrust any agency that does. Patients change their minds, insurance plans change, and a transfer is never ours to promise. What we promise is the work that earns transfers: pages patients trust, a profile they can find, a transfer form that takes two minutes, and a monthly report of every inquiry and where it came from.",
        "q": "Can you guarantee transferred patients or a full prescription book?"
      },
      {
        "a": "The one-time funnel build is $1,000 to $2,000, plus a $399 to $699 monthly retainer. We start with a free transfer visibility audit and a free demo transfer page for your pharmacy, so you see what patients find today before deciding anything, and we confirm your exact figure before you commit.",
        "q": "How much does a Halal Pharmacy Transfer Funnel cost?"
      },
      {
        "a": "Referrals reach the people who already know you — they never reach the family who moved to your city last month, whose chain pharmacy just closed, and who is searching Google tonight for a Muslim pharmacy she can trust. The funnel puts your pharmacy in front of that family, answers her halal-medication question in minutes, and keeps the transfers coming long after the referral has stopped.",
        "q": "Our patients come from referrals and walk-ins — why do we need a funnel?"
      },
      {
        "a": "Never. The videos show your pharmacist and your pharmacy: a pharmacist introduction, a transfer explainer, the counter and the shelves — never a patient, never a prescription, and never a face that has not given written consent. A funnel that films patients without permission is not a funnel we will build, and a pharmacy whose trust is its business cannot afford one.",
        "q": "Will your videos film our patients?"
      }
    ],
    "image": "/images/services/halal-pharmacy-transfer-funnel-hero.jpg",
    "imageAlt": "A pharmacist in a white coat and modest hijab seen from behind at a wooden pharmacy counter, arranging plain white medicine boxes, with shelves of blank-labelled bottles and boxes behind her",
    "imageCaption": "The transfer is decided in a search, not at the counter: a patient who finds a pharmacy page that answers the halal-medication question and offers a 2-minute transfer is a patient who transfers.",
    "isNew": true,
    "name": "Halal Pharmacy Transfer Funnel",
    "priceLabel": "$1,000–$2,000 build + $399–$699/mo",
    "priceNote": "The one-time funnel build is $1,000–$2,000, plus a $399–$699 monthly retainer. Start with the free transfer visibility audit and a free demo transfer page for your pharmacy, see where you stand, and decide with the facts in front of you.",
    "problem": [
      "A mother in Dearborn has filled her family's prescriptions at the same chain pharmacy for six years. One morning the doors are locked for good — the chain has closed, and the nearest branch is twenty minutes away with a queue out of the door. That evening she searches \"pharmacy near me\" and \"Muslim pharmacy near me\" and finds a dozen generic listings, a chain page with no transfer information at all, and one small independent pharmacy whose page says nothing about halal medication, nothing about delivery, and no way to transfer in two minutes. She messages two pharmacies with one question — can you move my prescriptions, and do you understand what is in them? One replies the same evening. The transfer goes to the pharmacy that answered first — not the best pharmacy in the city, because the best pharmacy never appeared in the search at all.",
      "The arithmetic makes the invisibility expensive. One closed pharmacy leaves about 3,000 patients and about 35,000 prescriptions looking for a new home, and in 2025 alone more than 2,000 pharmacies closed — closures rose from 1,764 in 2021 to 3,929 in 2025. The patients did not disappear: prescriptions per surviving store rose from about 70,000 in 2023 to about 78,000 in 2026, up 11.3%. A regular patient with a chronic condition fills 12 or more prescriptions a year and stays for years, so 5 to 10 new transferred patients a month repay a whole year of a $399 to $699 monthly retainer — and every refill after that is repeat business on a funnel that already exists."
    ],
    "process": [
      {
        "text": "We search the way a patient searches — \"pharmacy near me\", \"Muslim pharmacy near me\", \"halal pharmacy near me\" — and report what she finds: your pharmacy, your pages, and the pharmacies Google shows instead of you, including which closed chain nearby is sending patients your way.",
        "title": "Transfer visibility audit"
      },
      {
        "text": "The 2-minute transfer page, the local search pages and Google Business Profile work, the free-delivery and vaccine service pages, the halal-medication pages and the first trust videos, built with your approved wording, your real services and your real hours. We never dispense medicine, never give medical advice, and never collect patient health information in a form. Paid pharmacy ads need LegitScript certification, so our angle is organic and local — which is why this funnel fits our no-paid-ads rule exactly.",
        "title": "We build the funnel"
      },
      {
        "text": "Transfer requests arrive organised, with follow-up handled for you. Each month's report shows what came in and where it came from, so you can judge the funnel on your own prescription book growing — especially as the December to January flu, vaccine and deductible-reset window brings patients who are switching anyway.",
        "title": "Transfers reach you, you dispense"
      }
    ],
    "proof": "The demand is the proof: Rite Aid closed all of its locations after its May 2025 Chapter 11 filing, more than 2,000 pharmacies closed in 2025, and closures rose from 1,764 in 2021 to 3,929 in 2025 (IQVIA, July 2026). Each closed pharmacy leaves about 3,000 patients and about 35,000 prescriptions looking for a new home, and prescriptions per surviving store rose from about 70,000 in 2023 to about 78,000 in 2026, up 11.3%. Congress passed the CAA 2026 in February 2026 — the largest pharmacy benefit manager reform in US history — easing the reimbursement pressure on independents. There are 18,960 independent pharmacies in a $103 billion combined marketplace (NCPA 2025 Digest), and Muslim-owned examples are already there — Palm, SaveMax and MedGo in Dearborn, Altera Pharmacy in Houston for retail, specialty and compounding, Alsedra Pharmacy in Houston serving the Arabic community in Arabic and English — yet no Muslim-specific pharmacy-marketing specialist exists. Generic pharmacy agencies charge $600 to $2,500 a month and never mention halal medication. December to January is flu and vaccine season with new-year insurance and deductible resets — the window when patients switch pharmacies every year. We start with a free transfer visibility audit, so you see exactly what a patient finds today before deciding anything.",
    "related": [
      "halal-supplements-funnel",
      "clinic-shorts-retainer"
    ],
    "short": "Done-for-you patient-transfer funnel for Muslim-owned independent pharmacies — local SEO and Google Business Profile, a 2-minute prescription-transfer page, free-delivery and vaccine service pages, and trust videos that turn a closed chain pharmacy into your new patients.",
    "slug": "halal-pharmacy-transfer-funnel"
  }  ,
  {
    "audiences": [
      "Muslim-run youth cricket academies in the US, UK and Canada — weekend and after-school coaching, summer camps and girls' batches, in Dallas, Houston, New Jersey, New York, Chicago, the Bay Area, Seattle, Toronto and London",
      "Academies run by ex-players and coaches whose marketing is still WhatsApp groups and word of mouth, while the parents they need are searching Google",
      "Academies with girls' batches, modest kit and female coaches whose faith-aware offer is invisible online — parents cannot find what the academy never says",
      "Academies opening a new season, camp or age group that need enrollments before the first session, not after it"
    ],
    "deliverables": [
      "A free-trial-class booking funnel — the parent books a trial in two minutes, with the day, the time and the age group already chosen, and the academy answers first",
      "Local search pages and Google Business Profile work — \"cricket academy near me\", \"youth cricket coaching [city]\" and \"girls cricket academy near me\" — so the search finds your academy first",
      "Faith-aware landing pages — prayer breaks, Ramadan-adjusted timings, modest kit and female coaches for girls' batches, and halal snacks at camps, written plainly so a parent knows before she asks",
      "Season and camp pages — every season, camp and age group gets its own page with real dates, real fees and a working trial button",
      "Coaching short videos — drills, trial-day clips and a coach introduction, filmed at the nets and the ground, never a child without written parental consent",
      "A free enrollment visibility audit first: what a parent finds when she searches for a cricket academy in your area today, plus a free demo trial page for your academy, and a short monthly report of trial bookings and where they came from"
    ],
    "extraImages": [
      {
        "after": "problem",
        "alt": "A laptop on a light wooden desk showing a blurred cricket academy search page, a blank open notebook with a pen, a red leather cricket ball and a cup of tea beside it",
        "caption": "One search, one decision. The academy who appears with a clear trial offer, real fees and a working booking page is the academy the parent books with.",
        "src": "/images/services/cricket-enrollment-funnel-search.jpg"
      }
    ],
    "faqs": [
      {
        "a": "No — never. We do not coach a single child, run a session or pick a team. We build the funnel that brings you qualified trial bookings and enrollments. The coaching, the selection, the camps and the care of the children stay entirely with you and your coaches, and only your own approved wording ever appears on the pages.",
        "q": "Do you coach cricket or run the academy?"
      },
      {
        "a": "No, and you should distrust any agency that does. Parents change their minds, children change their minds, and a selection or a professional contract is never ours to promise. What we promise is the work that earns enrollments: pages parents trust, a profile they can find, a trial form that takes two minutes, and a monthly report of every booking and where it came from.",
        "q": "Can you guarantee enrollments or a professional contract for my child?"
      },
      {
        "a": "The one-time funnel build is $1,000 to $2,000, plus a $399 to $699 monthly retainer. We start with a free enrollment visibility audit and a free demo trial page for your academy, so you see what parents find today before deciding anything, and we confirm your exact figure before you commit.",
        "q": "How much does a Cricket Enrollment Funnel cost?"
      },
      {
        "a": "Word of mouth reaches the families who already know you — it never reaches the father who moved to your city last month and is searching Google tonight for an academy he can trust with his child. The funnel puts your academy in front of that father, answers his faith-aware questions in minutes, and keeps the trial bookings coming long after the referral has stopped.",
        "q": "Our enrollments come from WhatsApp groups and word of mouth — why do we need a funnel?"
      },
      {
        "a": "Never without written parental consent. The videos show your coaches, your nets and your ground: a coach introduction, a drill explainer, a trial-day clip — and a child appears only with written consent from a parent. A funnel that films children without permission is not a funnel we will build, and an academy whose trust is its business cannot afford one.",
        "q": "Will your videos film our children?"
      }
    ],
    "image": "/images/services/cricket-enrollment-funnel-hero.jpg",
    "imageAlt": "A cricket coach demonstrating a batting stance to children in white cricket kit and modest dress seen from behind, with cricket nets and stumps on a sunny green field",
    "imageCaption": "The enrollment is decided in a search, not at the ground: a parent who finds an academy page that answers the trial, timing and faith-aware questions is a parent who books the trial.",
    "isNew": true,
    "name": "Cricket Enrollment Funnel",
    "priceLabel": "$1,000–$2,000 build + $399–$699/mo",
    "priceNote": "The one-time funnel build is $1,000–$2,000, plus a $399–$699 monthly retainer. Start with the free enrollment visibility audit and a free demo trial page for your academy, see where you stand, and decide with the facts in front of you.",
    "problem": [
      "A father in Dallas has a ten-year-old who will not stop talking about cricket. On a Sunday evening he searches \"cricket academy near me\" and \"youth cricket coaching Dallas\" and finds a dozen listings: a big franchise academy with a slick page and a price he cannot see without phoning, three generic sports academies that mention cricket as one line among ten sports, and one small Muslim-run academy whose page says nothing about trial classes, nothing about prayer breaks, nothing about girls' batches — and no way to book anything at all. He messages two academies with one question: can my son try a class this weekend, and is there a girls' batch for my daughter? One replies the same evening with a time, a place and a booking link. The trial goes to the academy that answered first — not the best academy in the city, because the best academy never appeared in the search at all.",
      "The arithmetic makes the invisibility expensive. One child pays about $250 a month in fees — roughly $3,000 a year — so one or two new enrollments repay a whole year of a $399 to $699 monthly retainer, and every month after that is repeat business on a funnel that already exists. Parents try two or three academies in a single month before they commit, so the academy that is findable, clear and quick to reply takes the child — and the academy that runs on WhatsApp groups and word of mouth never even gets the message. Dallas–Fort Worth had 3 dedicated cricket academies in 2022 and has 19 today with about 1,400 children enrolled, and the Bay Area has about 1,800 children at fees of $400 or more a month. The demand is already there, searching tonight."
    ],
    "process": [
      {
        "text": "We search the way a parent searches — \"cricket academy near me\", \"youth cricket coaching [city]\", \"girls cricket academy near me\" — and report what she finds: your academy, your pages, and the academies Google shows instead of you, including which franchise academy is taking the trials in your city right now.",
        "title": "Enrollment visibility audit"
      },
      {
        "text": "The free-trial booking page, the local search pages and Google Business Profile work, the faith-aware pages and the season and camp pages, and the first coaching videos, built with your approved wording, your real coaches, your real fees and your real timings. We never coach a child, never promise a selection or a professional contract, and never film a child without written parental consent. Our angle is organic and local — which is why this funnel fits our no-paid-ads rule exactly.",
        "title": "We build the funnel"
      },
      {
        "text": "Trial bookings arrive organised, with follow-up handled for you. Each month's report shows what came in and where it came from, so you can judge the funnel on your own enrollment book growing — especially as every new season and camp brings another round of parents searching at the same time.",
        "title": "Trial bookings reach you, you coach"
      }
    ],
    "proof": "The demand is the proof: Dallas–Fort Worth had 3 dedicated cricket academies in 2022 and has 19 today with about 1,400 children enrolled, and the Bay Area has about 1,800 children at fees of $400 or more a month (Cricbuzz, 2026). The founder of Major League Cricket says youth academies have grown \"1,000 percent\" in recent years (D Magazine, 2026); the US has about 200,000 players and more than 400 leagues, with participation up about 40% since 2018. About $850 million is flowing into US cricket leagues (CNBC), and IPL franchises are building academies here — Chennai Super Kings at 6 locations, Delhi Capitals at 2, and LA Knight Riders launching a nationwide academy network with CricMax in April 2026. Cricket returns to the Olympics at LA 2028, and the US qualified for the 2026 T20 World Cup — every tournament lifts parents' searches. One child pays about $250 a month, roughly $3,000 a year, so 1 to 2 new enrollments repay a whole year of retainer. Generic sports-academy agencies charge $3,150 a month (9xNine) to $8,000–$12,000 a month plus ad spend, and none of them is cricket-specific or Muslim-specific. We start with a free enrollment visibility audit, so you see exactly what a parent finds today before deciding anything.",
    "related": [
      "camp-enrollment-funnel",
      "tutoring-enrollment-funnel"
    ],
    "short": "Done-for-you enrollment funnel for Muslim-run youth cricket academies — local SEO and Google Business Profile, a free-trial-class booking page, faith-aware landing pages, and coaching videos that turn a parent's evening search into a trial booking.",
    "slug": "cricket-enrollment-funnel"
  }  ,
  {
    "audiences": [
      "Small and mid-size custom home builders and design-build remodelers in the US, UK and Canada — in Houston, Dearborn, Dallas, New Jersey, New York, Chicago, London, Toronto, Sydney and Melbourne",
      "Builders whose marketing is still referrals, Houzz and word of mouth, while the families they need are searching Google",
      "Builders whose faith-aware design work — prayer rooms, wudu stations, in-law suites and multigenerational layouts — is invisible online, so families cannot find what the builder never says",
      "Builders who take one or two custom projects a year and need the next one in the pipeline before the current one finishes, not after it"
    ],
    "deliverables": [
      "A consultation-booking funnel — the family books a site visit or a design consultation in two minutes, with the day, the time and the project type already chosen, and the builder answers first",
      "Local search pages and Google Business Profile work — \"custom home builder near me\", \"Muslim friendly home builder [city]\" and \"design build remodeler [city]\" — so the search finds your firm first",
      "Faith-aware landing pages — a dedicated prayer room with qibla direction, a wudu station in the bathroom design, a separate guest and majlis entertaining space, an in-law suite or ADU for multigenerational living, a halal-kitchen layout and modest privacy through frosted glass and courtyard-facing windows, written in your own approved wording",
      "The \"7 Features Every Muslim Family Home Needs\" lead-magnet guide — the download that starts the 6 to 18 month conversation with a family who is not ready to build today but will be ready next year",
      "Project walkthrough videos — completed builds, 3D design tours and before-and-after remodels, filmed at real projects, never a family's private spaces without written consent",
      "A free builder visibility audit first: what a family finds when she searches for a custom home builder in your area today, plus a free demo faith-aware page for your firm, and a short monthly report of consultations and where they came from"
    ],
    "extraImages": [
      {
        "after": "problem",
        "alt": "A laptop on a light wooden desk showing a blurred home builder search page, a blank open notebook with a pen, a small set of house keys and a cup of tea beside it",
        "caption": "One search, one decision. The builder who appears with a clear consultation offer, real projects and a working booking page is the builder the family books with.",
        "src": "/images/services/faith-aware-dream-home-funnel-search.jpg"
      }
    ],
    "faqs": [
      {
        "a": "No — never. We do not build a single wall, pour a foundation or swing a hammer. We build the funnel that brings you qualified consultation bookings from Muslim families who want a custom home or a remodel. The design, the build, the permits and the craft stay entirely with you and your architects, and only your own approved wording ever appears on the pages.",
        "q": "Do you build houses or remodel homes?"
      },
      {
        "a": "No, and you should distrust any agency that does. A custom build takes 6 to 18 months from first call to signed contract, costs vary by site, materials and permits, and no timeline is ours to promise. What we promise is the work that earns consultations: pages families trust, a profile they can find, a booking form that takes two minutes, and a monthly report of every consultation.",
        "q": "Can you guarantee a signed project, a cost or a timeline?"
      },
      {
        "a": "The one-time funnel build is $1,500 to $2,500, plus a $699 to $999 monthly retainer. We start with a free builder visibility audit and a free demo faith-aware page for your firm, so you see what families find today before deciding anything, and we confirm your exact figure before you commit.",
        "q": "How much does a Faith-Aware Dream Home Funnel cost?"
      },
      {
        "a": "Referrals reach the families who already know you — they never reach the family who moved to your city last month and is searching Google tonight for a builder who understands a prayer room, a wudu station and an in-law suite. The funnel puts your firm in front of that family, answers their faith-aware questions in minutes, and keeps the consultations coming long after the referral has stopped.",
        "q": "Our projects come from referrals and Houzz — why do we need a funnel?"
      },
      {
        "a": "Never without written consent. The videos show your completed builds, your 3D design tours and your before-and-after work: an empty-property tour, a walkthrough of a finished prayer room, a design tour narrated by you — and a family's private spaces appear only with their written consent. A funnel that films a family's home without permission is not a funnel we will build, and no builder can afford one.",
        "q": "Will your videos film our clients' homes or families?"
      }
    ],
    "image": "/images/services/faith-aware-dream-home-funnel-hero.jpg",
    "imageAlt": "A Muslim family in modest dress seen from behind walking toward the front door of a beautiful modern custom-built home with warm brick and timber facade and large windows at golden hour",
    "imageCaption": "The project is decided in a search, not at the site: a family who finds a builder page that answers the prayer room, wudu station and in-law suite questions is a family who books the consultation.",
    "isNew": true,
    "name": "Faith-Aware Dream Home Funnel",
    "priceLabel": "$1,500–$2,500 build + $699–$999/mo",
    "priceNote": "The one-time funnel build is $1,500–$2,500, plus a $699–$999 monthly retainer. Start with the free builder visibility audit and a free demo faith-aware page for your firm, see where you stand, and decide with the facts in front of you.",
    "problem": [
      "A family in Houston has been saving for five years to build their own home. On a Sunday evening they search \"custom home builder near me\" and \"Muslim friendly home builder Houston\" and find a dozen firms: three volume builders with slick pages and prices that start at a number nobody can afford, four generic custom builders whose sites say \"luxury finishes\" and \"open concept\" and nothing else, and one small design-build firm whose page says nothing about a prayer room, nothing about a wudu station, nothing about an in-law suite for the grandmother — and no way to book anything at all. They message two builders with one question: can we sit down this week and talk about a home with a prayer room and a suite for my mother? One replies the same evening with a time, a place and a booking link. The project goes to the builder who answered first — not the best builder in the city, because the best builder never appeared in the search at all.",
      "The arithmetic makes the invisibility expensive. One signed custom build is a $400,000 to $1,000,000-plus project — an estimate, because every builder's margin is different and nobody can guarantee a figure — so a single signed project repays years of a $699 to $999 monthly retainer, and every month after that is repeat business on a funnel that already exists. A custom build takes 6 to 18 months from first call to signed contract, so the pipeline must always be full: the builder who waits until the current project finishes before looking for the next one has already lost six months. Multigenerational living is at a record level — Pew finds 22% of Americans now live with more than one adult generation, up from 13% in 1970, more than 60 million people — and the National Association of Realtors found 17% of 2025 homebuyers bought for multigenerational use, a share that rises to 26% among foreign-born Americans against 17% for US-born. The families are already there, searching tonight."
    ],
    "process": [
      {
        "text": "We search the way a family searches — \"custom home builder near me\", \"Muslim friendly home builder [city]\", \"design build remodeler [city]\" — and report what she finds: your firm, your pages, and the builders Google shows instead of you, including which volume builder is taking the consultations in your city right now.",
        "title": "Builder visibility audit"
      },
      {
        "text": "The consultation-booking page, the local search pages and Google Business Profile work, the faith-aware pages and the lead-magnet guide, and the first project walkthrough videos, built with your approved wording, your real projects, your real process and your real timings. We never build a house, never promise a cost or a timeline, and never film a family's private spaces without written consent. Design advice stays yours and your architect's — we only present the faith-aware features in the family's own language.",
        "title": "We build the funnel"
      },
      {
        "text": "Consultation bookings arrive organised, with follow-up handled for you. Each month's report shows what came in and where it came from, so you can judge the funnel on your own pipeline growing — especially as every completed build becomes the next walkthrough video and the next case study.",
        "title": "Consultations reach you, you build"
      }
    ],
    "proof": "The demand is the proof. The custom home market was about $1.25 trillion in 2025 and is forecast to reach about $1.85 trillion by 2032, at about 5.85% a year (PW Consulting), and whole-house customization is heading from $53 billion in 2025 to $106 billion by 2032, at 10.48% a year. US home-improvement spend is projected at about $526 billion by the first quarter of 2026 (Joint Center for Housing Studies) — remodel-driven demand, because high rates are pushing families to improve the home they have instead of relocating. ADU and in-law-suite laws are relaxing across US states, with streamlined permitting and tax exemptions making multigenerational additions easier. Multigenerational living is at a record level: Pew finds 22% of Americans now live with more than one adult generation, up from 13% in 1970, more than 60 million people; the National Association of Realtors found 17% of 2025 homebuyers bought for multigenerational use, rising to 26% among foreign-born Americans. One signed custom build is a $400,000 to $1,000,000-plus project — an estimate, because every builder's margin is different and no figure can be guaranteed — so one project repays years of retainer. Generic builder-marketing agencies chase the volume builders — D.R. Horton, Lennar, Toll Brothers — and cannot write faith-aware copy at all. We start with a free builder visibility audit, so you see exactly what a family finds today before deciding anything.",
    "related": [
      "halal-homebuyer-funnel",
      "trusted-tradesman-funnel"
    ],
    "short": "Done-for-you consultation funnel for Muslim-friendly custom home builders and design-build remodelers — local SEO and Google Business Profile, faith-aware landing pages, a lead-magnet guide and project walkthrough videos that turn a family's evening search into a booked site visit.",
    "slug": "faith-aware-dream-home-funnel"
  }  ,
  {
    "audiences": [
      "Muslim CPAs, Enrolled Agents and small tax-prep firms in the US, UK and Canada — in Houston, Dearborn, New York and New Jersey, Chicago, Atlanta, Seattle, London and Toronto",
      "Firms whose season clients still come from directories, referrals and masjid word of mouth, while the clients they need are searching Google in January",
      "Firms whose zakat-aware planning, business zakah, halal retirement accounts and Ramadan-adjusted hours are invisible online, so clients cannot find what the firm never says",
      "Solo practitioners and small firms who need January to April full, and a bookkeeping retainer that keeps the relationship alive after 15 April instead of starting from zero every year"
    ],
    "deliverables": [
      "Local search and Google Business Profile work — \"Muslim CPA near me\", \"halal tax preparer [city]\" and \"zakat tax planning [city]\" — so the search finds your firm first",
      "\"Tax Season 2027\" landing pages — one per service: individual returns, small-business returns, zakat-aware planning, and bookkeeping plus IRS-notice help, each with its own appointment button",
      "A document-upload and appointment-booking funnel — the client books in two minutes and uploads to your firm's own secure portal, never to us, and the firm answers first",
      "Ramadan-adjusted season pages and hours — appointments and communication that respect the fast, in the middle of the season, which only a faith-aware funnel can say credibly",
      "Trust-building short videos — a CPA intro and a \"5 things before you file your return\" explainer, general education only, never personal tax advice and never a client's financial details",
      "A free tax-season visibility audit first: what a client finds when she searches for a CPA in your area today, plus a free demo season page for your firm, and a short monthly report of appointments booked and where they came from"
    ],
    "extraImages": [
      {
        "after": "problem",
        "alt": "A laptop on a light wooden desk at home in the evening showing a blurred tax preparer search page, a blank open notebook with a pen, a cup of tea and a small stack of plain envelopes beside it",
        "caption": "One search, one decision. The client who tries two or three firms in a single week books with the one that answers first with a clear appointment and a secure upload link.",
        "src": "/images/services/tax-season-client-funnel-search.jpg"
      }
    ],
    "faqs": [
      {
        "a": "No — never. We are a marketing service, not an accounting firm. We never give tax advice, never prepare a return and never represent anyone before the IRS. We only bring qualified appointment bookings to licensed CPAs and Enrolled Agents, and every claim on your pages is written in your own wording, respecting CPA advertising rules throughout.",
        "q": "Do you give tax advice or prepare tax returns?"
      },
      {
        "a": "The one-time funnel build is $1,000 to $2,000, plus a $499 to $799 monthly retainer through the January to April peak season, then a $199 to $299 monthly bookkeeping retainer off-season. We start with a free tax-season visibility audit, so you see what clients find today before deciding anything, and we confirm your exact figure before you commit.",
        "q": "How much does the Tax-Season Client Funnel cost?"
      },
      {
        "a": "December is exactly right. The IRS has opened every filing season since 2022 on the last Monday of January, and firms sign their season clients between November and January. Starting now puts you in front of clients while they are choosing. Starting in February means competing after most of them have already booked an appointment somewhere else.",
        "q": "When should our firm start — is December too early?"
      },
      {
        "a": "That funnel is the year-round one: bookkeeping, S-corp and LLC setup and the zakat-aware year-end review, all year. This one is built around the season calendar itself — a peak-season retainer from January to April, Ramadan-adjusted hours in the middle of the season, and a document-upload rush — then the off-season bookkeeping retainer. Firms that want the season itself take this one.",
        "q": "How is this different from your Halal Tax & Bookkeeping Funnel?"
      },
      {
        "a": "Never. Documents go only to your firm's own secure portal — we never see, store or handle a single W-2, 1099 or bank statement. The booking funnel only collects a name, a contact and an appointment type. If a client ever sends documents to us by mistake, we delete them and direct them to your portal the same day.",
        "q": "Will you handle our clients' financial documents?"
      }
    ],
    "image": "/images/services/tax-season-client-funnel-hero.jpg",
    "imageAlt": "A Muslim CPA in a hijab seen from behind at a tidy desk in a modern office at dusk, a laptop with a blurred screen, neatly stacked plain tax folders, a calculator, a small potted plant and a warm desk lamp",
    "imageCaption": "The season is decided in January, not in April: the firm whose page answers the zakat question, shows the appointment link and replies first is the firm the client books with.",
    "isNew": true,
    "name": "Tax-Season Client Funnel",
    "priceLabel": "$1,000–$2,000 build + $499–$799/mo peak season",
    "priceNote": "The one-time funnel build is $1,000–$2,000, plus a $499–$799 monthly retainer through the January–April peak season, then a $199–$299 monthly bookkeeping retainer off-season. Start with the free tax-season visibility audit and decide with the facts in front of you.",
    "problem": [
      "A small-business owner in Houston is in the second week of January. The W-2s are arriving, Ramadan is a month away, and he needs a CPA who understands both his return and his zakat — business zakah, halal retirement accounts, the questions a generic firm has never heard. He searches \"Muslim CPA near me\" and \"halal tax preparer Houston\" and tries two or three firms in a single week, the way January clients always do. One replies the same evening with a clear appointment time and a secure document-upload link. The return goes to the firm that answered first — not the best CPA in the city, because the best CPA never appeared in the search at all.",
      "The arithmetic makes the invisibility expensive. An individual return runs about $200 to $500 and a small-business return about $800 to $2,500 in the US — estimates, because every firm's fees are different — so two or three new business clients repay a whole year of retainer, and every client after that is repeat business on a funnel that already exists. The season itself is short: the IRS has opened every filing season since 2022 on the last Monday of January, Tax Day is Thursday 15 April 2027, and Ramadan falls around 8 February 2027, right in the middle of the season. Firms sign their season clients between November and January. Starting in February means competing after most of them have already booked an appointment somewhere else."
    ],
    "process": [
      {
        "text": "We search the way a client searches — \"Muslim CPA near me\", \"halal tax preparer [city]\", \"zakat tax planning [city]\" — and report what she finds: your firm, your pages, and the firms Google shows instead of you, including which firm in your city is taking the January appointments right now.",
        "title": "Free tax-season visibility audit"
      },
      {
        "text": "The Tax Season 2027 pages, the local search pages and Google Business Profile work, the document-upload and appointment-booking flow on your firm's own secure portal, and the first explainer videos, built with your approved wording, your real services, your real process and your real timings. We never give tax advice, never prepare a return, never represent anyone before the IRS, and never touch a client's financial documents. Every claim respects CPA advertising rules.",
        "title": "We build the funnel"
      },
      {
        "text": "Appointment bookings arrive organised, with follow-up handled for you, and documents land in your own secure portal. Each month's report shows what came in and where it came from, so you can judge the funnel on your own calendar filling — and after 15 April the funnel becomes the bookkeeping retainer that keeps the client with you all year.",
        "title": "Appointments reach you, you file"
      }
    ],
    "proof": "The demand is the proof. The tax preparation market was about $34.9 billion in 2025 and is heading to about $49.73 billion by 2030, at about 7.7% a year (The Business Research Company), and the report names small and mid-size businesses as the driver of that growth. US CPA offices earned about $150.3 billion in 2024 across about 90,000 establishments (IBISWorld and SBA data) — the clients are out there in the thousands. Muslim CPAs are already live and growing: DMP Accounting & Tax advertises tax services tailored to the Muslim community, Halal CPA Seattle serves all 50 states, the Muslim Accountants directory lists licensed and pre-screened firms across the US and Canada, and HalalWallet published a 2026 Halal Tax Strategy guide on zakat deductions, QBI, S-corps and halal retirement. The audience is warm — only the funnel is missing. Generic CPA-marketing agencies chase the large firms at $3,000-plus monthly retainers and write English-generic copy that never mentions zakat, business zakah, halal retirement or Ramadan timing. This funnel is different from our year-round Halal Tax & Bookkeeping Funnel, which covers bookkeeping, S-corp and LLC setup and the zakat-aware year-end review all year: this one is built around the season calendar itself, with a peak-season retainer, Ramadan-adjusted hours and an off-season bookkeeping retainer. We start with a free tax-season visibility audit, so you see exactly what a client finds today before deciding anything.",
    "related": [
      "halal-tax-bookkeeping-funnel",
      "halal-wealth-funnel"
    ],
    "short": "Done-for-you tax-season client funnel for Muslim CPAs, Enrolled Agents and small tax-prep firms — local SEO and Google Business Profile, \"Tax Season 2027\" landing pages, a document-upload and appointment-booking funnel, and trust-building short videos that fill your calendar before the IRS opens.",
    "slug": "tax-season-client-funnel"
  }  ,
  {
    "audiences": [
      "Muslim life-insurance agents and independent brokers in the US, UK and Canada — in Houston, Dearborn, New York and New Jersey, Chicago, Dallas, Atlanta, Seattle, London and Toronto",
      "Agents whose clients still come from referrals and masjid word of mouth, while the families they need are searching Google tonight for halal protection for their children",
      "Brokers who sell scholar-reviewed term life — protection only, no cash value, no riba-based investment — and need pages that tell that story in the agent's own scholar-reviewed wording",
      "Small brokerages and solo agents who need a steady flow of qualified consultation bookings, not expensive leads sold by the dozen at $25 to $100 each"
    ],
    "deliverables": [
      "Local search and Google Business Profile work — \"halal life insurance near me\", \"Sharia-compliant term life [city]\" and \"Muslim life insurance agent [city]\" — so the search finds your practice first",
      "Faith-aware landing pages — one per question: term life and the Sharia review, term-only versus cash-value, the Family Protection Check, and the free consultation, each with its own booking button",
      "A free \"Family Protection Check\" lead magnet — a coverage-gap estimate and a term-length guide, built with your approved wording, that turns a searcher into a consultation",
      "A free-consultation booking funnel — the family books in two minutes, and the agent who answers first wins the policy, because families try two or three agents in a single week",
      "Trust-building short videos — an agent intro and a \"how term life is scholar-reviewed\" explainer, your own scholar review in your own wording, never a fatwa and never a claim we cannot support",
      "A free protection visibility audit first: what a Muslim family finds when she searches for halal life protection in your area today, plus a free demo faith-aware page for your practice, and a short monthly report of consultations booked and where they came from"
    ],
    "extraImages": [
      {
        "after": "problem",
        "alt": "A laptop on a light wooden desk at home in the evening showing a blurred life-insurance search page, a blank open notebook with a pen, a cup of tea and a small stack of plain envelopes beside it",
        "caption": "One search, one decision. The family who tries two or three agents in a single week books the free consultation with the one that answers first with a clear time and a plain explanation.",
        "src": "/images/services/halal-life-protection-funnel-search.jpg"
      }
    ],
    "faqs": [
      {
        "a": "No — never. We are a marketing service, not an insurer or a scholar. We never sell a policy and we never issue a religious ruling — scholars differ on this question, and a fatwa is not ours to give. We only present your own Sharia board or scholar review, in your own wording, and bring qualified consultation bookings to you as a licensed agent.",
        "q": "Do you sell life insurance or give a fatwa?"
      },
      {
        "a": "The one-time funnel build is $1,000 to $2,000, plus a $399 to $699 monthly retainer. We start with a free protection visibility audit, so you see what families find today before deciding anything, and we confirm your exact figure before you commit.",
        "q": "How much does the Halal Life Protection Funnel cost?"
      },
      {
        "a": "Scholars do differ — the AMJA position and other views are not the same — so we never take a side and never call anything halal ourselves. Your pages present only your own scholar review, in your own wording, and explain the product plainly: term only, protection only, no cash value and no riba-based investment.",
        "q": "Is term life halal? Scholars disagree — how do you handle that?"
      },
      {
        "a": "That funnel is for financial advisors, and the product is investing and retirement. This one is for life-insurance agents and brokers, and the product is family protection — term life. The client, the search, the pages and the consultation are all different, even though both serve Muslim families.",
        "q": "How is this different from your Halal Wealth Funnel?"
      },
      {
        "a": "Never. The booking funnel only collects a name, a contact and a consultation type. Health and financial details go only through your own secure process — we never see, store or handle them. If a family ever sends such details to us by mistake, we delete them and direct them to you the same day.",
        "q": "Will you handle our clients' health or financial details?"
      }
    ],
    "image": "/images/services/halal-life-protection-funnel-hero.jpg",
    "imageAlt": "A Muslim life-insurance agent in a hijab seen from behind at a tidy desk in a bright modern office, explaining a plain protection-plan document to a young Muslim family couple seen from behind, a laptop with a blurred screen, a small potted plant and warm natural window light",
    "imageCaption": "The policy is decided in a search, not at the kitchen table: the agent whose page answers the Sharia-review question, shows the consultation link and replies first is the agent the family books with.",
    "isNew": true,
    "name": "Halal Life Protection Funnel",
    "priceLabel": "$1,000–$2,000 build + $399–$699/mo",
    "priceNote": "The one-time funnel build is $1,000–$2,000, plus a $399–$699 monthly retainer. Start with the free protection visibility audit and decide with the facts in front of you.",
    "problem": [
      "A young father in Dearborn has just had his second child and just signed a mortgage. On a Sunday evening he searches \"halal life insurance near me\" and \"Sharia-compliant term life Dearborn\" and tries two or three agents in a single week, the way families always do when the question is their children's protection. One replies the same evening with a clear consultation time and a plain explanation of how the term life he sells is scholar-reviewed — protection only, no cash value, no riba-based investment. The policy goes to the agent who answered first — not the best agent in the city, because the best agent never appeared in the search at all.",
      "The arithmetic makes the invisibility expensive. A single term-life policy pays the agent a first-year commission typically of $200 to $500 in the US — an estimate, because every premium and commission rate is different — so two or three new policies repay a whole year of retainer, and every policy after that is repeat business on a funnel that already exists. And the demand repeats every year: new families, new children, new homes, new mortgages. The agent who waits until the referrals dry up before looking for the next family has already lost months, because the family searching tonight books with the agent they can find tonight."
    ],
    "process": [
      {
        "text": "We search the way a family searches — \"halal life insurance near me\", \"Sharia-compliant term life [city]\", \"Muslim life insurance agent [city]\" — and report what she finds: your practice, your pages, and the agents Google shows instead of you, including which agent in your city is taking the consultations right now.",
        "title": "Free protection visibility audit"
      },
      {
        "text": "The faith-aware pages, the local search pages and Google Business Profile work, the Family Protection Check lead magnet and the free-consultation booking flow, and the first explainer videos, built with your approved wording, your real services, your real process and your real timings. We never sell insurance, never give a fatwa, and never touch a family's health or financial details. Every claim is your own scholar review, in your own wording.",
        "title": "We build the funnel"
      },
      {
        "text": "Consultation bookings arrive organised, with follow-up handled for you. Each month's report shows what came in and where it came from, so you can judge the funnel on your own pipeline growing — and every family you protect becomes the next referral, the next review and the next video.",
        "title": "Consultations reach you, you advise"
      }
    ],
    "proof": "The demand is the proof. The takaful market is heading from $36.5 billion in 2025 to $63.62 billion by 2030, at 11.7% a year (The Business Research Company), and Research and Markets calls family takaful the fastest-growing segment, at 18.6% a year — the demand for Sharia-compliant family protection is rising worldwide. In the US, demand is ahead of supply: HalalWallet's October 2026 market audit found no state-licensed takaful life insurer in the country yet — only one Muslim-owned brokerage, Ikhlas Insurance Group of Westchester, Illinois, with about 77 licensed brokers across all 50 states, selling scholar-reviewed term life, and Sakinah in Dallas still on a \"launching soon\" interest list — so thousands of Muslim families have only a handful of agents to find. The life-insurance broker services market is heading from $60.52 billion in 2025 to $93.1 billion by 2034, at 4.9% a year, and first-year commissions typically run 20 to 50% of the premium, with renewals at 2 to 8% — the agent's economics are strong. The US life insurance market is about $3.8 trillion in 2026, growing at 6.4% a year (Morgan Reed Insights), and term life is the largest segment, at 46.4% — the very product most suited to a Sharia review. Generic insurance-marketing agencies sell expensive leads at $25 to $100 or more each, with English-generic copy that cannot write \"halal\", \"Sharia-reviewed\" or \"term only, no cash value\" credibly. We never call a policy \"takaful\" in the US, because no takaful life insurer exists there yet — only the agent's own scholar-reviewed term life, in the agent's own wording. We start with a free protection visibility audit, so you see exactly what a family finds today before deciding anything.",
    "related": [
      "halal-wealth-funnel",
      "islamic-will-estate-funnel"
    ],
    "short": "Done-for-you client funnel for Muslim life-insurance agents and independent brokers — local SEO and Google Business Profile, faith-aware landing pages, a free Family Protection Check lead magnet, a free-consultation booking funnel, and trust-building short videos that turn a family's evening search into a booked consultation.",
    "slug": "halal-life-protection-funnel"
  }  ,
  {
    "audiences": [
      "Solo and boutique Muslim family-law attorneys in the US, UK and Canada — in Houston, Dearborn, Chicago, New York and New Jersey, Dallas, London, Birmingham and Toronto",
      "Attorneys whose clients still come from referrals and community word of mouth, while the families they serve are searching Google tonight in complete privacy",
      "Practices that handle nikah contracts, mahr, custody and mediation — and need pages that explain the civil and religious process with dignity, in the attorney's own approved wording",
      "Small firms that need a steady flow of qualified, confidential consultation bookings, not generic legal-marketing copy that cannot write \"mahr\" or \"khula\" credibly"
    ],
    "deliverables": [
      "Local search and Google Business Profile work — \"Muslim family lawyer near me\", \"nikah contract lawyer [city]\" and \"Islamic divorce lawyer [city]\" — so the private search finds your practice first",
      "Faith-aware landing pages — one per question: nikah contract and mahr enforceability, custody and children's religious upbringing, mediation and tahkim first, and the civil-plus-religious process explained, each with its own booking button",
      "A confidential consultation-booking funnel — privacy-first form collecting only a name, a contact and a consultation type, so no case detail is ever shared publicly or with us",
      "Dignified educational short videos — \"why the mahr should be written clearly before the nikah\", \"civil divorce and religious divorce: the difference\" — in your own voice or text-led, never a client story",
      "Mediation-first framing throughout — rights protection and reconciliation pathways presented first, separation only as a last resort, in calm and respectful language your practice approves",
      "A free family-law visibility audit first: what a Muslim family finds when she searches in your area today, plus a free demo faith-aware page for your practice, and a short monthly report of consultations booked"
    ],
    "extraImages": [
      {
        "after": "problem",
        "alt": "A laptop on a light wooden desk at home in the evening showing a blurred generic search page, a blank open notebook with a pen, a plain closed folder and a cup of tea under warm lamp light",
        "caption": "One private search, one decision. The family who cannot find a dignified, mediation-first attorney online asks in a closed group instead — and your practice never hears about it.",
        "src": "/images/services/dignified-family-law-consultation-funnel-search.jpg"
      }
    ],
    "faqs": [
      {
        "a": "No — never. We are a marketing service, not a law firm or a scholar. We never advise a family, never issue a religious ruling, and never comment on a case. We only present your own practice, in your own approved wording, and bring qualified, confidential consultation bookings to you as a licensed attorney.",
        "q": "Do you give legal advice or a fatwa?"
      },
      {
        "a": "The one-time funnel build is $1,000 to $2,000, plus a $499 to $799 monthly retainer. We start with a free family-law visibility audit, so you see what families find today before deciding anything, and we confirm your exact figure before you commit to anything.",
        "q": "How much does the Dignified Family-Law Consultation Funnel cost?"
      },
      {
        "a": "Never. The booking funnel only collects a name, a contact and a consultation type — no case details, no documents, no family history. Anything sensitive goes only through your own confidential process. If a family ever sends case details to us by mistake, we delete them and direct them to you.",
        "q": "Will you handle our clients' case details?"
      },
      {
        "a": "No. The framing is mediation-first and rights-protection: nikah contracts written properly, mahr understood clearly, custody handled with dignity, and mediation or tahkim before anything else. Separation is presented only as a last resort, never encouraged, and the tone stays calm, private and respectful throughout every page we build.",
        "q": "Is this funnel about encouraging divorce?"
      },
      {
        "a": "Our immigration funnel serves immigration lawyers, and our wills funnel serves estate attorneys. This one serves family-law attorneys: nikah contract, mahr, custody and mediation consultations. The client, the search, the pages and the consultation are all different, even though the same standard of dignity applies throughout.",
        "q": "How is this different from your other attorney funnels?"
      }
    ],
    "image": "/images/services/dignified-family-law-consultation-funnel-hero.jpg",
    "imageAlt": "A Muslim family-law attorney in a hijab and blazer seen from behind at a tidy desk in a bright calm office, explaining a plain blank document to a Muslim couple seen from behind, a laptop with a blurred screen and a small potted plant",
    "imageCaption": "The consultation is decided in a private search, not in a waiting room: the attorney whose page explains the process with dignity and replies first is the attorney the family books with.",
    "isNew": true,
    "name": "Dignified Family-Law Consultation Funnel",
    "priceLabel": "$1,000–$2,000 build + $499–$799/mo",
    "priceNote": "The one-time funnel build is $1,000–$2,000, plus a $499–$799 monthly retainer. Start with the free family-law visibility audit and decide with the facts in front of you.",
    "problem": [
      "A young couple in Houston is preparing their nikah, and the bride's father asks a simple question: who should write the nikah contract, and how should the mahr be recorded so it protects her properly? That evening the family searches \"nikah contract lawyer Houston\" and \"Muslim family lawyer near me\". One attorney's page explains the civil and religious process side by side, names mediation first, and offers a confidential consultation that can be booked in two minutes. That attorney gets the call — not necessarily the best attorney in the city, because the best attorney never appeared in the search at all.",
      "The arithmetic makes the invisibility expensive. Divorce and family-law work carries average legal fees of about $11,300 per spouse, with a median around $7,000 (Martindale-Nolo) — so one retained case can repay a whole year of retainer several times over, and nikah-contract and mediation work repeats every year as new marriages begin. Demand also has a calendar: January to March is family law's busiest quarter, with England and Wales recording 28,632 divorce applications in January–March 2026, about 20% more than the previous quarter (Ministry of Justice). The attorney who is findable in December takes the consultations; the attorney who starts in March takes the leftovers."
    ],
    "process": [
      {
        "text": "We search the way a family searches — \"Muslim family lawyer near me\", \"nikah contract lawyer [city]\", \"Islamic divorce lawyer [city]\" — and report what she finds: your practice, your pages, and the attorneys Google shows instead of you, including which practice in your city is taking the consultations right now.",
        "title": "Free family-law visibility audit"
      },
      {
        "text": "The faith-aware pages, the local search pages and Google Business Profile work, the confidential booking flow and the first educational videos, built with your approved wording, your real services, your real process and your real timings. We never give legal advice, never give a fatwa, and never touch a family's case details.",
        "title": "We build the funnel"
      },
      {
        "text": "Consultation bookings arrive organised and private, with follow-up handled for you. Each month's report shows what came in and where it came from, so you can judge the funnel on your own pipeline growing — and every family you help with dignity becomes the next referral.",
        "title": "Consultations reach you, you advise"
      }
    ],
    "proof": "The demand is the proof. January to March is family law's busiest quarter: England and Wales recorded 28,632 divorce applications in January–March 2026, about 20% more than the 23,901 of October–December 2025 (Ministry of Justice quarterly figures), and Google searches for \"divorce\" rose about 20% in the four weeks to 2 January 2026 (Weightmans) — not one \"Divorce Day\", but a whole busy quarter that rewards the attorney who is findable before it starts. The economics are just as clear: average legal fees in a divorce run about $11,300 per spouse, with a median around $7,000 (Martindale-Nolo), while generic law-firm marketing retainers run $1,500 to $10,000 a month — so one retained case repays our whole year of retainer several times over. The Muslim-specific need is real and growing: the UK alone has about 85 Sharia councils and roughly 100,000 civil-unregistered Islamic marriages (The Times, December 2024), which means thousands of families need an attorney who can explain both the civil and the religious process honestly. Islamic family-law practices exist — for example in Oregon and Illinois — but their marketing is generic or weak, and no specialist agency is bringing Muslim family-law attorneys their clients. Generic legal-marketing agencies sell English-generic copy that cannot write mahr, khula, nikah-contract enforceability or custody and religious upbringing credibly. We start with a free family-law visibility audit, so you see exactly what a family finds today before deciding anything.",
    "related": [
      "diaspora-language-intake",
      "islamic-will-estate-funnel"
    ],
    "short": "Done-for-you consultation funnel for Muslim family-law attorneys — local SEO and Google Business Profile, faith-aware pages on nikah contracts, mahr, custody and mediation-first guidance, a confidential consultation-booking funnel, and dignified educational short videos that turn a family's private search into a booked consultation.",
    "slug": "dignified-family-law-consultation-funnel"
  }  ,
  {
    "audiences": [
      "Independent halal grocery stores and butcher shops in the US, UK and Canada — in Dearborn, Houston, Chicago, New York and New Jersey, London, Birmingham and Toronto",
      "Shop owners who already take “keep two kilos aside” messages on a personal phone, with no catalog, no slots and no record of who ordered what",
      "Butchers whose orders are complicated in the real way — cut, weight, preparation, price final at weighing — and who need that complexity written clearly for the customer",
      "Shops facing Ramadan and Eid with a queue instead of a booking list, and losing the small-basket customer who will not wait twenty minutes for dates"
    ],
    "deliverables": [
      "A WhatsApp Business catalog built for you — every item with cut, weight and preparation (lamb shoulder 2kg cubed; chicken pieces with bone, skin off), price per kilo, and the honest line that the final price is confirmed at weighing",
      "Ramadan and Eid pre-order slots — dates, meat and frozen items booked against a pickup time, so the rush becomes a list your team prepares in order instead of a queue at the counter",
      "Quick-reply templates in Urdu, Arabic and English — order confirmed, ready for pickup, price confirmed at weighing, opening hours — in the words your customers actually use",
      "A QR code for the shop counter and your Google profile — “order first, pick up without the queue” — so every walk-in customer becomes a pre-order customer next time",
      "A weekly offers broadcast prepared for you, sent only to customers who opted in and only after you approve it — never spam, never a bought list",
      "A free sample catalog first: twenty of your own items built and sent to you to try, plus a short monthly report of orders taken and slots filled"
    ],
    "extraImages": [
      {
        "after": "problem",
        "alt": "A packed paper grocery bag with dates and almonds on a halal shop counter beside a smartphone showing a blurred chat screen and a blank counter stand, shelves of packaged goods behind",
        "caption": "Order first, pick up without the queue: the bag is packed before the customer arrives, the price was confirmed at weighing, and the counter stays free for the next family.",
        "src": "/images/services/halal-grocery-whatsapp-pre-order-order.jpg"
      }
    ],
    "faqs": [
      {
        "a": "No — never. We do not sell meat or groceries, handle a single order, take payment, or certify anything halal. We only build the WhatsApp ordering system around your shop: your catalog, your prices, your own certification wording, and your pickup times. The food, the payment and food safety stay entirely yours.",
        "q": "Do you sell food or certify anything halal?"
      },
      {
        "a": "The one-time setup is $499 to $799, plus $149 to $249 a month for care: catalog and price updates, the weekly offer message prepared for your approval, and the Ramadan campaign. We start with a free sample catalog of twenty of your items, so you see it before deciding.",
        "q": "How much does the WhatsApp Pre-Order System cost?"
      },
      {
        "a": "Exactly the way your counter already works, written clearly. Each catalog item shows the cut, the weight, the preparation — cubed, minced, with bone or without — and the price per kilo, with one honest line: the final price is confirmed when your order is weighed. No surprises, no arguments at pickup.",
        "q": "How does a butcher order work when the price is final at weighing?"
      },
      {
        "a": "Never. The weekly offer goes only to customers who opted in, and every message is prepared for your approval before anything is sent. No bought lists, no spam, no message you have not seen. Your regulars trust your shop; the system is built to protect that trust, not spend it.",
        "q": "Will you message our customers without permission?"
      },
      {
        "a": "Our halal local SEO service gets halal food businesses found on Google, and our meat box funnel serves online subscription brands. This one serves a physical grocery or butcher shop: a WhatsApp catalog, pre-order slots and pickup without the queue. The client, the product and the daily work are all different.",
        "q": "How is this different from your other halal food services?"
      }
    ],
    "image": "/images/services/halal-grocery-whatsapp-pre-order-hero.jpg",
    "imageAlt": "A woman in a hijab seen from behind holding a phone with a blurred screen inside a clean halal grocery and butcher shop, baskets of dates and jars on wooden shelves beside a refrigerated meat counter",
    "imageCaption": "The orders already exist — they are sitting unread on the owner's personal phone. The system turns “keep two kilos aside” into a booked pickup with a name, a cut and a time.",
    "isNew": true,
    "name": "WhatsApp Pre-Order System for Halal Grocers & Butchers",
    "priceLabel": "$499–$799 setup + $149–$249/mo",
    "priceNote": "The one-time setup is $499–$799, plus $149–$249 a month for care. Start with a free sample catalog of twenty of your items and decide with it in your hand.",
    "problem": [
      "It is Friday afternoon in Dearborn, and the queue at the halal butcher is already at the door. Half the people in it are not shopping — they are collecting. One mother wants two kilos of lamb shoulder, cubed, the same order she places every week. An uncle wants chicken pieces with bone, skin off. Every one of them could have sent that order from home in the morning, but there is no system to send it to — only the owner's personal phone, buried under two hundred unread messages, half of them voice notes saying “please keep two kilos aside for me” with no name, no cut and no pickup time. So everyone queues, the counter slows, and the customer who only wanted dates and frozen samosas walks out and buys them somewhere else.",
      "The timing makes the queue expensive. Ramadan 2027 is expected to begin around 8 February 2027, subject to moon sighting — roughly eight weeks from mid-December — and halal food demand rises sharply through the month, with the heaviest stocking-up in the two weeks before it starts: dates, meat, frozen items, everything at once. The shop that takes those orders in booked pickup slots sells through the rush calmly. The shop that takes them as a shouting queue loses sales, loses regulars, and ends Ramadan exhausted. Meanwhile WhatsApp itself has become a shopping channel: Meta reported paid messaging passing a $2 billion annual run-rate in late 2025, with click-to-WhatsApp advertising revenue up about 60% year over year, on a platform with more than three billion monthly users. Your customers already live there. The only missing piece is a system on your side of the counter."
    ],
    "process": [
      {
        "text": "We build twenty of your own items into a sample WhatsApp catalog — your cuts, your weights, your prices per kilo, your preparation options — and send it to you to try. You see exactly what your customer would see before deciding anything, and we show you what your regulars find today when they try to order.",
        "title": "Free sample catalog of your shop"
      },
      {
        "text": "The full catalog, the Ramadan and Eid pre-order slots, the Urdu, Arabic and English templates, the counter QR code and your Google profile link, set up with your approved wording and your own certification details. We never sell food, never certify anything, and never send a message you have not approved.",
        "title": "We build the system around your counter"
      },
      {
        "text": "Pre-orders land organised by pickup time, the weekly offer goes to your opt-in regulars with your approval, and each month's report shows orders taken and slots filled. You judge the system on your counter moving faster — and on Ramadan feeling booked instead of besieged.",
        "title": "Orders arrive booked, you prepare in order"
      }
    ],
    "proof": "The demand is already in your pocket. Your regulars are already sending “keep two kilos aside” messages — the orders exist, only the system is missing. WhatsApp is where those customers live: Meta reported paid messaging passing a $2 billion annual run-rate in the fourth quarter of 2025 and click-to-WhatsApp advertising revenue growing about 60% year over year in the third quarter, on a platform with more than three billion monthly users and over a hundred million in the US alone. The calendar is the second proof: Ramadan 2027 is expected around 8 February 2027, subject to moon sighting, and the heaviest halal grocery buying of the year lands in the two weeks before it — dates, meat and frozen items all at once. The model itself is already selling elsewhere: in Germany, an agency sells immigrant supermarkets exactly this package — Google visibility plus WhatsApp ordering — at €1,890 setup plus €49 a month. The tools alone do not do it: self-serve catalog platforms charge around $29 a month and still leave the owner to build every cut, weight and template alone, which a busy butcher never does. And unlike a delivery app, which takes commission and keeps the customer, a WhatsApp pre-order keeps the customer yours, at zero commission. We start with a free sample catalog of twenty of your items, so you judge the system on your own shelves before paying anything.",
    "related": [
      "halal-local-seo",
      "halal-meat-box-subscription-funnel"
    ],
    "short": "Done-for-you WhatsApp pre-order setup for independent halal grocery stores and butcher shops — a catalog built around cut, weight and preparation, Ramadan and Eid pre-order slots, Urdu, Arabic and English quick-reply templates, and a counter QR code that turns the queue into booked pickups.",
    "slug": "halal-grocery-whatsapp-pre-order"
  }  ,
  {
    "audiences": [
      "Immigrant-owned small businesses in the US, UK and Canada — halal grocers and butchers, restaurants, salons, tradesmen and clinics — whose Google profile has been suspended or disabled",
      "Owners who are being asked for documents, signage photos or video verification and want every step explained in Urdu, Punjabi or plain English before anything is submitted",
      "Businesses whose appeal was already rejected once and who need the underlying violation found and fixed before the next step is taken",
      "Owners who want the recovered profile watched afterwards, so a suggested edit or a new mismatch never takes the shop off the map again"
    ],
    "deliverables": [
      "A free case assessment first — we read the suspension notice and your listing, and tell you plainly whether the case looks winnable before you pay anything",
      "A full diagnosis of why the profile was suspended: keyword-stuffed name, address mismatch, duplicate listing, ineligible category or another policy issue — named clearly, in your language",
      "The violation fixed before any appeal is filed, including matching your website name, address and phone to your documents so the evidence agrees with itself",
      "A complete evidence pack built only from your real documents — licence or registration, lease or utility bill, and clear shopfront signage photos, name and address matching exactly",
      "One clean appeal written and filed for you in clear, factual English, plus step-by-step guidance in Urdu, Punjabi or English if Google asks for video verification",
      "Optional profile protection afterwards at $79–$99 a month: suggested-edit and review alerts, and a regular suspension-risk check on the recovered listing"
    ],
    "extraImages": [
      {
        "after": "problem",
        "alt": "An open folder of plain blurred documents on a desk beside a smartphone showing a blurred shopfront photo, a set of shop keys and a pen",
        "caption": "Reinstatement is an evidence case: licence, lease and signage, name and address matching exactly. We build that pack from your real documents — never anything invented.",
        "src": "/images/services/google-business-profile-rescue-evidence.jpg"
      }
    ],
    "faqs": [
      {
        "a": "No — and be careful with anyone who says they can. Reinstatement is Google's decision alone. What we guarantee is the work: a proper diagnosis, the violation fixed first, a complete evidence pack, and one clean appeal written in clear English. We tell you before you pay whether your case looks winnable.",
        "q": "Can you guarantee my Google profile will be reinstated?"
      },
      {
        "a": "One flat fee of $299 per suspended profile, covering diagnosis, fixes, the evidence pack, the appeal and guidance through any video verification. After reinstatement, optional profile protection is $79 to $99 a month. The first case assessment is free, so you know where you stand before spending anything.",
        "q": "How much does GBP Rescue cost?"
      },
      {
        "a": "Most real businesses are suspended for small mismatches, not fraud: a keyword-stuffed business name, an address that differs from the lease, a duplicate listing, or a category Google's automated systems read as ineligible. Enforcement has tightened sharply, and legitimate shops get caught. The appeal must prove the real business, exactly as registered.",
        "q": "Why was my profile suspended when my business is real?"
      },
      {
        "a": "Only genuine proof of the real business: your business licence or registration, lease or utility bill showing the business name and address, and clear photos of your shopfront signage. We explain every item in Urdu, Punjabi or English on WhatsApp, and we never create, edit or invent a document.",
        "q": "What documents will you ask me for?"
      },
      {
        "a": "Our halal local SEO service is ongoing marketing that gets a healthy profile found first. GBP Rescue is emergency work for a profile that has already been suspended: diagnose the violation, fix it, build the evidence and file one careful appeal. Different problem, different product, different price.",
        "q": "How is this different from your local SEO service?"
      }
    ],
    "image": "/images/services/google-business-profile-rescue-hero.jpg",
    "imageAlt": "A small grocery shop owner seen from behind at his counter looking at a smartphone with a blurred screen, shelves of plain packaged goods and jars beside a bright shop window",
    "imageCaption": "The shop is real, the shelves are full — but the profile is gone from the map. GBP Rescue is the casework that argues the real business back, in the owner's own language.",
    "isNew": true,
    "name": "GBP Rescue — Suspended Google Business Profile Reinstatement",
    "priceLabel": "$299 flat per profile + optional $79–$99/mo protection",
    "priceNote": "One flat fee of $299 per suspended profile, with optional profile protection at $79–$99 a month after reinstatement. Start with a free case assessment: we tell you first whether your case looks winnable.",
    "problem": [
      "It is a Tuesday morning in Birmingham, and the halal grocer who has served the same street for nine years opens his phone to a message he does not fully understand: his Google Business Profile has been suspended. By noon the shop has vanished from Google Maps and Search. The phone that used to ring with orders — directions, opening hours, “do you have fresh lamb today?” — goes quiet, and every customer searching nearby is shown his competitor instead. Nothing about the shop changed. The shelves are full, the lease is paid, the licence is on the wall. What changed is invisible: an automated system decided something about his listing looked wrong, and the burden of proving otherwise landed on the one person least equipped to argue it in formal English.",
      "He is not alone, and the numbers explain why. Google reported removing more than 13 million fake Business Profiles in 2025 and blocking or removing 292 million policy-violating reviews, about 21% more than the year before. That enforcement is aimed at fraud, but automated waves do not stop neatly at fraudsters: practitioners report legitimate businesses suspended for a keyword added to the business name, an address that does not exactly match the lease, a duplicate listing created years ago, or a category the system reads as ineligible. Appeal queues that once took days now stretch to weeks. And each decision allows only one appeal — a rushed, templated appeal sent before the violation is fixed can spend the single chance the owner had."
    ],
    "process": [
      {
        "text": "Send us the suspension notice and your business details on WhatsApp. We read the listing against Google's policies and tell you plainly — in Urdu, Punjabi or English — what likely triggered the suspension and whether the case looks winnable. No fee, no obligation, and no promise we cannot keep.",
        "title": "Free case assessment in your language"
      },
      {
        "text": "We correct the violation before appealing: the business name, address, categories and duplicates made clean and consistent, your website matched to your documents. Then we assemble the evidence pack from your real licence, lease or utility bill and signage photos, checking that name and address agree exactly.",
        "title": "We fix first, then build the evidence"
      },
      {
        "text": "We write and file one careful appeal in clear, factual English, and stay with you through any follow-up — including video verification, explained step by step in your language before you record anything. Afterwards, optional protection watches the profile so it stays on the map.",
        "title": "One clean appeal, guided to the end"
      }
    ],
    "proof": "The demand is written in Google's own enforcement figures: more than 13 million fake Business Profiles removed in 2025 and 292 million policy-violating reviews blocked or removed, roughly 21% up on 2024 — a tightening that practitioners say has caught real, legitimate businesses in automated suspension waves, with appeal times stretching from days to weeks. The market already prices this work: generic reinstatement specialists charge from about $199 to $850, commonly $499 flat, and every one of them works in technical English. What does not exist is a specialist who explains the lease, the signage photo and the video verification to the owner in Urdu or Punjabi — which is exactly where immigrant owners get stuck, and exactly the trust our local-SEO work with halal businesses and tradesmen has already built. Our flat $299 sits below the common market price because the casework is focused: diagnose, fix, evidence, one appeal. And the free assessment protects both sides — if your case does not look winnable, we say so before any money moves.",
    "related": [
      "halal-local-seo",
      "trusted-tradesman-funnel"
    ],
    "short": "Done-for-you reinstatement for immigrant-owned small businesses whose Google Business Profile has been suspended — violation diagnosed and fixed first, a complete evidence pack built from your real documents, one clean appeal filed for you, and every step explained in Urdu, Punjabi or English on WhatsApp.",
    "slug": "google-business-profile-rescue"
  }  ,
  {
    "audiences": [
      "Small halal gift brands in the US, UK and Canada — premium dates, halal hampers and sweets — that sell only direct-to-consumer or on Instagram today",
      "Brands whose products employers would happily send, but who have no corporate page, no bulk tiers and no way for an HR team to request a quote",
      "Owners who want Ramadan and Eid corporate orders without building a sales team or learning employer outreach from scratch",
      "Brands ready for the January buying window now, who want the page, pitch and sample-box offer live before employers finalise their lists"
    ],
    "deliverables": [
      "A free corporate readiness audit first — we check what an employer finds when they search for you today, and send one ready employer pitch sample written for your products",
      "A corporate landing page built for HR buyers: bulk tiers, logo card option, multi-address delivery, lead times, and your halal certification stated clearly and only where it applies",
      "Timed outreach to HR and People-Ops decision-makers in diaspora-heavy cities, written around the Ramadan and Eid calendar with the etiquette employers are afraid of getting wrong",
      "A quote-request funnel with a sample-box offer, so an interested employer can taste before committing — every sample approved by you before it is sent",
      "Short unboxing and sample-box demo videos that show an employer exactly what their staff or clients would receive",
      "Seasonal reporting in plain numbers — employers approached, replies, samples sent, quotes requested — plus year-end and new-hire gifting follow-up so the funnel earns beyond one season"
    ],
    "extraImages": [
      {
        "after": "problem",
        "alt": "Rows of plain gift boxes filled with dates, dried apricots and figs being packed on a table, hands tying ribbon on a finished box beside blank cards",
        "caption": "Bulk is a different operation from single orders: identical boxes, logo cards, many addresses. The funnel is built around that order before an employer ever asks.",
        "src": "/images/services/corporate-ramadan-eid-gifting-funnel-sample-box.jpg"
      }
    ],
    "faqs": [
      {
        "a": "No — and be careful with anyone who says they can. Employers decide on price, product and timing. What we build is the route to that decision: a corporate page with bulk tiers, timed outreach to HR and People-Ops teams, a quote funnel and a sample-box offer, reported in plain numbers.",
        "q": "Can you guarantee corporate orders for our brand?"
      },
      {
        "a": "The one-time B2B funnel setup is $750 to $1,500, with a seasonal retainer of $399 to $699 a month through the Ramadan and Eid window, or a per-corporate-order commission if you prefer. It starts with a free corporate readiness audit and one ready employer pitch sample.",
        "q": "How much does the Corporate Ramadan–Eid Gifting Funnel cost?"
      },
      {
        "a": "Yes — that is exactly who this is built for. Corporate buyers do not need a bigger shop; they need bulk tiers, a logo card, multi-address delivery and halal certification stated clearly. We build that page and the outreach around the products you already sell to consumers today.",
        "q": "We only sell to consumers on Instagram. Can we do corporate?"
      },
      {
        "a": "The sample box itself is your product at your cost, and we state that plainly before anything is sent. We write the pitch, choose the employers worth approaching and run the follow-up; you approve every sample before it leaves. No surprise costs, and no samples without your written approval.",
        "q": "Who pays for the sample boxes sent to employers?"
      },
      {
        "a": "Our halal beauty funnel sells to individual consumers, and our catering funnel wins family events. This one sells your gift boxes to employers: the buyer is an HR or People-Ops team ordering for staff and clients, the calendar is Ramadan and Eid, and the order is bulk, not single.",
        "q": "How is this different from your other halal brand services?"
      }
    ],
    "image": "/images/services/corporate-ramadan-eid-gifting-funnel-hero.jpg",
    "imageAlt": "A woman in a hijab seen from behind placing a blank greeting card into an elegant gift hamper of premium dates, pistachios and sweets in plain boxes with gold ribbon on a wooden table",
    "imageCaption": "The product is already gift-worthy. What is missing is the corporate page, bulk tiers and employer outreach that turn one hamper into a hundred-employee order.",
    "isNew": true,
    "name": "Corporate Ramadan–Eid Gifting Funnel for Halal Gift Brands",
    "priceLabel": "$750–$1,500 setup + $399–$699/mo seasonal retainer",
    "priceNote": "The one-time B2B funnel setup is $750–$1,500, plus a seasonal retainer of $399–$699 a month through the Ramadan and Eid window, or a per-corporate-order commission. Start with a free corporate readiness audit and one ready employer pitch sample.",
    "problem": [
      "It is December in London, and a small halal dates brand is doing what it does every December: packing single boxes for Instagram customers, one order at a time, each one a few dozen pounds. Across the city, an HR manager at a company with four hundred staff is quietly planning Ramadan. She has Muslim employees she wants to recognise properly, clients she wants to thank, and a budget line for it — but when she searches for halal corporate gift boxes, she finds two large specialists and nobody else. The small brand with the better dates never appears, because it has no corporate page, no bulk pricing, no logo card, no multi-address delivery — nothing an employer can actually buy. So the order goes to the big name, again, and the small brand packs another single box.",
      "The money being missed is not small. Corporate gifting overall was estimated at about $887 billion in 2025, rising to about $957 billion in 2026, with forecasts around $1.31 trillion by 2030 — and halal corporate gifting is already real business: one London specialist lists organisations such as Microsoft, KPMG, Heathrow and Qatar Airways among its corporate clients, a US provider sells corporate boxes from $45 per recipient and customised boxes for a partner's 22 locations and more than 3,100 employees, and another reports halal corporate orders commonly starting around $5,000. One employer order can equal weeks of consumer sales. Ramadan 2027 is expected to begin around 8 February 2027, subject to moon sighting, employers place these orders by late January, and Eid al-Fitr follows as a second gifting wave — which means the funnel has to exist in December, not February."
    ],
    "process": [
      {
        "text": "We search for your brand the way an HR manager would, show you exactly what she finds today, and write one ready employer pitch using your real products and prices. You see the gap and the pitch before deciding anything.",
        "title": "Free corporate readiness audit and pitch sample"
      },
      {
        "text": "Bulk tiers, logo card, multi-address delivery, lead times and your certification stated exactly as you approve it, plus the sample-box offer and unboxing demo videos. We never hold your inventory or fulfil orders — qualified inquiries come straight to you.",
        "title": "We build the corporate page and quote funnel"
      },
      {
        "text": "We approach HR and People-Ops teams ahead of the January buying window, follow up through Ramadan and into the Eid wave, and report employers approached, replies, samples and quote requests each month — then carry the list into year-end and new-hire gifting.",
        "title": "Timed employer outreach, reported in plain numbers"
      }
    ],
    "proof": "The demand is already being served — just not by small brands. Corporate gifting overall was estimated at about $887 billion in 2025 and about $957 billion in 2026, forecast to reach roughly $1.31 trillion by 2030. Inside that market, halal corporate gifting is proven: a London specialist names Microsoft, KPMG, Heathrow and Qatar Airways among its corporate clients; a US provider prices corporate boxes from $45 per recipient — so a single 100-employee order is about $4,500 — and customised boxes across a partner's 22 locations for more than 3,100 employees; another reports halal corporate orders commonly starting around $5,000. Generic gifting agencies run on the Christmas calendar and cannot credibly write Ramadan etiquette — iftar timing, alcohol- and gelatin-free contents, when Eid gifting is more appropriate — and an employer who gets that wrong faces real embarrassment, which is why HR buyers choose the supplier who clearly understands it. That understanding, plus a corporate page and timed outreach, is the whole product. We start with a free audit and a ready pitch sample, so you judge us on your own products before paying anything.",
    "related": [
      "halal-beauty-sales-funnel",
      "halal-catering-booking-funnel"
    ],
    "short": "Done-for-you B2B funnel for small halal gift and dates brands that sell only to consumers today — a corporate landing page with bulk tiers and logo cards, timed outreach to HR and People-Ops decision-makers, a quote-request funnel with a sample-box offer, and unboxing demo videos, ready before the January buying window.",
    "slug": "corporate-ramadan-eid-gifting-funnel"
  }  ,
  {
    "audiences": [
      "Solo and small private pediatric speech-therapy practices in the US, UK and Canada where the therapist speaks Urdu, Punjabi or Arabic",
      "Practices with open evaluation slots, a second therapist joining, or a waiting list they want to fill with the right families",
      "Clinicians who live on referrals today and have never bought marketing, but whose language advantage is invisible on Google",
      "Owners who want parent inquiries in their own language without learning local SEO, content and booking systems themselves"
    ],
    "deliverables": [
      "A free bilingual visibility audit first — we search the way an Urdu- or Arabic-speaking parent searches and show you exactly what she finds today",
      "Local landing pages for the searches parents really use — Urdu speaking speech therapist, Arabic speech therapy for children, speech delay and stuttering pages in your city",
      "A Google Business Profile rebuild that states your languages, ages served and evaluation process clearly, with reviews requested the right way",
      "Parent-friendly pages that answer the bilingual-development worry honestly — home language, school language, and when an evaluation helps — in your approved wording",
      "A free parent-consultation and evaluation booking funnel with reminders, so an anxious parent can take one small step instead of filling a long form",
      "Dignified short videos of you, the therapist — introductions and milestone explainers — plus monthly reporting in plain numbers: searches, calls, consultations and evaluations booked"
    ],
    "extraImages": [
      {
        "after": "problem",
        "alt": "Hands fanning plain coloured picture cards over a table with wooden animal toys and a small therapy mirror",
        "caption": "Picture cards and a mirror are the tools of the session. Our videos show your tools and your face — never a child without written parental consent.",
        "src": "/images/services/bilingual-speech-booking-funnel-picture-cards.jpg"
      }
    ],
    "faqs": [
      {
        "a": "No — and be careful with anyone who says they can. Parents decide on trust, distance, fees and your availability. What we build is the route to that decision: bilingual local pages, a Google profile that states your languages, a free parent-consultation funnel and short therapist videos, reported in plain numbers.",
        "q": "Can you guarantee new speech-therapy clients for our practice?"
      },
      {
        "a": "The one-time funnel build is $750 to $1,500, plus a monthly retainer of $349 to $599 for local SEO, content and booking follow-up. It starts with a free bilingual visibility audit showing what Urdu- and Arabic-speaking parents find when they search for you today.",
        "q": "How much does the Bilingual Speech Booking Funnel cost?"
      },
      {
        "a": "Only if you have open evaluation slots, are hiring another therapist, or want a waiting list you control. The free audit checks that first. If your diary is genuinely full with no room to grow, we will say so plainly and you should not buy this funnel.",
        "q": "Our practice is already busy. Is this still for us?"
      },
      {
        "a": "Never without written parental consent, and our default is not to film children at all. The videos feature you, the therapist — introductions and milestone explainers in your own words — with picture cards, toys and your therapy room doing the visual work instead of any child.",
        "q": "Do you film children for the marketing videos?"
      },
      {
        "a": "Generic agencies write English pages for large clinic chains and charge several times more. We build for solo and small bilingual practices: Urdu, Punjabi and Arabic parent concerns written credibly, languages stated clearly on Google, and a consultation funnel priced for a private practice, not a chain.",
        "q": "How is this different from generic speech-therapy SEO?"
      }
    ],
    "image": "/images/services/bilingual-speech-booking-funnel-hero.jpg",
    "imageAlt": "A speech therapist in a hijab seen from behind arranging picture cards of animals and fruit with wooden toys on a low table in a bright therapy room",
    "imageCaption": "The clinical skill is already there. What is missing is the bilingual visibility that lets a searching parent find the therapist who speaks her language.",
    "isNew": true,
    "name": "Bilingual Speech Booking Funnel for Urdu and Arabic Speech Therapists",
    "priceLabel": "$750–$1,500 build + $349–$599/mo",
    "priceNote": "The one-time funnel build is $750–$1,500, plus a monthly retainer of $349–$599 for local SEO, parent content and booking follow-up. Start with a free bilingual visibility audit — we show you what Urdu- and Arabic-speaking parents find when they search for you today.",
    "problem": [
      "It is evening in Toronto, and a mother is searching on her phone in the words she actually thinks in: Urdu speaking speech therapist near me. Her three-year-old speaks Urdu at home, a few English words at nursery, and far fewer words than the other children — and she is carrying the question every bilingual parent carries: is two languages the problem, and should we stop speaking Urdu at home? Across the city sits exactly the therapist she needs, a licensed speech-language pathologist who speaks Urdu herself. But her Google profile never says so, her website reads like every generic clinic page in English, and there is no simple way to book a first parent consultation. So the mother joins a public waiting list, or pays a large chain that cannot assess her child in the language he dreams in. The therapist with empty Tuesday slots never learns she existed.",
      "The waiting lists behind that search are documented and long. More than 3.4 million children in the US have speech or language challenges, roughly half of school districts cannot fill speech-language pathologist vacancies, and wait times stretch to six months and beyond. In England, more than 76,000 children are waiting for speech and language therapy, over 6,000 of them for more than a year — a record high. Parents who can pay do not wait: a private session commonly runs $100 to $250 and an evaluation $175 to $300 or more, and because a child attends weekly, one new family is worth $400 to $1,000 a month to a practice. Bilingual therapists are the scarcest part of an already scarce workforce — which makes your language advantage valuable, but only if a searching parent can actually see it."
    ],
    "process": [
      {
        "text": "We search for your practice the way an Urdu-, Punjabi- or Arabic-speaking parent would, check your Google profile, languages and booking path, and show you the gap in plain screenshots. We also check your real capacity — open slots or a new therapist — before recommending anything.",
        "title": "Free bilingual visibility audit"
      },
      {
        "text": "Local language pages, parent-concern pages, your rebuilt Google profile and the free parent-consultation funnel, all in wording you approve. We never provide therapy or diagnosis and never promise outcomes — qualified parent inquiries come straight to your licensed practice.",
        "title": "We build the pages and booking funnel"
      },
      {
        "text": "Short introduction and milestone-explainer videos featuring you, never a child without written parental consent, plus local content each month. You see searches, calls, consultations and evaluations booked — and we adjust toward the families you actually have room for.",
        "title": "Therapist videos and monthly plain-number reporting"
      }
    ],
    "proof": "Demand is not the question; visibility is. Over 3.4 million US children have speech or language challenges while about half of school districts cannot fill speech-language pathologist roles and waits run to six months or more; England's waiting list passed 76,000 children, with over 6,000 waiting more than a year. Private-pay parents already spend $100 to $250 a session and $175 to $300 or more per evaluation, so one weekly family covers a large share of this retainer on its own. Generic speech-therapy SEO agencies exist, but their tiers run roughly $495 to $3,495 a month, typical retainers reach $1,500 to $3,500, and their copy is English-generic — written for chains, not for a mother wondering whether speaking Urdu at home caused her child's delay. No specialist serving bilingual practices showed up in our research. That gap — scarce bilingual clinicians, record waiting lists, and parents searching in their own language — is the whole product. We start with the free audit, so you judge the gap on your own search results before paying anything.",
    "related": [
      "muslim-therapist-funnel",
      "tutoring-enrollment-funnel"
    ],
    "short": "Done-for-you booking funnel for solo and small bilingual pediatric speech-therapy practices — local pages for Urdu, Punjabi and Arabic searches, a Google profile that states your languages clearly, parent-friendly landing pages, a free parent-consultation booking funnel and dignified therapist videos.",
    "slug": "bilingual-speech-booking-funnel"
  }  ,
  {
    "audiences": [
      "Solo and small women-only pelvic-health physiotherapy practices in the US, UK and Canada — postpartum recovery, bladder leakage, pelvic pain, prolapse support and pregnancy preparation",
      "Practices with open evaluation slots, a second clinician joining, or a waiting list they want to fill with the right patients",
      "Clinicians who live on referrals today and have never bought marketing, but whose privacy and female-only care are invisible on Google",
      "Owners who want confidential consultation bookings without learning local SEO, content and booking systems themselves"
    ],
    "deliverables": [
      "A free privacy and visibility audit first — we search the way a woman searching privately searches and show you exactly what she finds today",
      "Privacy-first local landing pages for the searches women really use — female pelvic floor physiotherapist, women's health physiotherapy, postpartum physio in your city",
      "A Google Business Profile rebuild that states female clinician, private room, languages and assessment process clearly, with reviews requested the right way",
      "Consent-led pages that answer the real fears honestly — what a first visit involves, that internal examination is never assumed, modest dress and prayer timing respected, a companion welcome — in your approved wording",
      "A confidential consultation and evaluation booking funnel with discreet reminders, so a nervous woman can take one small step instead of phoning a busy reception desk",
      "Dignified short videos of you, the clinician — introductions and first-visit explainers, never a patient — plus monthly reporting in plain numbers: searches, calls, consultations and evaluations booked"
    ],
    "extraImages": [
      {
        "after": "problem",
        "alt": "An empty serene private consultation room with two comfortable chairs, a small table with a blank notebook and cup of tea, and a closed door",
        "caption": "Privacy is the product women are buying first. Our pages and videos show the closed door and the calm room — never a patient.",
        "src": "/images/services/dignified-pelvic-health-booking-funnel-private-room.jpg"
      }
    ],
    "faqs": [
      {
        "a": "No — and be careful with anyone who says they can. Women decide on trust, privacy, distance, fees and your availability. What we build is the route to that decision: privacy-first local pages, a Google profile that states female clinician and private room, a confidential booking funnel and dignified clinician videos, reported in plain numbers.",
        "q": "Can you guarantee new patients for our pelvic-health practice?"
      },
      {
        "a": "The one-time funnel build is $750 to $1,500, plus a monthly retainer of $349 to $599 for local SEO, content and booking follow-up. It starts with a free privacy and visibility audit showing what women searching privately for pelvic-health care find when they look for you today.",
        "q": "How much does the Dignified Pelvic Health Booking Funnel cost?"
      },
      {
        "a": "Only if you have open evaluation slots, are hiring another clinician, or want a waiting list you control. The free audit checks that first. If your diary is genuinely full with no room to grow, we will say so plainly and you should not buy this funnel.",
        "q": "Our practice is already busy or waitlisted. Is this still for us?"
      },
      {
        "a": "Never. No patient photographs, videos, names or stories are used in any content we create. The videos feature you, the clinician — introductions and first-visit explainers in your own words — with your private room, folded towels and calm space doing the visual work instead of any patient.",
        "q": "Do you film patients or use their stories in marketing?"
      },
      {
        "a": "Generic agencies write sports and orthopaedic copy for large clinic groups and charge several times more. We build for solo and small women-only practices: consent-led assessment, modest dress, prayer timing and companion welcome written credibly, female clinician stated clearly on Google, and pricing a private practice can carry.",
        "q": "How is this different from generic physiotherapy SEO?"
      }
    ],
    "image": "/images/services/dignified-pelvic-health-booking-funnel-hero.jpg",
    "imageAlt": "A female physiotherapist in a hijab seen from behind preparing a calm private women's health treatment room with a neatly made couch and folded blanket",
    "imageCaption": "The clinical skill and the private room already exist. What is missing is the dignified visibility that lets a woman searching in private find you.",
    "isNew": true,
    "name": "Dignified Pelvic Health Booking Funnel for Women-Only Physiotherapy Practices",
    "priceLabel": "$750–$1,500 build + $349–$599/mo",
    "priceNote": "The one-time funnel build is $750–$1,500, plus a monthly retainer of $349–$599 for local SEO, privacy-first content and booking follow-up. Start with a free privacy and visibility audit — we show you what women searching privately find today.",
    "problem": [
      "It is late in Toronto, and a new mother is searching on her phone with the door closed: female pelvic floor physiotherapist near me. Months after her baby, she still leaks when she coughs, her back aches, and she has told almost no one — not because she does not want help, but because she cannot face explaining this to a male clinician in a busy mixed gym, or being examined without knowing exactly what will happen and what she can decline. Across the city sits exactly the practice she needs: a licensed women-only pelvic-health physiotherapist, private room, consent-led assessment, a companion welcome. But her Google profile never says female clinician, her website reads like every generic physio page about sports injuries, and there is no confidential way to book a first consultation. So the mother does nothing, again, and the clinician with open Thursday slots never learns she existed.",
      "The demand behind that quiet search is documented and growing. The women's health rehabilitation market is forecast to grow from about $5.20 billion in 2025 to about $9.85 billion by 2035, driven by pelvic-floor disorder prevalence and falling stigma; postpartum rehabilitation is growing faster still. In a 2026 study of 200 women, 72.5% preferred in-person care with a female physiotherapist, naming modesty and same-sex provider as the real factor in taking up care. Private-pay economics are strong: a session commonly runs $100 to $250, an evaluation $150 to $350, and a course typically runs six to twelve sessions, so one new patient is worth roughly $800 to $2,400 or more to a practice. The women are searching. The question is whether they can find a practice that feels safe enough to book."
    ],
    "process": [
      {
        "text": "We search for your practice the way a woman searching privately would, check your Google profile, privacy wording and booking path, and show you the gap in plain screenshots. We also check your real capacity — open slots or a new clinician — before recommending anything.",
        "title": "Free privacy and visibility audit"
      },
      {
        "text": "Privacy-first local pages, consent-led first-visit pages, your rebuilt Google profile and the confidential consultation funnel, all in wording you approve. We never provide treatment or diagnosis and never promise outcomes — qualified bookings come straight to your licensed practice.",
        "title": "We build the pages and booking funnel"
      },
      {
        "text": "Short introduction and first-visit explainer videos featuring you, never a patient, plus local content each month. You see searches, calls, consultations and evaluations booked — and we adjust toward the patients you actually have room for.",
        "title": "Clinician videos and monthly plain-number reporting"
      }
    ],
    "proof": "Demand is not the question; dignified visibility is. Women's health rehabilitation is forecast to grow from about $5.20 billion in 2025 toward $9.85 billion by 2035 as stigma falls and women seek treatment earlier, and postpartum rehabilitation equipment alone is growing at over 10% a year. A 2026 study of 200 women found 72.5% preferred in-person care with a female physiotherapist, with modesty and same-sex provider the deciding factors. Private patients already pay $100 to $250 a session and $150 to $350 per evaluation, and a six-to-twelve-session course means one or two new patients cover this retainer. Generic physiotherapy agencies exist, but their starter-to-growth tiers run roughly $600 to $1,450 a month — solo cash-pay clinic estimates reach $1,200 to $2,500 — and their copy is sports-generic, written for clinic groups, not for a woman who has told no one she leaks. No privacy-specific specialist for women-only practices showed up in our research. That gap is the whole product, and the free audit lets you judge it on your own search results before paying anything.",
    "related": [
      "dignified-birth-funnel",
      "muslim-therapist-funnel"
    ],
    "short": "Done-for-you booking funnel for solo and small women-only pelvic-health physiotherapy practices — privacy-first local pages, a Google profile that states female clinician and private room, confidential consultation booking and dignified clinician videos.",
    "slug": "dignified-pelvic-health-booking-funnel"
  }  ,
  {
    "audiences": [
      "Independent bilingual ABA clinics in the US with Urdu- or Arabic-speaking staff, especially new locations with open slots to fill",
      "Muslim-friendly clinics that already offer same-gender therapist options, halal meals or prayer-time respect, but never say so where parents search",
      "Clinic owners who rely on referrals and waitlists today and have never bought marketing written for their families",
      "Operators who want qualified family intakes without learning local SEO, bilingual content and intake systems themselves"
    ],
    "deliverables": [
      "A free family visibility audit first — we search the way an Urdu- or Arabic-speaking parent searches and show you exactly what she finds today",
      "Bilingual local landing pages for the searches parents really use — Arabic ABA therapy near me, Urdu-speaking ABA, autism clinic in your city",
      "A Google Business Profile rebuild that states your languages, same-gender therapist options, halal meals and prayer-time respect clearly, with reviews requested the right way",
      "Urdu and Arabic pages that answer the real fears honestly — what intake involves, how insurance authorisation works in plain words, parent training in their own language — in your approved wording",
      "A free parent guide lead magnet, 'The first 30 days after diagnosis', plus a callback and intake booking funnel that sends family details only into your own secure, HIPAA-conscious system — never into chat apps",
      "Dignified facility and staff-only videos — introductions and 'what intake looks like' explainers, never a child — plus monthly reporting in plain numbers: searches, guide downloads, callbacks and intakes booked"
    ],
    "extraImages": [
      {
        "after": "problem",
        "alt": "An empty, calm ABA therapy room with a small table, picture cards, wooden blocks and a soft mat in bright daylight",
        "caption": "Parents are trusting you with their child. Our pages and videos show the calm room and your team — never a child, never a family story.",
        "src": "/images/services/faith-aware-aba-family-intake-funnel-therapy-room.jpg"
      }
    ],
    "faqs": [
      {
        "a": "No — and be careful with anyone who says they can. Families decide on trust, language, distance, insurance and your open slots. What we build is the route to that decision: bilingual local pages, a Google profile that states your languages and faith-aware care, a parent guide and a callback intake funnel, reported in plain numbers.",
        "q": "Can you guarantee new families for our ABA clinic?"
      },
      {
        "a": "The one-time funnel build is $1,000 to $2,000, plus a monthly retainer of $499 to $799 for local SEO, bilingual content and intake follow-up. It starts with a free family visibility audit showing what Urdu- and Arabic-speaking parents find when they search for ABA therapy in your city today.",
        "q": "How much does the Faith-Aware ABA Family Intake Funnel cost?"
      },
      {
        "a": "Only if you have open slots, a new location filling its caseload, or a waitlist you want to build with the right families. The free audit checks that first. If every seat is full with no room to grow, we will say so plainly and you should not buy this funnel.",
        "q": "Our clinic is already waitlisted. Is this still for us?"
      },
      {
        "a": "Never. No child is photographed, filmed or named in any content we create. Videos show your facility and staff only, and family health details go only into your own secure intake system — never into chat apps. Parents see a calm, dignified clinic they can trust with their child.",
        "q": "Do you film children or use family stories in marketing?"
      },
      {
        "a": "Generic ABA agencies write English-only copy for large chains and their full programmes can run $3,000 to $6,000 a month. We build for independent bilingual clinics: Urdu and Arabic pages, same-gender therapist options, halal meals and prayer-time respect written credibly, at pricing a growing clinic can carry.",
        "q": "How is this different from generic ABA marketing agencies?"
      }
    ],
    "image": "/images/services/faith-aware-aba-family-intake-funnel-hero.jpg",
    "imageAlt": "A mother in a hijab seen from behind speaking with a welcoming staff member at the reception desk of a bright bilingual ABA clinic",
    "imageCaption": "The bilingual team and the open slots already exist. What is missing is the visibility that lets a parent searching in Urdu or Arabic find you.",
    "isNew": true,
    "name": "Faith-Aware ABA Family Intake Funnel for Bilingual Autism Clinics",
    "priceLabel": "$1,000–$2,000 build + $499–$799/mo",
    "priceNote": "The one-time funnel build is $1,000–$2,000, plus a monthly retainer of $499–$799 for local SEO, bilingual content and intake follow-up. Start with a free family visibility audit — we show you what Urdu- and Arabic-speaking parents find today.",
    "problem": [
      "It is late in Chicago, and a mother is searching on her phone in Arabic after putting her son to bed: Arabic ABA therapy near me. The diagnosis came three weeks ago. She has a folder of papers she only half understands, an insurance letter she is afraid to open, and one quiet hope — a clinic where someone can explain the next steps in her own language, where she can ask about a female therapist, halal meals and prayer times without feeling she is asking too much. Across the city sits exactly that clinic: bilingual staff, open morning slots at a new location, a team that already serves families like hers. But its Google profile never mentions Arabic or Urdu, its website is English-only and written for referring doctors, and the only next step is a phone number that goes to voicemail. So she closes the tab, and the clinic with empty chairs never learns she existed.",
      "The demand behind that quiet search is documented and growing. The CDC reported in April 2025 that autism now affects 1 in 31 eight-year-olds, up from 1 in 36. The number of children receiving ABA grew 189% between 2021 and 2025 in CMS data, BCBA job postings reached 132,307 in 2025, and the ABA market is forecast to grow from about $7.97 billion in 2025 to about $10.39 billion by 2031. New centres are opening now — and every new location has the same problem: a caseload to fill, quickly, with the right families. Agency-published benchmarks put one authorised ABA client's value in the tens of thousands of dollars a year, which means a single family intake can cover this retainer many times over. The families are searching. The question is whether they can find a clinic that speaks their language — literally and culturally."
    ],
    "process": [
      {
        "text": "We search for your clinic the way an Urdu- or Arabic-speaking parent would, check your Google profile, language pages and intake path, and show you the gap in plain screenshots. We also check your real capacity — open slots or a new location — before recommending anything.",
        "title": "Free family visibility audit"
      },
      {
        "text": "Bilingual local pages, the parent guide, your rebuilt Google profile and the callback intake funnel, all in wording you approve. We never provide therapy or diagnosis and never promise insurance approval — qualified family intakes come straight into your own secure system.",
        "title": "We build the pages and intake funnel"
      },
      {
        "text": "Short facility and staff introduction videos, never a child, plus bilingual local content each month. You see searches, guide downloads, callbacks and intakes booked — and we adjust toward the families you actually have room for.",
        "title": "Staff videos and monthly plain-number reporting"
      }
    ],
    "proof": "Demand is not the question; bilingual visibility is. Autism prevalence reached 1 in 31 eight-year-olds in the CDC's April 2025 report, children receiving ABA grew 189% from 2021 to 2025, and new centres keep opening — each one a clinic that must fill a caseload from zero. Clinics themselves prove the faith-aware demand is real: some already advertise Arabic programmes and mosque visits, others build their identity on gender-sensitive care, halal diet and prayer time. What does not exist is a specialist who brings those families to independent bilingual clinics. Generic ABA agencies write English-only, paid-ads-first programmes for large chains, with full programmes published at $3,000 to $6,000 a month. One authorised client is worth tens of thousands of dollars a year in agency-published benchmarks, so one family covers this retainer many times over. The honest limit: many clinics are waitlisted for months, so this funnel is only for clinics with open slots or a new location — and the free audit checks that before you pay anything.",
    "related": [
      "bilingual-speech-booking-funnel",
      "muslim-therapist-funnel"
    ],
    "short": "Done-for-you family intake funnel for independent bilingual and Muslim-friendly ABA clinics — Urdu and Arabic local pages, a Google profile that states your languages, a free parent guide and a callback intake funnel into your own secure system.",
    "slug": "faith-aware-aba-family-intake-funnel"
  }  ,
  {
    "audiences": [
      "Licensed private Muslim-friendly or faith-integrated recovery programs — intensive outpatient, residential, sober-living and virtual cohorts — with beds or slots to fill",
      "Programs that already offer halal meals, prayer space, same-gender groups or Urdu- and Arabic-speaking staff, but never say so where families search",
      "Founders and directors who rely on referrals today and have never bought marketing written with modesty, confidentiality and family honour in mind",
      "Operators who want qualified, confidential intakes without learning local SEO, privacy-first content and intake systems themselves"
    ],
    "deliverables": [
      "A free confidential visibility audit first — we search the way a worried Muslim family searches and show you exactly what they find today",
      "Privacy-first local landing pages for the searches families really use — Muslim addiction treatment near me, Islamic rehab, faith-based recovery in your city",
      "A Google Business Profile rebuild that states your halal meals, prayer space, same-gender groups, family involvement and languages clearly, with reviews requested the right way",
      "Shame-free pages that answer the real fears honestly — what intake involves, what confidentiality means in practice, how family is involved — in your approved wording, only for care you genuinely offer",
      "A free family-guide lead magnet, 'The first step to helping someone you love, without shame', plus a confidential callback and intake booking funnel that sends health details only into your own secure system — never into chat apps",
      "Dignified facility and clinician-only videos — introductions and 'what the first call looks like' explainers, never a patient — plus monthly reporting in plain numbers: searches, guide downloads, callbacks and intakes booked"
    ],
    "extraImages": [
      {
        "after": "problem",
        "alt": "An empty, calm group counselling room with a circle of armchairs, a teapot on a table and a folded prayer mat on a shelf",
        "caption": "Families are trusting you with their most private struggle. Our pages and videos show the calm room and your clinicians — never a patient, never a story.",
        "src": "/images/services/confidential-recovery-intake-funnel-group-room.jpg"
      }
    ],
    "faqs": [
      {
        "a": "No — and be careful with anyone who says they can. Families decide on trust, privacy, distance, cost and your available beds or slots. What we build is the confidential route to that decision: local pages, a Google profile that states your faith-aware care, a family guide and a private callback intake, reported in plain numbers.",
        "q": "Can you guarantee admissions for our recovery program?"
      },
      {
        "a": "The one-time funnel build is $1,500 to $2,500, plus a flat monthly retainer of $699 to $999 for local SEO, content and intake follow-up. It is flat-fee marketing only — never per lead and never per admission. It starts with a free confidential visibility audit of what families find today.",
        "q": "How much does the Confidential Recovery Intake Funnel cost?"
      },
      {
        "a": "Never. No patient is photographed, filmed, named or quoted in any content we create. Videos show your facility and clinicians only, and health details go only into your own secure intake system — never into chat apps. Families see a calm, dignified program that protects privacy before they ever call.",
        "q": "Do you use patient photos, videos or recovery stories?"
      },
      {
        "a": "Licensed private programs with beds or slots to fill: intensive outpatient, residential, sober-living and virtual recovery cohorts that genuinely offer Muslim-friendly care. Many UK services are NHS or free community-based with no marketing budget, so the honest fit is mainly US and Canadian private programs with real capacity.",
        "q": "Which programs is this funnel actually for?"
      },
      {
        "a": "Generic agencies write English-only, paid-ads-first copy and their retainers commonly run $3,000 to $8,000 a month. We write shame-free, faith-literate pages — halal meals, prayer space, same-gender groups, family involvement — for smaller Muslim-friendly programs, at flat pricing they can carry, with no patient brokering ever.",
        "q": "How is this different from generic treatment marketing agencies?"
      }
    ],
    "image": "/images/services/confidential-recovery-intake-funnel-hero.jpg",
    "imageAlt": "A woman in a hijab seen from behind speaking quietly with a staff member at the reception desk of a calm private recovery centre",
    "imageCaption": "The faith-aware care and the open slots already exist. What is missing is the confidential visibility that lets a searching family find you.",
    "isNew": true,
    "name": "Confidential Recovery Intake Funnel for Muslim-Friendly Addiction Recovery Programs",
    "priceLabel": "$1,500–$2,500 build + $699–$999/mo flat fee",
    "priceNote": "The one-time funnel build is $1,500–$2,500, plus a flat monthly retainer of $699–$999 for local SEO, content and intake follow-up. Flat fee only — never per lead or per admission. Start with a free confidential visibility audit.",
    "problem": [
      "It is past midnight in Houston, and a father is searching on his phone with the screen brightness turned down: Muslim addiction treatment near me. His son has promised to stop three times. The family has told nobody — not the relatives, not the mosque, not even the younger children. What he is looking for is very specific: a licensed program where the food is halal, where his son can pray without explaining himself, where groups are same-gender, where someone on staff might speak Urdu or Arabic, and where the first conversation can happen quietly, without shame. Across the same city sits exactly that program: an intensive outpatient centre with open evening slots, Muslim-friendly care built into its daily routine, clinicians who understand tawba and family honour. But its Google profile never says any of that. Its website reads like every generic treatment chain, and the only next step is a loud phone number and a form asking for details the family is not ready to type. So he closes the tab, and the program with empty chairs never learns he existed.",
      "The need behind that quiet search is documented and growing. A January 2026 report from ISPU and the Stanford Muslim Mental Health Lab found that American Muslims seeking substance-use care often could not find culturally and religiously sensitive treatment, and called Muslim-centred addiction resources an urgent need. The substance-abuse treatment market is forecast to grow from about $12.38 billion in 2026 to about $16.07 billion by 2031, while tens of millions of people who need treatment never reach it — that treatment gap is the demand. New Muslim-specific programs are launching now, from virtual recovery cohorts to faith-integrated outpatient centres, and every one of them faces the same problem: beds and slots to fill, with families who search in private and decide on trust. Agency-published benchmarks put the cost of one admission at $1,500 to $3,500 in marketing spend alone, which means a single appropriate admission can cover months of this retainer. The families are searching. The question is whether they can find a program that understands them."
    ],
    "process": [
      {
        "text": "We search for your program the way a Muslim family would at midnight, check your Google profile, local pages and intake path, and show you the gap in plain screenshots. We also check your real capacity — open beds or slots — before recommending anything.",
        "title": "Free confidential visibility audit"
      },
      {
        "text": "Privacy-first local pages, the family guide, your rebuilt Google profile and the confidential callback intake funnel, all in wording you approve. We never provide treatment or diagnosis and never promise recovery outcomes — qualified intakes come straight into your own secure system.",
        "title": "We build the pages and intake funnel"
      },
      {
        "text": "Short facility and clinician introduction videos, never a patient, plus local content each month. You see searches, guide downloads, callbacks and intakes booked — and we adjust toward the families you actually have room for.",
        "title": "Clinician videos and monthly plain-number reporting"
      }
    ],
    "proof": "Demand is not the question; confidential visibility is. The ISPU and Stanford Muslim Mental Health Lab report of January 2026 describes an urgent need for Muslim-centred addiction resources, the treatment market keeps growing toward $16.07 billion by 2031, and new Muslim-specific programs keep launching — each one a program that must fill beds and slots from zero. Generic treatment agencies exist, but they write English-only, paid-ads-first copy for large chains, with retainers commonly published at $3,000 to $8,000 a month and a cost per admission of $1,500 to $3,500. None of them write credibly about halal meals, prayer, same-gender groups and family honour. The honest limits: many UK services are NHS or free community-based with no marketing budget, so the real buyer is a US or Canadian private program with capacity; and this is flat-fee marketing for licensed programs only — never per lead, never per admission, never a treatment or recovery-outcome claim.",
    "related": [
      "muslim-therapist-funnel",
      "dignified-family-law-consultation-funnel"
    ],
    "short": "Done-for-you confidential intake funnel for licensed Muslim-friendly recovery programs — privacy-first local pages, a Google profile that states your faith-aware care, a family guide and a private callback intake into your own secure system.",
    "slug": "confidential-recovery-intake-funnel"
  }  ,
  {
    "audiences": [
      "New Yemeni coffee house franchisees preparing a grand opening, who received a brand but no local customers with it",
      "Independent karak, Adeni chai and Muslim-led late-night cafés that are busy by word of mouth but invisible on Google after 8 p.m.",
      "Owners whose Ramadan nights — iftar to suhoor — should be their biggest weeks of the year, but whose hours, menus and offers never reach searching families",
      "Multi-location operators who want every new location launched the same proven way, with catering and private-gathering inquiries arriving by WhatsApp"
    ],
    "deliverables": [
      "A free late-night visibility audit first — we search the way your customers search at 11 p.m. and show you exactly what they find today",
      "A grand-opening campaign: teaser short videos before you open, an opening-week offer page, and a first-hundred-customers list so opening week builds a base, not just a queue",
      "A Google Business Profile rebuild with correct late hours, menu, photos and attributes, plus local pages for the searches that matter — coffee near me open late, chai near me, late night cafe near me, Yemeni coffee in your city",
      "Ramadan special-hours pages built before the month begins — iftar and post-taraweeh hours, suhoor offers, family seating — updated again for Eid, so the biggest nights of your year are findable",
      "A review-generation system that asks happy customers at the right moment and answers every review in your voice, plus a catering and private-gathering inquiry funnel that lands in your WhatsApp",
      "Twelve short videos a month — the dallah pour, Adeni chai, pistachio latte, pastry, the room at night — filmed with your team or with consenting customers only, plus monthly reporting in plain numbers: searches, calls, direction requests, reviews and inquiries"
    ],
    "extraImages": [
      {
        "after": "problem",
        "alt": "A calm late-night chai café interior with glasses of karak chai, honeycomb pastry and dates on wooden tables, arched windows onto a dark street",
        "caption": "An alcohol-free, family-friendly room open past midnight is the product. Our pages, profile and videos make sure your city knows it is there.",
        "src": "/images/services/late-night-cafe-launch-funnel-interior.jpg"
      }
    ],
    "faqs": [
      {
        "a": "No — and be careful with anyone who says they can. Nightly trade depends on your location, menu, prices, service and the community around you. What we build is the route to that trade: a Google profile and local pages that win the late-night searches, a grand-opening campaign, reviews gathered the right way, Ramadan hours pages and monthly short videos, reported in plain numbers.",
        "q": "Can you guarantee our café will be full every night?"
      },
      {
        "a": "The one-time launch package is $999 to $1,999 per location — grand-opening campaign, Google Business Profile, local pages, review system and your first videos — plus a monthly retainer of $399 to $699 per location for local SEO, twelve short videos a month and reporting. It starts with a free late-night visibility audit of what customers find today.",
        "q": "How much does the Late-Night Café Launch & Local Funnel cost?"
      },
      {
        "a": "Yes. We build your local presence inside your franchisor's brand rules — your city pages, your Google profile, your opening campaign and your videos all follow the guidelines you give us. Staying inside those rules remains your responsibility as the franchisee, and we flag anything that might conflict before it is published. We never sell franchises and never promise investment returns; this is marketing for your location only.",
        "q": "We are a franchise location. Can you work within brand guidelines?"
      },
      {
        "a": "Only with clear consent, and never by default. Most videos need no customers at all: the dallah pour, Adeni chai being made, pistachio latte art, pastry coming out of the oven, the room at night. Where people appear, they are your team, or customers who have agreed to be filmed. A family-friendly, alcohol-free room is the product — we show it with respect.",
        "q": "Do you film our customers for the videos?"
      },
      {
        "a": "Generic agencies run a burger-and-pizza playbook, with published grand-opening packages from about $4,995 and retainers from about $2,895 a month. Their copy never mentions Adeni chai, qishr, Ramadan hours or an alcohol-free family room, because they do not know this world. We build only for halal and Muslim-led businesses, so the late-night daypart, the Ramadan rush and the family positioning are written credibly from the first line, at pricing a single location can carry.",
        "q": "How is this different from generic restaurant marketing agencies?"
      }
    ],
    "image": "/images/services/late-night-cafe-launch-funnel-hero.jpg",
    "imageAlt": "A barista seen from behind pouring spiced coffee from a brass dallah into small cups inside a warm Yemeni coffee house at night",
    "imageCaption": "The room, the dallah and the late hours already exist. What is missing is the visibility that lets a customer searching at 11 p.m. find you.",
    "isNew": true,
    "name": "Late-Night Café Launch & Local Funnel for Yemeni Coffee Houses and Muslim Chai Cafés",
    "priceLabel": "$999–$1,999 launch + $399–$699/mo per location",
    "priceNote": "The one-time launch package is $999–$1,999 per location, plus a monthly retainer of $399–$699 per location for local SEO, twelve short videos a month, reviews and reporting. Start with a free late-night visibility audit — we show you what customers searching at 11 p.m. find today.",
    "problem": [
      "It is 11 p.m. in Houston, and a group of friends has just left taraweeh, a family dinner and a long day. Nobody wants a bar. What they want is a warm room, Adeni chai, qishr, something sweet, and somewhere they can sit until midnight without being hurried out. One of them searches on her phone: coffee near me open late. Then: chai near me. Then: late night cafe near me. Across the same neighbourhood sits exactly the place they are looking for — a newly opened Yemeni coffee house, family-friendly and alcohol-free, open past midnight, with a dallah on every table. But its Google profile still shows the old tenant's hours, its menu is a blurry photo, there are four reviews and no opening announcement anywhere Google can see. So the group drives to the place Google showed them instead, and the new café with empty tables at its busiest hour never learns they existed.",
      "The demand behind that late-night search is documented and growing fast. The Food Institute reported in December 2026, using MenuData.ai data, that Yemeni cafés in the US have grown 352% since the end of 2023, with 93% growth in 2025 alone; 94% of Yemeni cafés stay open after 8 p.m. and 68% until midnight, while only about 14% of ordinary specialty cafés are open after 8 p.m. Six large Yemeni chains grew about 50% in 2025 to 136 locations, and the franchise pipeline keeps adding new owners — one major brand alone reported 59 locations with more than 250 in development by July 2026. Every one of those openings is a franchisee or independent owner who has invested heavily in a fit-out and now faces the same first-year problem: a room built for the night, in a city that does not yet know it exists. The customers are searching. The question is whether they can find your café at the hour you were built for."
    ],
    "process": [
      {
        "text": "We search for your café the way a customer would at 11 p.m. — coffee near me open late, chai near me, late night cafe near me — check your Google profile, hours, menu, reviews and opening presence, and show you the gap in plain screenshots before recommending anything.",
        "title": "Free late-night visibility audit"
      },
      {
        "text": "Grand-opening campaign, rebuilt Google profile, late-night local pages, Ramadan hours pages, review system and the WhatsApp catering inquiry funnel, all in wording you approve and inside your brand guidelines. We never sell franchises or promise returns — qualified inquiries come straight to you.",
        "title": "We build the launch and local funnel"
      },
      {
        "text": "Short pour, chai, pastry and ambience videos each month, your team or consenting customers only, plus local content around the questions your city is asking. You see searches, calls, direction requests, reviews and inquiries — and we adjust toward the nights and offers that actually fill tables.",
        "title": "Twelve videos a month and plain-number reporting"
      }
    ],
    "proof": "Demand is not the question; late-night visibility is. Yemeni cafés in the US grew 352% from the end of 2023 and 93% in 2025 alone in MenuData.ai data reported by The Food Institute, 94% of them stay open after 8 p.m. against about 14% of ordinary specialty cafés, and hundreds more locations are in franchise development — each one a new owner who must fill a room from zero. The economics support a retainer: franchise disclosure summaries put one major brand's investment at $375,000 to $584,000 with franchised cafés averaging about $942,000 in annual gross sales, so $399 to $699 a month is a small line against a location of that size. Generic restaurant agencies exist, but their published grand-opening packages start around $4,995 with retainers from about $2,895 a month, and their copy never mentions Adeni chai, qishr, Ramadan hours or an alcohol-free family room. Gallup also reports only 54% of US adults now drink alcohol, the lowest in ninety years, so the alcohol-free late-night room appeals well beyond the Muslim community. The honest limits: we do not sell franchises, promise investment returns or guarantee nightly trade, and brand-guideline compliance stays with you as franchisee — this is local marketing for your location, reported in plain numbers.",
    "related": [
      "halal-local-seo",
      "halal-catering-booking-funnel"
    ],
    "short": "Done-for-you grand-opening and local funnel for Yemeni coffee houses, karak and Adeni chai cafés and Muslim-led late-night cafés — Google profile, late-night local pages, Ramadan hours, reviews, catering inquiries and twelve short videos a month.",
    "slug": "late-night-cafe-launch-funnel"
  },
  {
    "audiences": [
      "Wudu and ablution unit suppliers whose website is a product catalogue, winning orders by reputation while hospital, university and airport searches go unanswered",
      "Multi-faith and quiet-room fit-out companies that need sector pages — healthcare, higher education, offices, schools, airports — written in each buyer's own language",
      "Commercial washroom refit plumbers and installers who can fit ablution facilities but have no route to the facilities managers specifying them",
      "Suppliers preparing for the pre-Ramadan facilities rush, when estates teams review prayer provision and want quotes before the month begins"
    ],
    "deliverables": [
      "A free quote-funnel audit first — we search the way a facilities manager searches, check your sector pages and quote route, and show you the gap in plain screenshots",
      "Sector landing pages for the searches that carry budgets — wudu station for workplace, ablution facilities for hospitals, prayer room for universities, offices, schools and airports — each written for that buyer's space, users and approval process",
      "A free Prayer Room Readiness Check as your lead magnet: a two-minute form covering space, plumbing, user numbers and privacy needs, so an estates manager can scope a project before speaking to anyone",
      "A quote-request funnel that gathers what you actually need to price a job — sector, site, units, installation, timescale — and delivers it straight to you, qualified and in your name",
      "Before-and-after installation short videos and case-study pages from your completed rooms, filmed empty or with written permission only, so the next estates manager sees proof, not a catalogue",
      "Monthly reporting in plain numbers: searches, readiness checks completed, quote requests by sector, and which pages produced them — so you see exactly what the funnel earns"
    ],
    "extraImages": [
      {
        "after": "problem",
        "alt": "A serene multi-faith prayer and quiet room with soft carpet, a bench, shoe rack, geometric wall panel and folded prayer mats on a shelf",
        "caption": "A finished multi-faith room is the proof an estates team wants to see. Our sector pages and case studies put your completed rooms in front of the next buyer.",
        "src": "/images/services/prayer-room-b2b-quote-funnel-room.jpg"
      }
    ],
    "faqs": [
      {
        "a": "No — and be careful with anyone who says they can. Institutional buying runs on budgets, estates plans and tender cycles that nobody controls. What we build is the route to those buyers: sector pages that match how facilities managers search, a two-minute readiness check, a quote funnel that captures the details you need, and monthly reporting that shows exactly what arrived and from where.",
        "q": "Can you guarantee a number of quote requests every month?"
      },
      {
        "a": "The one-time funnel build is $1,000 to $2,000 — sector landing pages, the Prayer Room Readiness Check, the quote-request funnel and your first installation videos — plus a monthly retainer of $399 to $699 for content, search visibility and reporting. Where it suits a supplier better, we can instead agree $75 to $150 per qualified quote request. It starts with a free quote-funnel audit.",
        "q": "How much does the Prayer Room B2B Quote Funnel cost?"
      },
      {
        "a": "No. We are a marketing service, not a hardware supplier or installer, and we never handle your products, your installation work or your customer contracts. Every qualified quote request goes straight to you, in your name, for you to price and fulfil. We also give no legal or Equality Act advice — we bring facilities and estates teams to your door with their requirements already gathered.",
        "q": "Do you sell or install wudu units yourselves?"
      },
      {
        "a": "Yes — this funnel exists because suppliers in this niche are small. The best-known names employ a handful of people, sell through a catalogue-style website and win work by reputation and word of mouth. A retainer that a single multi-unit hospital, university or airport order can repay many times over is priced for exactly that reality, and the free audit shows the gap before any money changes hands.",
        "q": "We are a small supplier. Is this built for companies our size?"
      },
      {
        "a": "Generic agencies chase washroom brands and building contractors; a faith-facilities niche is simply not on their radar, and their copy shows it. They cannot write credibly about privacy, gender separation, qibla direction, shoe storage or why washing feet in a hand basin is a health-and-safety problem. We build only for halal and Muslim-led businesses, so that literacy is in the first line, not learned on your budget.",
        "q": "How is this different from a generic B2B or construction marketing agency?"
      }
    ],
    "image": "/images/services/prayer-room-b2b-quote-funnel-hero.jpg",
    "imageAlt": "A clean modern commercial ablution area with a row of white wudu washing units, foot-washing basins, a wooden bench and shoe-storage shelves",
    "imageCaption": "The units, the bench and the shoe storage already exist in your catalogue. What is missing is the route that brings an estates manager to them.",
    "isNew": true,
    "name": "Prayer Room B2B Quote Funnel for Wudu Station and Multi-Faith Room Suppliers",
    "priceLabel": "$1,000–$2,000 build + $399–$699/mo",
    "priceNote": "The one-time funnel build is $1,000–$2,000, plus a monthly retainer of $399–$699 for sector content, search visibility and reporting — or, where it suits you better, $75–$150 per qualified quote request. Start with a free quote-funnel audit of what facilities managers find today.",
    "problem": [
      "Somewhere in London this month, an estates manager at a hospital trust is writing a business case. Muslim staff and patients are washing their feet in hand basins — a dignity problem, a slip hazard and an infection-control headache — and the chaplaincy team has asked, again, for a proper ablution facility beside the multi-faith room. She searches the way every facilities manager searches: wudu station for workplace, ablution facilities for hospitals, prayer room fit out. What she finds is a handful of small suppliers with catalogue websites written like price lists, no page that speaks to a hospital, no guidance on space or plumbing, and a contact form that asks for nothing but a name and an email. She bookmarks two, means to call, and the project slips another quarter. The supplier who could have quoted for four units never learns she existed.",
      "That search is happening more often, because institutions are building these rooms now. Seattle-Tacoma Airport opened a second interfaith room with foot-washing and a qibla inlay in June 2026; Leeds Bradford Airport opened a landside multi-faith room in February 2026 with airside ablution planned; Harvard designated a permanent Muslim prayer room with a foot-washing station in fall 2025; the University of Manitoba opened a multi-faith centre with ablution spaces in December 2025. In the UK, one established wudu supplier already lists the NHS, Tesco, Primark and major property firms among its customers, a Southampton hospital installed four units in 2025, and a London university fitted three seated units. A 2025 survey of UK Muslim physicians found 69% had difficulty praying at work and 28% felt inadequately accommodated. The buyers are estates teams with budgets. The suppliers are small specialists whose marketing never reaches them."
    ],
    "process": [
      {
        "text": "We search the way an estates manager searches — wudu station for workplace, ablution facilities for hospitals, prayer room fit out — check your pages, your quote route and your proof, and show you the gap in plain screenshots before recommending anything.",
        "title": "Free quote-funnel audit"
      },
      {
        "text": "Landing pages for hospitals, universities, offices, schools and airports, the two-minute Prayer Room Readiness Check, and a quote funnel that captures sector, space, plumbing and timescale. We never sell or install hardware and give no legal advice — qualified requests go straight to you.",
        "title": "We build the sector pages and funnel"
      },
      {
        "text": "Before-and-after videos and case studies from your finished rooms, filmed empty or with written permission, plus monthly numbers: searches, readiness checks, quote requests by sector. We adjust toward the sectors actually asking, including the pre-Ramadan facilities rush.",
        "title": "Installation proof and plain-number reporting"
      }
    ],
    "proof": "The demand is documented in openings, not opinions. Airports, universities and hospitals opened or upgraded interfaith and ablution facilities through 2025 and 2026 — Seattle-Tacoma, Leeds Bradford, Harvard and the University of Manitoba among them — and established UK suppliers already serve NHS trusts, national retailers and property firms, with multi-unit hospital and university installations completed in 2025. A 2025 survey of UK Muslim physicians found 69% struggled to pray at work and 28% felt inadequately accommodated, which is the pressure estates teams are responding to. The economics favour a funnel: units start around £299 plus VAT, premium and triple-trough models reach roughly £1,680 to £1,895 plus VAT with installation from about £99, so one multi-unit institutional order is worth thousands and a small number of quote requests repays a retainer. Generic B2B and construction agencies chase washroom brands and contractors; no specialist marketing competitor for wudu and prayer-room suppliers shows up in search. The honest limits: we do not sell or install hardware, give no legal or Equality Act advice, and guarantee no number of quote requests — this is a qualified route to institutional buyers, reported plainly.",
    "related": [
      "website-development",
      "halal-local-seo"
    ],
    "short": "Done-for-you B2B quote funnel for wudu and ablution unit suppliers, multi-faith room fit-out companies and commercial washroom refit installers — sector landing pages, a Prayer Room Readiness Check, qualified quote requests and installation videos.",
    "slug": "prayer-room-b2b-quote-funnel"
  },
  {
    "audiences": [
      "Interactive prayer mat and smart mat brands for children",
      "Quran pads, sound books and Islamic learning-toy makers",
      "Small Muslim-owned kids brands selling on Amazon, TikTok Shop or Shopify",
      "Family-run brands in the US, UK and Canada preparing for Ramadan and Eid"
    ],
    "deliverables": [
      "Ramadan and Eid gift landing pages matched to real searches — interactive prayer mat for kids, Islamic sound book, Ramadan gift by age",
      "An age-wise gift finder (ages 3–5 and 6–9) written for parents and for grandparents buying the gift",
      "Family bundle pages — two and three mats, mat-plus-book sets — with the saving shown plainly",
      "Twelve Shorts and Reels a month: product demos, gift wrapping, a parent's hands showing each feature — children filmed only with written parental consent",
      "A WhatsApp and email repeat-gift funnel: Eid, birthday and new-sibling reminders to buyers you already have",
      "Monthly plain-number reporting: searches, gift-finder completions, orders by page and video, repeat-gift reminders sent"
    ],
    "extraImages": [
      {
        "after": "deliverables",
        "alt": "Adult hands wrapping a folded children's prayer mat and an Islamic picture sound book in teal paper with gold ribbon, a lantern and dates on the table",
        "caption": "Gift buyers decide with their hearts first. Our pages and videos show the wrapping, the ribbon and the moment — not just the product label.",
        "src": "/images/services/ramadan-gift-funnel-gift.jpg"
      }
    ],
    "faqs": [
      {
        "a": "No — and be careful with anyone who says they can. Seasonal demand, stock, pricing and marketplace competition are not ours to promise. What we build is the route to gift buyers: search pages matched to how parents and grandparents actually search, an age-wise gift finder, bundle pages, twelve short videos a month and a repeat-gift reminder funnel, with monthly reporting that shows exactly what arrived and from where.",
        "q": "Can you guarantee Ramadan sales or a number of orders?"
      },
      {
        "a": "The one-time funnel setup is $750 to $1,500 — gift-finder and bundle landing pages, Ramadan and Eid gift pages, search setup and your first product demo videos — plus a monthly retainer of $399 to $699 for short-form video, seasonal pages, repeat-gift reminders and reporting. It starts with a free Ramadan readiness audit and one free demo Reel on your hero product.",
        "q": "How much does the Ramadan Gift Funnel cost?"
      },
      {
        "a": "Only with a parent's written consent, arranged by you, and never without it. Our default is hands-only and product-only demos — an adult hand pressing the mat's buttons, turning the sound book's pages, wrapping the gift — which show exactly what a gift buyer needs to see while keeping children out of advertising altogether. We also make no religious-outcome or safety claim of our own; we show only your own certified, tested product claims, in your approved wording.",
        "q": "Will you film children for our videos?"
      },
      {
        "a": "Because marketplace fees and copycat listings eat the margin on a product that sells for the price of a good gift, and the customer relationship belongs to the marketplace, not to you. Your own gift funnel keeps the full margin, captures the buyer's details for Eid, birthday and new-sibling reminders, and gives grandparents — who often buy the gift — a calm, trustworthy page instead of a marketplace listing buried under imitations.",
        "q": "We already sell on Amazon and TikTok Shop. Why do we need our own funnel?"
      },
      {
        "a": "Generic toy agencies chase large toy brands, and Muslim-specific agencies focus on mosques, charities and fashion. Neither writes credibly for a grandmother choosing a first prayer mat for her grandson, or a parent who wants screen-free Islamic learning before Ramadan. We build only for halal and Muslim-led businesses, so that gift angle, the age bands and the seasonal calendar are in the first line, not learned on your budget.",
        "q": "How is this different from a generic toy or e-commerce agency?"
      }
    ],
    "image": "/images/services/ramadan-gift-funnel-hero.jpg",
    "imageAlt": "A folded colourful interactive children's prayer mat with soft buttons beside an Islamic sound book and a gift box tied with gold ribbon, a crescent lamp glowing behind",
    "imageCaption": "The mat, the sound book and the gift box already exist in your range. What is missing is the route that brings a grandmother searching tonight to them.",
    "isNew": true,
    "name": "Ramadan Gift Funnel for Islamic Kids Learning Brands",
    "priceLabel": "$750–$1,500 setup + $399–$699/mo",
    "priceNote": "The one-time funnel setup is $750–$1,500, plus a monthly retainer of $399–$699 for twelve short videos a month, seasonal gift pages, repeat-gift reminders and reporting. Start with a free Ramadan readiness audit and one free demo Reel on your hero product, so you judge the work before any money changes hands.",
    "problem": [
      "Somewhere in London this month, a grandmother is sitting with her husband in the evening, tablet between them, searching for a Ramadan gift for their grandson. She does not type your brand name — she has never heard it. She types interactive prayer mat for kids, or Islamic sound book, or Ramadan gift for a five year old. What she finds is a marketplace listing surrounded by copycats, a product page written like a warehouse label, no guidance on which age it suits, no bundle for the two cousins she also wants to buy for, and no video showing what the mat actually does when a small hand presses it. She means to ask her daughter. The tab stays open for a week. The brand that made exactly the gift she wanted never learns she existed.",
      "That search is happening more often, because this category is growing up. Market reports put the global prayer-mat market at roughly $2.1 billion in 2025, heading toward about $3.3 billion by 2033, with the smart, interactive segment described as high-growth and premium-priced. The proof is on the shelf: a leading UK kids mat sells at £49.99 with family bundles — 10% off two, 15% off three — and one TikTok listing was reported at around 1,767 sales in a month at about $66. New entrants keep arriving, from a $119–$129 smart mat to a $54 model on Amazon. Industry reports say 40% or more of Islamic toy sales concentrate around Ramadan and Eid, and Ramadan 2027 falls in February — so the brands whose gift pages, bundles and videos are live in December and January take the season, and the brands who start in February watch it happen to someone else."
    ],
    "process": [
      {
        "text": "We search the way a parent and a grandmother search — interactive prayer mat for kids, Islamic sound book, Ramadan gift for a five year old — check your pages, bundles and videos, and show you the gap in plain screenshots, plus one free demo Reel on your hero product.",
        "title": "Free Ramadan readiness audit"
      },
      {
        "text": "Age-wise gift-finder pages, Ramadan and Eid gift pages, family bundle pages and search setup, all in your approved wording. We make no religious-outcome or safety claim of our own — only your certified, tested claims, shown as you state them.",
        "title": "We build the gift funnel"
      },
      {
        "text": "Product-demo Shorts and Reels every month — hands-only by default, children only with written parental consent — plus WhatsApp and email reminders for Eid, birthdays and new siblings, and plain monthly numbers on what each page and video produced.",
        "title": "Twelve videos a month and repeat-gift reminders"
      }
    ],
    "proof": "The demand is documented, not imagined. Market reports estimate the global prayer-mat market at about $2.1 billion in 2025 growing toward roughly $3.3 billion by 2033, with smart interactive mats the premium, fast-growing segment. A leading UK children's mat sells at £49.99 with 10% and 15% family-bundle discounts, one TikTok listing was reported at roughly 1,767 sales in a month around $66, and new entrants price from $54 on Amazon to $119–$129 for a smart model — a category going mainstream while most brands stay small and family-run. Industry reports put 40% or more of Islamic toy sales in the Ramadan and Eid season. The gap is distribution: generic toy agencies chase large brands, Muslim-specific agencies focus on mosques, charities and fashion, and no specialist funnel service for Islamic kids learning brands shows up in search — only the brands themselves, dependent on marketplaces where fees and copycat listings eat the margin. The honest limits: we make no religious-outcome claim, no safety claim of our own, and no sales guarantee — we show your own certified claims in your approved wording and build the route to gift buyers, reported plainly.",
    "related": [
      "halal-beauty-sales-funnel",
      "corporate-ramadan-eid-gifting-funnel"
    ],
    "short": "Done-for-you gift funnel for small Islamic kids learning brands — interactive prayer mats, Quran pads and sound books — with age-wise gift-finder pages, family bundles, twelve short videos a month and repeat-gift reminders for Ramadan, both Eids and birthdays.",
    "slug": "ramadan-gift-funnel"
  },
  {
    "audiences": [
      "Independent optometry practices running a children's myopia-control program",
      "Practices offering specialty glasses, contact-lens or ortho-k options for children",
      "Family practices in diaspora neighbourhoods serving Urdu- and Arabic-speaking parents",
      "Small practices in the US, UK and Canada launching or growing a myopia program"
    ],
    "deliverables": [
      "Local search pages matched to real parent searches — myopia control near me, slow my child's nearsightedness — plus Google Business Profile setup",
      "Parent-education landing pages for each option you offer: ages, cost ranges and follow-up schedules, in your practice's own approved wording",
      "The same education in English, Urdu and Arabic, written for parents deciding in their first language",
      "Short explainer videos — why a child's number rises each year and what slowing it means — in your doctor's voice or text-led; children filmed only with written parental consent",
      "A consultation-booking funnel with sibling and recall reminders, so enrolled families stay and brothers and sisters follow",
      "Monthly plain-number reporting: searches, page visits by language, consultation bookings and reminders sent"
    ],
    "extraImages": [
      {
        "after": "deliverables",
        "alt": "Adult hands holding a child's pink eyeglass frame over a consultation desk with a blank notebook and a tablet showing soft coloured shapes",
        "caption": "Parents decide slowly and carefully, in their first language. Our pages and videos give them the explanation at that pace — in your approved wording.",
        "src": "/images/services/bilingual-parent-funnel-consultation.jpg"
      }
    ],
    "faqs": [
      {
        "a": "No — and be careful with anyone who says they can. We never give medical advice, make a diagnosis, or promise a treatment outcome; those belong to your licensed practice alone. What we build is the route to qualified parent consultations: local search pages matched to how parents actually search, option-wise education pages in your approved wording, bilingual explainer videos, and a booking and reminder funnel, reported plainly every month.",
        "q": "Can you guarantee enrollments or clinical results for our myopia program?"
      },
      {
        "a": "The one-time funnel build is $750 to $1,500 — local search and Google Business Profile setup, parent-education landing pages for each option you offer, and your first bilingual explainer videos — plus a monthly retainer of $399 to $699 for video, seasonal parent content, sibling and recall reminders and reporting. It starts with a free parent visibility audit, so you see the gap before paying anything.",
        "q": "How much does the Bilingual Parent Funnel cost?"
      },
      {
        "a": "You do, and we publish only your approved wording. Every statement about an option — ages, cost ranges, follow-up schedules, expected outcomes — comes from your practice and your doctor, checked by you before anything goes live. We translate and present that wording clearly in English, Urdu and Arabic; we never add a medical claim of our own, and children appear in video only with written parental consent.",
        "q": "Who writes the clinical claims on the pages and videos?"
      },
      {
        "a": "Because parents searching for myopia control are not searching for a free eye exam. They type myopia control near me or ask how to slow their child's nearsightedness, and most independent practices answer that search with one bullet line buried on a services page. A dedicated parent funnel gives that search its own pages, its own explanations and its own booking route — so the families already looking for a program find yours, in a language they trust.",
        "q": "We already appear on Google for eye exams. Why do we need a separate funnel?"
      },
      {
        "a": "Optometry marketing specialists exist, and some serve myopia clinics well — usually English-only and built around paid advertising, sometimes with a large monthly ad-spend requirement. Our angle is different: organic local search, parent education in Urdu and Arabic as well as English, and an offshore retainer a small independent practice can carry. For diaspora neighbourhoods where trust and language decide, that combination is the gap we fill.",
        "q": "How is this different from an optometry marketing specialist?"
      }
    ],
    "image": "/images/services/bilingual-parent-funnel-hero.jpg",
    "imageAlt": "A bright independent optometry practice with a display of colourful children's eyeglass frames on a wooden counter and an examination chair behind",
    "imageCaption": "Your program, your equipment and your doctor already exist. What is missing is the route that brings a worried parent searching tonight to your consultation room.",
    "isNew": true,
    "name": "Bilingual Parent Funnel for Myopia-Control Optometry Practices",
    "priceLabel": "$750–$1,500 setup + $399–$699/mo",
    "priceNote": "The one-time funnel build is $750–$1,500, plus a monthly retainer of $399–$699 for bilingual explainer video, parent content, sibling and recall reminders and reporting. Start with a free parent visibility audit — we show you exactly what a parent searching tonight finds, before any money changes hands.",
    "problem": [
      "Somewhere in Houston, Dearborn or London this month, a mother is sitting at the kitchen table after her son's eye test, prescription in hand, wondering why his number climbs every single year. She does not search for your practice by name — she has never heard it. She searches myopia control near me, or how to slow my child's nearsightedness, perhaps first in Urdu or Arabic, because this is a decision about her child's eyes and she wants to understand it in the language she thinks in. What she finds is a chain store selling a free eye exam, a generic page about glasses, and — somewhere far down — your practice, where the myopia program you invested in is one bullet line on a crowded services page. She books the exam she understands. The program that could have served her son for years never learns she existed.",
      "That search is growing, because the field itself just changed. In September 2025 the FDA authorized the first eyeglass lens intended to slow myopia progression in children aged 6 to 12, after a two-year study reported substantially less progression than single-vision lenses — opening the program door to younger children and to children who will not wear contact lenses. Market forecasts put global myopia-control spending at roughly $2.4 billion in 2025, rising toward about $10 billion by 2035, and around a third of the world's children and adolescents are already myopic. Meanwhile the economics at practice level are plain: published US program pricing runs from about $450 a pair for specialty lenses to $1,800–$2,000 a year for contact-lens programs and $2,400–$2,800 for a first year of ortho-k. One enrolled child stays for years. The practices that parents can find, understand and trust in their own language will take those enrollments; the rest will keep selling single pairs of glasses to families who wanted a program."
    ],
    "process": [
      {
        "text": "We search the way a parent searches — myopia control near me, slow my child's nearsightedness, in English and in the languages your neighbourhood speaks — check your pages and Google profile, and show you the gap in plain screenshots.",
        "title": "Free parent visibility audit"
      },
      {
        "text": "Local search pages, option-wise education pages in English, Urdu and Arabic, and a consultation-booking route — every clinical statement in your doctor's approved wording, checked by you before anything goes live.",
        "title": "We build the parent funnel"
      },
      {
        "text": "Short parent explainer videos every month, sibling and recall reminders that keep enrolled families returning, and monthly reporting that shows searches, bookings by language and what each page produced.",
        "title": "Explainer video, reminders and plain numbers"
      }
    ],
    "proof": "The demand is documented, not imagined. In September 2025 the FDA authorized the first eyeglass lens to slow myopia progression in children aged 6 to 12, widening the program beyond the contact-lens option previously available for ages 8 to 12. Market forecasts estimate global myopia-control spending at about $2.4 billion in 2025 growing toward roughly $10 billion by 2035, with around a third of children and adolescents already myopic. Published US pricing shows what one enrollment is worth: about $450 a pair for specialty lenses, $1,800–$2,000 a year for a contact-lens program, $2,400–$2,800 for a first ortho-k year — so one or two enrollments can carry a full year of our retainer. The honest competition note: myopia and optometry marketing specialists exist, generally English-only and paid-ads-led, some requiring $2,000 or more a month in ad spend, with specialty programs around $799 a month. What search does not show is a specialist building Urdu and Arabic parent education with an organic local funnel at an independent practice's price. The honest limits: we give no medical advice, make no diagnosis and promise no clinical outcome — every clinical claim is your approved wording, and we build only the route to qualified consultations.",
    "related": [
      "bilingual-speech-booking-funnel",
      "faith-aware-aba-family-intake-funnel"
    ],
    "short": "Done-for-you parent funnel for independent myopia-control optometry practices — local search pages, option-wise parent education in English, Urdu and Arabic, short explainer videos, and a consultation-booking, sibling and recall reminder funnel.",
    "slug": "bilingual-parent-funnel"
  },
  {
    "audiences": [
      "Local halal farms offering Qurbani goats, lambs and beef shares",
      "Licensed halal slaughterhouses taking Eid reservations from families",
      "Farms near diaspora cities in the US, UK and Canada with limited seasonal slots",
      "Operators who also want year-round aqiqah and sadaqah bookings"
    ],
    "deliverables": [
      "Local search pages matched to real family searches — qurbani near me, udhiyah booking in your city — plus Google Business Profile setup",
      "Package pages for goat, lamb and beef share: price, expected weight, deposit, pickup or delivery, and the charity-third option, in your own wording",
      "Online deposit booking with WhatsApp confirmation, replacing cash and money-order reservations",
      "Early-bird and monthly-plan pages, so families can commit months ahead and spread the cost",
      "Trust videos — farm tour, pasture and animal care, your team at work; graphic slaughter footage never, and people filmed only with written consent",
      "Aqiqah and sadaqah booking pages that keep the funnel earning after Eid, plus monthly plain-number reporting"
    ],
    "extraImages": [
      {
        "after": "deliverables",
        "alt": "A farmer's hands holding a smartphone over a wooden desk with a reservation notebook, sheep grazing in the pasture outside the window",
        "caption": "From cash deposits and a ringing phone to online booking with WhatsApp confirmation — the same farm, with the season's reservations committed months ahead.",
        "src": "/images/services/qurbani-reservation-funnel-booking.jpg"
      }
    ],
    "faqs": [
      {
        "a": "No — and be careful with anyone who says they can. Your animal numbers, prices and pickup arrangements decide how many families book; those are yours alone. What we build is the route to paid reservations: local search pages matched to how families search, package pages with clear deposits, online booking with WhatsApp confirmation, and trust videos, reported plainly every month.",
        "q": "Can you guarantee a number of Qurbani reservations for our farm?"
      },
      {
        "a": "The one-time setup is $999 to $1,999 — local search and Google Business Profile setup, package and deposit booking pages, and your first farm trust videos — plus a seasonal retainer of $399 to $699 a month from January to May, or a per-reservation commission model if you prefer. It starts with a free reservation audit, so you see the gap first.",
        "q": "How much does the Qurbani Reservation Funnel cost?"
      },
      {
        "a": "Never. We do not perform Qurbani, certify anything halal, or give a fatwa on any question — zabiha method, charity-third, aqiqah timing or anything else. Every religious and certification statement on your pages comes from your own documents and your own scholars, checked by you before publication. We bring paid reservations to your licensed farm; the amanat itself stays entirely yours.",
        "q": "Do you perform, certify or give religious rulings on Qurbani?"
      },
      {
        "a": "Because selling out late, by phone, with cash deposits is exactly where the money leaks: no-shows, weeks of phone load in your busiest season, and families who wanted to book early online going to a farm that let them. Early paid deposits, monthly plans and WhatsApp confirmations fill your limited slots sooner, with committed families and far fewer calls.",
        "q": "Our slots sell out by phone every year. Why do we need online booking?"
      },
      {
        "a": "No. Graphic slaughter footage never appears in anything we make. Our trust videos show the farm, the pasture, animal care, your team at work and clean packed parcels ready for pickup — the transparency families actually want before they reserve. Any person filmed appears only with written consent, and your certification is presented only in your own documented wording.",
        "q": "Will you film the slaughter for marketing videos?"
      }
    ],
    "image": "/images/services/qurbani-reservation-funnel-hero.jpg",
    "imageAlt": "Goats and sheep grazing in a green pasture behind a wooden fence at golden hour, with a red barn and rolling hills behind",
    "imageCaption": "Your animals, your land and your name in the community already exist. What is missing is the route that turns a family searching tonight into a paid reservation.",
    "isNew": true,
    "name": "Qurbani Reservation Funnel for Halal Farms and Slaughterhouses",
    "priceLabel": "$999–$1,999 setup + $399–$699/mo seasonal",
    "priceNote": "The one-time setup is $999–$1,999, plus a seasonal retainer of $399–$699 a month from January to May — or a per-reservation commission model if you prefer. Start with a free reservation audit: we show you exactly what a family searching tonight finds, before any money changes hands.",
    "problem": [
      "Somewhere outside Houston, London or Toronto this winter, a father is planning his family's Qurbani months ahead, the way careful families do. He does not drive to your farm gate to ask — he searches qurbani near me or udhiyah booking with his city name, on his phone, at night. What he finds is a charity campaign asking for a donation abroad, a butcher selling meat boxes, and — somewhere far down — your farm, if it appears at all, with a phone number, no prices, no packages and no way to reserve. He books with whoever lets him pay a deposit online and confirm on WhatsApp. Your slots were limited, your animals were well raised, and the reservation went to a farm he could actually book.",
      "That search is growing, because Qurbani itself is moving online. Eid al-Adha 2027 is expected around 16 May 2027, and farms must arrange animals well before the season, so the reservation window is opening now. In the UAE, home-delivered Udhiya demand was forecast to grow by roughly 200% for Eid 2026, and online Qurbani services elsewhere report steady year-on-year growth. Premium models are proving what families will pay for transparency: one Washington farm sells an Eid-to-Eid goat at $3,500 all-inclusive — a $500 deposit plus $300 a month — with weekly photo and video updates. Local prices are strong too: US goat and lamb Qurbani commonly runs $375 to $475, a beef share $375 to $425, and a whole cow $1,795 or more, with slots everywhere marked limited. Yet one well-known Maryland slaughterhouse was still taking only cash deposits and mail-in money orders in 2026. The demand has moved online. The booking process at most local farms has not."
    ],
    "process": [
      {
        "text": "We search the way a family searches — qurbani near me, udhiyah booking in your city — check your pages, profile and booking route, and show you the gap in plain screenshots.",
        "title": "Free reservation audit"
      },
      {
        "text": "Local search pages, package and deposit booking pages with WhatsApp confirmation, and early-bird and monthly-plan pages — every religious and certification statement in your own documented wording.",
        "title": "We build the reservation funnel"
      },
      {
        "text": "Farm and animal-care videos through the season, deposit and pickup reminders that cut no-shows, aqiqah and sadaqah pages after Eid, and monthly reporting of searches, bookings and deposits.",
        "title": "Trust video, reminders and plain numbers"
      }
    ],
    "proof": "The demand is documented, not imagined. Eid al-Adha 2027 is expected around 16 May 2027, and because farms arrange animals in advance, families who book early are booking now. Online Qurbani is growing fast: UAE home-delivered Udhiya demand was forecast up roughly 200% for Eid 2026, and a Washington farm's $3,500 Eid-to-Eid goat — $500 deposit, $300 a month, weekly photo and video updates — shows families will pay a premium for transparency and a monthly plan. Published US prices put goat and lamb Qurbani at $375 to $475, beef shares at $375 to $425 and a whole cow at $1,795 or more, so twenty extra paid reservations at around $400 is roughly $8,000 of season revenue — many times a seasonal retainer. The honest competition note: generic farm and butcher marketing agencies exist, and charity Qurbani campaigns are everywhere, but search shows no specialist building a done-for-you reservation funnel — local search, deposit booking, WhatsApp confirmation and trust video — for local halal farms in the US, UK and Canada. The honest limits: this is seasonal work, your capacity is limited, and we never perform or certify Qurbani or give a fatwa — certification wording comes only from your own documents.",
    "related": [
      "halal-meat-box-subscription-funnel",
      "halal-grocery-whatsapp-pre-order"
    ],
    "short": "Done-for-you Qurbani reservation system for local halal farms and slaughterhouses — local search pages, package and deposit booking pages, WhatsApp confirmation, early-bird and monthly-plan pages, and farm trust videos, with aqiqah and sadaqah bookings year-round.",
    "slug": "qurbani-reservation-funnel"
  },
  {
    "audiences": [
      "Independent swim schools with empty off-peak hours — Sunday evenings, weekday mornings",
      "Private pool operators near diaspora cities in the US, UK, Canada and Australia",
      "Schools that can staff female instructors and lifeguards and arrange a privacy setup",
      "Operators who want term enrollment and a waitlist, not one-off drop-in sessions"
    ],
    "deliverables": [
      "Local search pages matched to real searches — women only swim lessons near me, Muslim women swimming in your city — plus Google Business Profile setup",
      "A privacy-first landing page: female instructors and lifeguards, curtains or covered windows, no cameras and no filming, hijab and burkini welcome, changing privacy — stated plainly",
      "Waitlist and term enrollment funnel, so interest becomes paid term places and the next cohort is already queued",
      "Facility-only short videos — empty pool tour, privacy setup, changing area, female instructor introduction with her written consent; learners never filmed",
      "Term launch calendar timed to January fitness demand and spring and summer enrollment, with re-enrollment reminders each term",
      "Monthly plain-number reporting: searches, waitlist joins, enrollments and re-enrollments"
    ],
    "extraImages": [
      {
        "after": "deliverables",
        "alt": "A swim school reception desk with a blank open enrollment notebook and a smartphone, looking through glass onto an empty indoor pool",
        "caption": "From an empty Sunday-evening block to a waitlist and paid term enrollment — the same pool, with its quietest hours finally earning.",
        "src": "/images/services/women-only-swim-block-funnel-booking.jpg"
      }
    ],
    "faqs": [
      {
        "a": "No — and be careful with anyone who says they can. Your location, term price, session time and female staffing decide how many women enrol; those are yours alone. What we build is the route to a full block: local search pages matched to how women search, a privacy-first landing page, waitlist and term enrollment, and facility-only videos, reported plainly every month.",
        "q": "Can you guarantee a full women-only cohort for our pool?"
      },
      {
        "a": "The one-time launch setup is $999 to $1,999 — local search and Google Business Profile setup, the privacy-first landing and enrollment pages, and your first facility videos — plus a retainer of $399 to $699 a month, term-wise. It starts with a free off-peak block audit, so you see exactly what your empty hours could earn first.",
        "q": "How much does the Women-Only Swim Block Funnel cost?"
      },
      {
        "a": "Never. We do not teach swimming, and we never supply instructors or lifeguards. Your own certified female staff run every session, and your school arranges the privacy setup — curtains or covered windows, changing privacy, no cameras. We bring enrolled women to your pool; the teaching, safety and staffing stay entirely with your qualified team, as they should.",
        "q": "Do you teach swimming or provide instructors and lifeguards?"
      },
      {
        "a": "No. Learners are never photographed or filmed for anything we make — that rule is the foundation of the whole offer. Our videos show the empty pool, the privacy setup, the changing area and, only with her own written consent, your female instructor introducing herself. For a woman deciding whether she can trust your pool, that restraint is the trust signal.",
        "q": "Will learners be photographed or filmed for marketing?"
      },
      {
        "a": "In the hours that are not busy: Sunday evenings, weekday mornings, the off-peak blocks that sit empty while your children's classes fill. A women-only cohort uses water you already heat and staff you already schedule around, at times that do not touch your core program. The free audit maps your timetable first, so the block we launch never cannibalises a single children's class.",
        "q": "Our pool is busy with children's classes. Where does this fit?"
      }
    ],
    "image": "/images/services/women-only-swim-block-funnel-hero.jpg",
    "imageAlt": "An empty private indoor pool with lane ropes and sheer privacy curtains over tall windows, folded towels on a wooden bench in morning light",
    "imageCaption": "Your pool, your water and your empty off-peak hours already exist. What is missing is the route that turns a woman searching tonight into an enrolled term place.",
    "isNew": true,
    "name": "Women-Only Swim Block Funnel for Independent Swim Schools",
    "priceLabel": "$999–$1,999 setup + $399–$699/mo term-wise",
    "priceNote": "The one-time launch setup is $999–$1,999, plus a retainer of $399–$699 a month, term-wise. Start with a free off-peak block audit: we map your empty hours and show you exactly what a searching woman finds today, before any money changes hands.",
    "problem": [
      "On a Sunday evening in Minneapolis, London or Toronto, your pool sits warm, lit and empty — the children's classes are done, the lanes are still, and the water you are paying to heat earns nothing. Across town, a woman who has wanted to learn to swim for years is searching women only swim lessons near me on her phone. She is not looking for a mixed public session with glass walls and phone cameras; she is looking for female instructors, covered windows, private changing and a clear promise that nobody will film her. What she finds is a council leisure page, a children's swim school that never mentions adult women, and nothing she can actually enrol in. She closes the tab. Your empty block stays empty, and her term fee goes nowhere.",
      "That search is growing, because the demand is documented. London Sport and Swim England have launched a women-only swimming toolkit for leisure providers, after research found 97% of British Muslim women want to be more active while 37% take part in no sport at all — with the lack of a women-only environment a leading reason. Live cohorts are filling: in Minnesota, private lessons for Muslim women at a swim school have signed up 175 women since summer 2025, at about $33 a lesson across an 11-week term, in a Sunday off-peak block; in Canberra, more than 50 women registered interest as soon as a program was promoted online. Adult learn-to-swim is a vast untapped market — the CDC reports 55% of US adults have never had a swimming lesson — and ladies-only lessons already sell at £55 to £60 a month in the UK. The women are searching. The private schools who could serve them are invisible."
    ],
    "process": [
      {
        "text": "We map your timetable's empty hours, search the way a woman searches — women only swim lessons near me — and show you the gap in plain screenshots, including the staffing and privacy requirements stated up front.",
        "title": "Free off-peak block audit"
      },
      {
        "text": "Local search pages, the privacy-first landing page, waitlist and term enrollment, and facility-only videos — every privacy promise checked against what your pool actually provides before publication.",
        "title": "We build the launch funnel"
      },
      {
        "text": "Term launch timed to enrollment season, waitlist filling the next cohort, re-enrollment reminders each term, and monthly reporting of searches, joins and enrollments.",
        "title": "Cohort launch, re-enrollment and plain numbers"
      }
    ],
    "proof": "The demand is documented, not imagined. London Sport and Swim England built a women-only swimming toolkit for providers because 97% of British Muslim women want to be more active while 37% do no sport, largely for lack of a women-only environment. In Minnesota, 175 Muslim women have signed up for private lessons since summer 2025 at about $33 a lesson over an 11-week term — a cohort of 24 to 30 women is roughly $8,700 to $10,900 a term, earned in hours that would otherwise sit empty. In Canberra, 50-plus women registered interest the moment a program was promoted online, and UK ladies-only lessons sell at £55 to £60 a month. The honest competition note: generic swim-school marketing agencies exist, but they sell children's classes only — adult women-only cohorts are not in their playbook, and today's women-only sessions are mostly grant-funded community programs with weak marketing. Search shows no specialist filling private swim schools' off-peak blocks with a Muslim women cohort. The honest limits: your school must arrange female instructors, lifeguards and the privacy setup, and we never guarantee enrollment.",
    "related": [
      "modest-member-funnel",
      "sisterhood-travel-booking-funnel"
    ],
    "short": "Done-for-you women-only off-peak block launch for independent swim schools and private pool operators — local search pages, a privacy-first landing page, waitlist and term enrollment funnel, and facility-only videos that fill empty hours with a Muslim women cohort.",
    "slug": "women-only-swim-block-funnel"
  },
  {
    "audiences": [
      "Small and independent halal certifying bodies in the US, UK and Canada",
      "Solo halal compliance consultants and boutique certification practices",
      "Certifiers with food manufacturing, meat processing, restaurant, cosmetics or supplement scopes",
      "Bodies whose recognition matters to exporters targeting Indonesia, Malaysia and GCC markets"
    ],
    "deliverables": [
      "Scope landing pages — food manufacturing, restaurants, meat processing, cosmetics and supplements, export — each matched to how manufacturers actually search",
      "A certification cost and timeline estimator lead magnet: SKUs, facility and target market in, an honest estimate range and process steps out, with the scoping call booked",
      "Export-deadline content in plain language — Indonesia, Malaysia and GCC requirements explained without jargon, verified against official sources before publication",
      "Outreach to food, cosmetic, snack, sauce and supplement brands and export-ready manufacturers near a certification decision, approved by you before sending",
      "Process explainer videos — the steps of certification, what an audit looks like, how renewal works — with no fatwa and no certificate promises",
      "Monthly plain-number reporting: searches, estimator completions, scoping calls and qualified applications"
    ],
    "extraImages": [
      {
        "after": "deliverables",
        "alt": "A consultant desk with a blank open notebook, a laptop showing a blurred generic dashboard, unlabelled ingredient sample jars and a calculator",
        "caption": "From a manufacturer guessing at cost and timeline to an estimator, a scoping call and a qualified application on your desk.",
        "src": "/images/services/halal-certification-applicant-pipeline-funnel-estimator.jpg"
      }
    ],
    "faqs": [
      {
        "a": "No — and be careful with anyone who says they can. Certification is your audit and your decision, always; we never promise a certificate to anyone. What we build is the route to qualified applications: scope pages matched to how manufacturers search, a cost and timeline estimator, export-deadline content, and outreach, reported plainly every month.",
        "q": "Can you guarantee certificates or a set number of applicants?"
      },
      {
        "a": "The one-time funnel build is $1,000 to $2,000 — scope landing pages, the cost and timeline estimator lead magnet, and your first deadline-content pages — plus a retainer of $499 to $799 a month. It starts with a free applicant visibility audit, so you see exactly what searching manufacturers find today first.",
        "q": "How much does the Applicant Pipeline Funnel cost?"
      },
      {
        "a": "Never. We do not certify anything, audit facilities, or give fatwas and religious rulings of any kind. The audit, the standard applied and the certification decision stay entirely with your qualified auditors and scholars, as they should. We bring qualified applications and scoping calls to your desk; the judgement is always yours alone.",
        "q": "Do you certify products or give religious rulings?"
      },
      {
        "a": "Food, snack, sauce, supplement and cosmetic brands and export-ready manufacturers in the US, UK and Canada who are near a certification decision — new brands, growing product lines, and exporters preparing for Indonesia, Malaysia and GCC requirements. Every list is built for your scopes and recognition, and you approve the outreach before it sends.",
        "q": "Which manufacturers will you reach out to?"
      },
      {
        "a": "Yes — that is exactly who it is built for. Large certifiers and global inspection firms have their own teams; small bodies and solo consultants run on referrals and an old website. One manufacturer applicant, renewed annually, is worth more than a year of this retainer, which is why the funnel is priced for a small body.",
        "q": "We are a small certifying body. Is this built for us?"
      }
    ],
    "image": "/images/services/halal-certification-applicant-pipeline-funnel-hero.jpg",
    "imageAlt": "A clean food manufacturing facility with a stainless steel production line, sealed packaged products on a conveyor and quality-check equipment",
    "imageCaption": "Your auditors, your standards and your recognition already exist. What is missing is the route that turns a manufacturer searching tonight into a qualified application.",
    "isNew": true,
    "name": "Halal Certification Applicant Pipeline Funnel for Certifying Bodies & Consultants",
    "priceLabel": "$1,000–$2,000 build + $499–$799/mo",
    "priceNote": "The one-time funnel build is $1,000–$2,000, plus a retainer of $499–$799 a month. Start with a free applicant visibility audit: we search the way manufacturers search and show you exactly what they find today, before any money changes hands.",
    "problem": [
      "Somewhere in Chicago, Toronto or Birmingham tonight, the founder of a growing snack brand is searching halal certification cost on her phone. She has twelve SKUs, a co-packer, and a distributor asking whether her products can enter Indonesia and Malaysia. She is not looking for a lecture; she wants to know what certification costs, how long it takes, which scope covers her facility, and who she can trust with her product line. What she finds is a large certifier's generic form, a consultant's five-year-old website with no pricing guidance at all, and a forum thread full of guesses. She closes the tab and puts the decision off another quarter. Your auditors had the capacity. Her application — worth thousands of dollars a year, renewed annually — simply never reached you.",
      "That search is growing, because the deadlines behind it are real. Indonesia has extended mandatory halal certification for imported food and beverages to 18 October 2028 — the obligation stands, and exporters now have a preparation window of roughly twenty-two months in which the certifiers who build a pipeline will capture the wave. Malaysia updated its list of recognised foreign halal bodies in January 2026, keeping export recognition a live commercial question. Market estimates put corporate halal certification services at about $555 million in 2025, growing toward roughly $970 million by 2032. And the value of a single applicant is unusually high: US food-manufacturing certification commonly runs $3,000 to $10,000 or more a year, and export-grade recognition can reach $15,000 to $35,000 or more. One manufacturer applicant can repay a full year of marketing. The manufacturers are searching. The small certifiers who could serve them are invisible."
    ],
    "process": [
      {
        "text": "We search halal certification cost and your scope terms the way a manufacturer searches, and show you the gap in plain screenshots — including which scopes and export markets your funnel should lead with.",
        "title": "Free applicant visibility audit"
      },
      {
        "text": "Scope landing pages, the cost and timeline estimator, and export-deadline content — every claim checked against your own standards and official sources, with the certification decision stated as yours alone.",
        "title": "We build the applicant funnel"
      },
      {
        "text": "Approved outreach to brands near a certification decision, estimator completions routed to scoping calls, renewal reminders each year, and monthly reporting of searches, calls and qualified applications.",
        "title": "Outreach, scoping calls and plain numbers"
      }
    ],
    "proof": "The demand is documented, not imagined. Indonesia's mandatory halal certification for imported food and beverages now runs to 18 October 2028, giving exporters a defined preparation window; Malaysia refreshed its recognised foreign halal bodies list in January 2026. Corporate halal certification services are estimated at about $555 million in 2025, growing at roughly 8.3% a year toward about $970 million by 2032, inside a broader halal food market measured in the trillions. A single US food-manufacturing applicant is commonly worth $3,000 to $10,000 or more a year, export-grade recognition $15,000 to $35,000 or more, and renewal repeats annually — so one applicant can cover a year of this retainer. The honest competition note: large certifiers and global firms have their own teams, and search shows only one specialist selling lead generation to certifiers, UK-focused from about £499 a month; small US and Canadian bodies have no done-for-you applicant funnel at an offshore price. The honest limits: the prospect pool of small certifiers is genuinely small, deadlines must be re-verified against official sources before any pitch, and we never guarantee applicants or certificates.",
    "related": [
      "halal-local-seo",
      "halal-supplements-funnel"
    ],
    "short": "Done-for-you applicant funnel for small halal certifying bodies and compliance consultants — scope landing pages, a certification cost and timeline estimator, export-deadline content, and outreach that brings qualified manufacturer applications to your desk.",
    "slug": "halal-certification-applicant-pipeline-funnel"
  },
  {
    "audiences": [
      "Independent single-campus CNA and nursing assistant schools in US diaspora cities",
      "Phlebotomy, patient care technician and medical assistant programs with cohort start dates",
      "Schools in Houston, Dallas, Chicago, New York and New Jersey, Dearborn and Atlanta",
      "Owners and instructors who fill seats by word of mouth and Facebook today"
    ],
    "deliverables": [
      "Program and start-date landing pages — CNA, phlebotomy, patient care tech, medical assistant — each with tuition, schedule, clinical site and total cost in plain words",
      "Urdu, Arabic and English inquiry pages answering the real questions: hijab-friendly clinicals, prayer breaks, women instructors, payment plans and approved funding routes",
      "A WhatsApp callback funnel so a learner can ask in her own language and book a tour or admissions call without phoning a stranger",
      "Google Business Profile and local SEO for CNA classes near me and program-plus-city searches, so your next start date is findable",
      "Instructor and facility short videos — classroom tour, skills-lab demo, instructor introductions — with patients never filmed",
      "Monthly plain-number reporting: searches, inquiries, callbacks, tours and enrollments by cohort"
    ],
    "extraImages": [
      {
        "after": "deliverables",
        "alt": "A school admissions desk with a laptop showing a blurred calendar, a blank notebook, a calculator, a stethoscope and a blood pressure cuff",
        "caption": "From a learner guessing at cost and dates to a clear program page, a callback in her own language and a booked tour.",
        "src": "/images/services/bilingual-cohort-enrollment-funnel-admissions-desk.jpg"
      }
    ],
    "faqs": [
      {
        "q": "Can you guarantee enrollments, jobs or financial aid for our students?",
        "a": "No — and be careful with anyone who says they can. Admission, job placement and aid depend on your programs, your approvals and each student. What we build is the route to qualified inquiries: program and start-date pages, bilingual inquiry pages, a WhatsApp callback funnel and local search, reported plainly every month."
      },
      {
        "q": "How much does the Bilingual Cohort Enrollment Funnel cost?",
        "a": "The one-time funnel build is $1,000 to $2,000 — program and start-date landing pages, Urdu, Arabic and English inquiry pages, and your first instructor and facility videos — plus a retainer of $499 to $799 a month. It starts with a free cohort visibility audit, so you see exactly what searching learners find today first."
      },
      {
        "q": "Will you mention Workforce Pell or WIOA in our marketing?",
        "a": "Only for programs your school is actually approved for, and only after your own compliance review of every word. Funding rules are specific — eligible programs, completion and placement conditions, state approval — and a careless claim can put your school at risk. We write the plain-language explanation; you verify and approve it before anything publishes."
      },
      {
        "q": "Do you film patients or clinical sites?",
        "a": "Never. Patients are never filmed for anything we make. Our videos show your empty skills lab, your classrooms, your equipment and, only with written consent, your instructors introducing themselves. For a learner deciding whether she can trust your school, that restraint is the trust signal."
      },
      {
        "q": "We are a small single-campus school. Is this built for us?",
        "a": "Yes — that is exactly who it is built for. Large enrollment agencies chase high-tuition programs and charge cost-per-enrollment figures a CNA class cannot carry. One or two extra enrollments a cohort can repay this retainer, which is why the funnel is priced for a small independent school."
      }
    ],
    "image": "/images/services/bilingual-cohort-enrollment-funnel-hero.jpg",
    "imageAlt": "A bright healthcare career school skills lab with training beds, medical mannequins and phlebotomy practice stations, empty in morning light",
    "imageCaption": "Your instructors, your skills lab and your next start date already exist. What is missing is the route that turns a learner searching tonight into an enrolled seat.",
    "isNew": true,
    "name": "Bilingual Cohort Enrollment Funnel for Healthcare Career Schools",
    "priceLabel": "$1,000–$2,000 build + $499–$799/mo",
    "priceNote": "The one-time funnel build is $1,000–$2,000, plus a retainer of $499–$799 a month. Start with a free cohort visibility audit: we search the way learners search and show you exactly what they find today, before any money changes hands.",
    "problem": [
      "Somewhere in Houston, Chicago or Dearborn tonight, a woman who has cared for her own family for years is searching CNA classes near me on her phone. She is not looking for a brochure; she wants to know what the program costs in total, when the next class starts, whether the clinical site will respect her hijab and her prayer breaks, whether there are women instructors, and whether she can pay in instalments. What she finds is a large college's generic page, a directory listing with no dates, and your school's ageing website with no tuition, no start date and no answer to a single one of her questions. She closes the tab. Your next cohort starts with empty seats — seats whose instructor and clinical slot you are paying for anyway.",
      "That search is growing, because the jobs behind it are real. The US Bureau of Labor Statistics projects medical assistants growing about 12.9% with roughly 109,700 openings a year, phlebotomists growing about 6.8% with roughly 18,000 openings a year, and nursing assistants seeing roughly 196,200 openings a year on replacement demand alone — healthcare support overall growing about 13.3%, far faster than jobs in general. And a new catalyst has arrived: Workforce Pell Grants took effect on 1 July 2026, making some short programs of 8 to 14 weeks eligible for federal Pell support for the first time, for approved programs at accredited institutions, with states now approving programs. Learners are hearing the funding news and searching. The small schools who could train them are invisible."
    ],
    "process": [
      {
        "text": "We search CNA classes near me and your program terms the way a learner searches, and show you the gap in plain screenshots — including which programs and start dates your funnel should lead with.",
        "title": "Free cohort visibility audit"
      },
      {
        "text": "Program and start-date pages, bilingual inquiry pages and the WhatsApp callback funnel — every cost, schedule and funding claim checked and approved by your school before publication.",
        "title": "We build the enrollment funnel"
      },
      {
        "text": "Cohort launch timed to your start dates, waitlist filling the next class, tour reminders, and monthly reporting of searches, inquiries, callbacks and enrollments.",
        "title": "Cohort launch, waitlist and plain numbers"
      }
    ],
    "proof": "The demand is documented, not imagined. BLS projections put medical assistants at about 12.9% growth and roughly 109,700 openings a year, phlebotomists at about 6.8% and roughly 18,000 openings, and nursing assistants at roughly 196,200 openings a year — healthcare support growing about 13.3% against about 3.5% for all jobs. Workforce Pell Grants, effective 1 July 2026, open federal support to some 8-to-14-week programs at accredited institutions with governor-approved programs meeting completion and placement conditions, and states are approving programs now. Tuition examples show the arithmetic: CNA around $1,150 to $1,250, phlebotomy around $1,399, patient care tech around $3,599 and medical assistant from about $3,000 to $5,999 — so one or two extra enrollments can repay a month of this retainer. The honest competition note: trade-school enrollment agencies exist, but they chase $10,000 to $23,000 tuition programs with cost-per-enrollment around $700 to $756, which a CNA class cannot carry, and no specialist builds an Urdu and Arabic, hijab-and-prayer-aware enrollment funnel. The honest limits: we never guarantee admission, jobs or aid, and funding copy publishes only for your approved programs after your compliance review.",
    "related": [
      "tutoring-enrollment-funnel",
      "bilingual-speech-booking-funnel"
    ],
    "short": "Done-for-you cohort enrollment funnel for independent CNA, phlebotomy, patient care tech and medical assistant schools — program and start-date pages, Urdu, Arabic and English inquiry pages, a WhatsApp callback funnel and local search that fill every cohort.",
    "slug": "bilingual-cohort-enrollment-funnel"
  },
  {
    "audiences": [
      "Independent Class A and Class B CDL schools in California's Central Valley, Texas, Illinois, New York and New Jersey, Washington and Indiana",
      "Schools already teaching in Urdu, Punjabi or Hindi whose websites say none of it",
      "Owners and instructors who fill cohorts by phone calls and word of mouth today",
      "Registry-active, compliant schools that want eligible, English-ready students only"
    ],
    "deliverables": [
      "Class and start-date landing pages — Class A, Class B, refresher — each with tuition, schedule, total cost and your FMCSA Training Provider Registry listing stated plainly",
      "Urdu, Punjabi, Hindi and English inquiry pages answering the real questions: total cost, payment plans, class timings, languages taught and what eligibility means",
      "Eligibility-first screening questions in the student's own language, so ineligible inquiries stop before tuition — your school verifies every status itself",
      "English-proficiency preparation content: road-sign recognition, inspector question practice and pre-trip vocabulary, explained in Urdu or Punjabi, practised in English",
      "Google Business Profile and local SEO for CDL school near me and city searches, so your next start date is findable",
      "Instructor and yard short videos — yard tour, backing practice, instructor introductions — filmed only with written consent",
      "Monthly plain-number reporting: searches, inquiries, screenings passed, callbacks and enrolments by cohort"
    ],
    "extraImages": [
      {
        "after": "deliverables",
        "alt": "An empty truck driving school classroom with desks, a blank whiteboard, a model semi truck on the instructor desk and real trucks visible through the windows",
        "caption": "From phone calls and guesswork to a clear start-date page, screening questions asked first and a booked callback in the student's own language.",
        "src": "/images/services/compliant-bilingual-cohort-funnel-classroom.jpg"
      }
    ],
    "faqs": [
      {
        "q": "Can you guarantee a licence, a job or eligibility for our students?",
        "a": "No — and be careful with anyone who says they can. Licensing is the state's decision, hiring is the carrier's, and eligibility depends on each student's own status, which your school verifies. What we build is the route to qualified inquiries: start-date pages, bilingual inquiry pages, eligibility-first screening questions and English-proficiency preparation content, reported plainly every month."
      },
      {
        "q": "How much does the Compliant Bilingual Cohort Funnel cost?",
        "a": "The one-time funnel build is $1,000 to $2,000 — class and start-date landing pages, Urdu, Punjabi, Hindi and English inquiry pages, and your first instructor and yard videos — plus a retainer of $499 to $799 a month. It starts with a free cohort visibility and compliance-readiness audit, so you see exactly what searching students find today first."
      },
      {
        "q": "Will you help students get around the English-proficiency or non-domiciled CDL rules?",
        "a": "Never. We teach no way around any rule. The funnel does the opposite: it asks the eligibility questions first, before tuition changes hands, and it prepares eligible students properly for English proficiency — road-sign recognition, inspector questions and pre-trip vocabulary, explained in Urdu or Punjabi and practised in English. Every regulatory claim on your pages is checked and approved by your school before publication."
      },
      {
        "q": "Who verifies a student's domicile and work authorisation?",
        "a": "Your school does, always. The funnel only asks the right questions early, in the student's own language, so ineligible inquiries are stopped before they cost your instructors time or a student his savings. We never collect or judge anyone's documents, and nothing on the pages promises an outcome your school cannot control."
      },
      {
        "q": "We are a small independent school. Is this built for us?",
        "a": "Yes — that is exactly who it is built for. Generic agencies chase large carrier academies with English-only, paid-ads-heavy marketing. With median full-programme tuition around $4,895, one extra eligible enrolment can repay this retainer several times over, which is why the funnel is priced for a small independent school."
      }
    ],
    "image": "/images/services/compliant-bilingual-cohort-funnel-hero.jpg",
    "imageAlt": "A CDL training yard in morning light with two white semi trucks and orange cones marking a backing practice course",
    "imageCaption": "Your trucks, your yard and your instructors already exist. What is missing is the compliant route that turns a searching student into an eligible, English-ready enrolment.",
    "isNew": true,
    "name": "Compliant Bilingual Cohort Funnel for CDL Truck Driving Schools",
    "priceLabel": "$1,000–$2,000 build + $499–$799/mo",
    "priceNote": "The one-time funnel build is $1,000–$2,000, plus a retainer of $499–$799 a month. Start with a free cohort visibility and compliance-readiness audit: we search the way students search and show you exactly what they find today, before any money changes hands.",
    "problem": [
      "Somewhere in Fresno, Houston or Chicago tonight, a man who has driven for years back home is searching CDL school near me on his phone. He wants to know what the course costs in total, when the next class starts, whether anyone teaches in Punjabi or Urdu, and whether he is even eligible under the new rules. What he finds is a large carrier academy's page, a directory listing with no dates, and your school's ageing website with no tuition, no start date, no languages and no eligibility answers. He calls a number that does not answer, or worse, he pays a school that never asks the questions that matter. Your next cohort starts with empty seats — seats whose trucks, fuel and instructor you are paying for anyway — while your phone fills with inquiries from students you cannot lawfully enrol.",
      "The ground under this search has shifted, and compliant schools now win or lose on it. Since 25 June 2025, English proficiency at the roadside is an out-of-service violation under 49 CFR 391.11(b)(2), and tens of thousands of drivers have reportedly been placed out of service since enforcement tightened. A non-domiciled CDL final rule took effect on 16 March 2026, narrowing eligibility largely to H-2A, H-2B and E-2 categories, and a federal crackdown in early 2026 shut hundreds of CDL schools. At the same time the driver shortage has climbed back into the industry's top issues, with hundreds of thousands of openings projected each year. The result: eligible, English-ready students are more valuable than ever, enrolling the wrong student is more dangerous than ever, and the small school that screens first and teaches in the student's language is the school families trust."
    ],
    "process": [
      {
        "text": "We search CDL school near me and your class terms the way a student searches, and show you the gap in plain screenshots — including which classes and start dates your funnel should lead with.",
        "title": "Free cohort visibility and compliance-readiness audit"
      },
      {
        "text": "Start-date pages, bilingual inquiry pages, eligibility-first screening and English-preparation content — every cost and regulatory claim checked and approved by your school before publication.",
        "title": "We build the compliant cohort funnel"
      },
      {
        "text": "Cohort launch timed to your start dates, waitlist filling the next class, callback reminders, and monthly reporting of searches, inquiries, screenings and enrolments.",
        "title": "Cohort launch, waitlist and plain numbers"
      }
    ],
    "proof": "The demand is documented, not imagined. The American Transportation Research Institute's 2026 survey puts the driver shortage back among the industry's top issues — fifth overall and third among motor carriers — after English-proficiency enforcement and non-domiciled CDL limits; the US Bureau of Labor Statistics projects roughly 214,500 openings a year, and the American Trucking Associations has estimated a shortage growing from about 82,000 toward 175,000. English proficiency became a roadside out-of-service violation on 25 June 2025, the non-domiciled CDL final rule took effect on 16 March 2026, and hundreds of schools were shut in the 2026 federal crackdown — so compliant schools need qualified, eligible, English-ready students, and the wrong enrolment is now expensive and risky. Median published tuition for a full CDL programme is around $4,895, with most programmes between roughly $3,561 and $5,995, so one extra eligible enrolment can repay this retainer several times over. Diaspora demand is real: an estimated 150,000 Punjabi Sikhs work in US trucking, and Urdu, Punjabi and Hindi instruction already exists in Fresno, Houston and beyond. The honest competition note: generic CDL marketing agencies exist, but they are English-only and paid-ads heavy, and no specialist we can find builds an Urdu, Punjabi and Hindi funnel with eligibility-first screening and English-proficiency preparation. The honest limits: we never guarantee a licence, a job or eligibility, we teach no way around any rule, and your school verifies every student's status and every regulatory claim.",
    "related": [
      "she-drives-booking-funnel",
      "bilingual-cohort-enrollment-funnel"
    ],
    "short": "Done-for-you compliant cohort funnel for independent CDL truck driving schools — start-date pages, Urdu, Punjabi, Hindi and English inquiry pages, eligibility-first screening and English-proficiency preparation that fill every cohort with eligible students.",
    "slug": "compliant-bilingual-cohort-funnel"
  },
  {
    "audiences": [
      "Small non-emergency medical transport operators with one to ten vans in Houston, Dearborn and Detroit, Chicago, New Jersey and New York, Dallas and similar diaspora cities",
      "Immigrant-owned operators whose drivers already speak Urdu, Punjabi or Arabic, but whose websites say none of it",
      "Operators living on broker trips who want private-pay families and facility relationships of their own",
      "Owners who take bookings by phone today and want standing-order inquiries they can plan routes around"
    ],
    "deliverables": [
      "Local service pages for the searches families actually type — wheelchair transportation near me, dialysis transport in your city, medical rides for seniors — each stating your service area, vehicle types and hours plainly",
      "Urdu, Punjabi, Arabic and English landing pages answering the real questions: what a private-pay ride costs, whether a family member can ride along, whether the driver speaks your parents' language, and how a standing order works",
      "A standing-order inquiry funnel for recurring trips such as dialysis three times a week — name, phone and trip type only, never health details — so you can call back and book it yourself",
      "A facility referral packet: a one-pager and a reliability proof page for dialysis centers, discharge planners and assisted-living homes, with your own licensing and insurance credentials stated exactly as you provide them",
      "Google Business Profile and local SEO so your company is the answer when an adult child searches for a ride for a parent tonight",
      "Dignified short videos — a van and wheelchair-lift tour, a driver introduction in your languages — filmed with no patient ever on camera",
      "Monthly plain-number reporting: searches, calls, inquiries, standing orders started and facility packets delivered"
    ],
    "extraImages": [
      {
        "after": "deliverables",
        "alt": "The empty interior of a medical transport van with wheelchair securement tracks, folded seats and grab rails in soft daylight",
        "caption": "Your vans, your drivers and your languages already exist. We build everything around them: the local pages, the bilingual landing pages and the standing-order inquiry form.",
        "src": "/images/services/bilingual-private-pay-ride-funnel-van-interior.jpg"
      }
    ],
    "faqs": [
      {
        "a": "No — and be careful with anyone who says they can. We are not a transport operator, a medical provider or an insurer, and we never promise that a ride, a Medicaid or Medicare benefit, or a facility referral will happen. What we build is the route to private-pay inquiries: local pages families can find, bilingual landing pages they can trust, a standing-order inquiry form, and a referral packet facilities can keep — reported plainly every month.",
        "q": "Can you guarantee rides, coverage or referrals for our company?"
      },
      {
        "a": "The one-time funnel build is $750 to $1,250 — local service pages, Urdu, Punjabi, Arabic and English landing pages, the standing-order inquiry form and your first van and driver videos — plus a retainer of $399 to $599 a month. It starts with a free private-pay visibility audit, so you see exactly what searching families find today before any money changes hands.",
        "q": "How much does the Bilingual Private-Pay Ride Funnel cost?"
      },
      {
        "a": "No. The form asks only for a name, a phone number and the type of trip — for example a recurring dialysis ride or a one-time appointment ride. It never asks for diagnoses, treatment details or other health information. Booking, eligibility and every trip decision stay with your company, and no sensitive health data passes through our pages.",
        "q": "Will the inquiry form collect a patient's health details?"
      },
      {
        "a": "Never. There is no reward, kickback or per-referral payment system of any kind. The funnel is built for two clean routes only: private-pay families who find you themselves, and facility relationships earned on reliability — a clear one-pager, honest credentials and a record of showing up on time. Your licensing and insurance credentials are stated as your own, exactly as you provide them.",
        "q": "Do you offer rewards for Medicaid or Medicare referrals?"
      },
      {
        "a": "Yes — that is exactly who it is built for. Generic agencies chase large fleets with English-only marketing. A single standing private-pay rider, travelling to dialysis three times a week, can be worth hundreds of dollars a month for years, which is why this funnel is priced for a small operator with one to ten vans.",
        "q": "We are a small operator with a few vans. Is this built for us?"
      }
    ],
    "image": "/images/services/bilingual-private-pay-ride-funnel-hero.jpg",
    "imageAlt": "A white wheelchair transport van with its lift platform lowered outside a suburban medical building in morning light",
    "imageCaption": "Broker trips pay a fraction of a private-pay ride. Our funnel makes your company the one families find, understand and call first.",
    "isNew": true,
    "name": "Bilingual Private-Pay Ride Funnel for NEMT Operators",
    "priceLabel": "$750–$1,250 build + $399–$599/mo",
    "priceNote": "The one-time funnel build is $750–$1,250, plus a retainer of $399–$599 a month. Start with a free private-pay visibility audit: we search the way families search and show you exactly what they find today, before any money changes hands.",
    "problem": [
      "Somewhere in Houston, Dearborn or Chicago tonight, an adult daughter is searching wheelchair transportation near me on her phone. Her mother starts dialysis next week — three trips a week, every week — and she wants a driver who speaks Urdu, a van with a proper lift, a price she can understand and someone who will treat her mother with dignity. What she finds is a broker's directory, a large fleet's generic page, and your company's thin website with no prices, no languages, no service area and no way to ask about a standing order. She books whoever answers first. Your van sits between broker trips that pay a few dollars, while the most valuable rider in your city — a standing private-pay dialysis passenger — goes to a competitor she could actually find.",
      "The economics underneath that search have already shifted. Broker trips commonly pay only a small fraction of what a private-pay family pays for the same ride, and operator guides through late 2026 keep saying the same thing: facilities and private-pay families are where steady trips come from. Dialysis is the largest segment of non-emergency medical transport, and a dialysis passenger is not one trip — it is roughly twelve trips a month, month after month, often for years. At the same time, families are already choosing by language: provider directories now list which companies have Arabic or Hindi-speaking drivers, because that is what adult children ask for. The operator who says it clearly, in the family's own language, with a simple way to start a standing order, is the operator who gets the call."
    ],
    "process": [
      {
        "text": "We search wheelchair transportation near me and dialysis transport in your city the way a family searches, and show you the gap in plain screenshots — including which languages and trip types your funnel should lead with.",
        "title": "Free private-pay visibility audit"
      },
      {
        "text": "Local service pages, bilingual landing pages, the standing-order inquiry form and the facility referral packet — every price, credential and service claim checked and approved by your company before publication.",
        "title": "We build the private-pay ride funnel"
      },
      {
        "text": "Facility packets delivered to dialysis centers and assisted-living homes, review requests after completed rides, and monthly reporting of searches, calls, inquiries and standing orders.",
        "title": "Facility outreach and plain numbers"
      }
    ],
    "proof": "The demand is documented, not imagined. Industry research puts the global non-emergency medical transport market at roughly $11.8 billion in 2025, growing toward about $12.8 billion in 2026 and a forecast near $18.9 billion by 2031 — growth above 8% a year. Dialysis is the largest segment, around 29% of the market, because those passengers travel three times a week, every week. Operator guides in late 2026 describe broker trips paying roughly $8 to $18 while private-pay rides commonly run $35 to $120, and provider directories already list companies by the languages their drivers speak, because families choose on it. One standing private-pay dialysis rider at those rates is worth hundreds of dollars a month — enough that one or two such riders can repay this retainer for a year. We promise none of that as a result; we build the pages, the form and the packet that make your company findable and callable, and we report what they produce.",
    "related": [
      "faith-aware-home-care",
      "faith-aware-senior-living",
      "halal-local-seo"
    ],
    "short": "Done-for-you private-pay and facility-referral funnel for small NEMT operators — local SEO, Urdu, Punjabi, Arabic and English landing pages, standing-order inquiries and a facility referral packet that win recurring riders.",
    "slug": "bilingual-private-pay-ride-funnel"
  },
  {
    "audiences": [
      "Solo and small direct primary care practices in Houston, Dallas, Chicago, Dearborn and Detroit, New Jersey and New York, Austin and similar diaspora cities",
      "Bilingual Urdu- or Arabic-speaking doctors whose patients already come by word of mouth, but whose websites say none of it",
      "Muslim-friendly practices offering family plans, privacy-conscious care or a female doctor, with no page that explains it",
      "Practices whose panel growth has stalled at word of mouth and who want family memberships and small-employer contracts of their own"
    ],
    "deliverables": [
      "Local service pages for the searches families actually type — direct primary care near me, Urdu speaking doctor, Arabic speaking doctor — each stating your membership price, family plan and area plainly",
      "Urdu, Arabic and English family-membership landing pages answering the real questions: what the family plan costs, whether a female doctor is available, how privacy is handled, and what membership does and does not cover",
      "A free discovery-call booking funnel — name, phone and preferred language only, never health details — so you can call back and speak to the family yourself",
      "A small-employer pitch pack for halal restaurants, grocers and shops: a one-pager and staff-membership offer page an owner can understand in two minutes",
      "Google Business Profile and local SEO so your practice is the answer when a parent searches for a doctor who speaks their language",
      "Doctor-intro short videos in Urdu, Arabic and English — who you are, how membership works, what a family plan includes — filmed with no patient ever on camera",
      "Doctor-approved seasonal education pages, including Ramadan chronic-care topics you review and sign off before anything is published",
      "Monthly plain-number reporting: searches, calls, discovery calls booked, employer packs delivered and memberships started"
    ],
    "extraImages": [
      {
        "after": "deliverables",
        "alt": "A calm, empty primary care consultation room with two chairs, a desk, a closed notebook and a stethoscope in soft daylight",
        "caption": "Your panel, your languages and your family plan already exist. We build everything around them: the local pages, the bilingual membership pages and the discovery-call funnel.",
        "src": "/images/services/family-membership-funnel-consultation-room.jpg"
      }
    ],
    "faqs": [
      {
        "a": "No — and be careful with anyone who says they can. We are not a medical provider, an insurer or an employer, and we never promise that a family will join, that an employer will sign, or that any health outcome will follow. What we build is the route to discovery calls: local pages families can find, bilingual family-membership pages they can trust, a simple booking funnel and a small-employer pitch pack — reported plainly every month.",
        "q": "Can you guarantee new members for our practice?"
      },
      {
        "a": "The one-time funnel build is $1,000 to $2,000 — local service pages, Urdu, Arabic and English family-membership landing pages, the discovery-call booking funnel and your first doctor-intro videos — plus a retainer of $499 to $799 a month. It starts with a free panel visibility audit, so you see exactly what searching families find today before any money changes hands.",
        "q": "How much does the Family Membership Funnel cost?"
      },
      {
        "a": "No. The form asks only for a name, a phone number and a preferred language. It never asks for diagnoses, symptoms, treatment details or any other health information. Every clinical conversation stays between the family and you, and no sensitive health data passes through our pages.",
        "q": "Will the booking form collect health details?"
      },
      {
        "a": "No, and we write that line clearly on every page we build for you. Direct primary care is a membership for primary care with your practice; it is not insurance and does not replace it. Families still need cover for hospital care, specialists and emergencies, and we never present your membership as anything else. Your own licence and credentials are stated exactly as you provide them.",
        "q": "Is direct primary care a replacement for insurance?"
      },
      {
        "a": "Yes — that is exactly who it is built for. Generic agencies chase large insurance-based clinics with English-only marketing. With a median membership around $99 a month, five to eight new members can cover this retainer, and one small-employer contract can bring several members at once, which is why the funnel is priced for a solo or small practice.",
        "q": "We are a solo practice with a small panel. Is this built for us?"
      }
    ],
    "image": "/images/services/family-membership-funnel-hero.jpg",
    "imageAlt": "A Muslim family with two children at the warm reception desk of a small direct primary care practice",
    "imageCaption": "Word of mouth fills the first two hundred members. Our funnel brings the families and employers who take your panel the rest of the way.",
    "isNew": true,
    "name": "Family Membership Funnel for Direct Primary Care Practices",
    "priceLabel": "$1,000–$2,000 build + $499–$799/mo",
    "priceNote": "The one-time funnel build is $1,000–$2,000, plus a retainer of $499–$799 a month. Start with a free panel visibility audit: we search the way families search and show you exactly what they find today, before any money changes hands.",
    "problem": [
      "Somewhere in Houston, Chicago or Dearborn tonight, a father is searching Urdu speaking doctor on his phone. His parents have moved in, his children need a doctor who knows the family, and the insurance-based clinic near him gives seven-minute appointments with a different face every time. He wants to know what a family membership costs, whether his wife can see a female doctor, whether anyone will explain things in Urdu, and how to book a first call. What he finds is a large hospital system's page, a directory listing with no prices, and your practice's thin website with no family plan, no languages and no way to book a discovery call. He stays with the clinic he does not trust. Your panel — the one built for exactly this family — sits below capacity, while the families who would stay for years never learn you exist.",
      "The ground under that search has shifted in your favour, and small practices now win or lose on it. Direct primary care membership in the US grew from 44 per 100,000 people in 2017 to 409 per 100,000 in 2025, with about 1.4 million members and more than 2,700 clinicians. Since 1 January 2026, qualifying direct primary care membership has been HSA-eligible, so families can pay for it with pre-tax health savings money — a barrier that kept many households out has just fallen. Employer-funded memberships have climbed from 18% in 2017 to roughly 60% in 2025, which means the small halal restaurant or grocer down the road is now a real buyer, not a favour. The practice that says all of this clearly, in the family's own language, with a simple way to book a call, is the practice that fills its panel."
    ],
    "process": [
      {
        "text": "We search direct primary care near me and Urdu speaking doctor in your city the way a family searches, and show you the gap in plain screenshots — including which family and employer offers your funnel should lead with.",
        "title": "Free panel visibility audit"
      },
      {
        "text": "Local service pages, bilingual family-membership pages, the discovery-call booking funnel and the small-employer pitch pack — every price, credential and care claim checked and approved by you before publication.",
        "title": "We build the family membership funnel"
      },
      {
        "text": "Employer packs delivered to local halal businesses, doctor-intro videos published, and monthly reporting of searches, calls, discovery calls and memberships started.",
        "title": "Employer outreach and plain numbers"
      }
    ],
    "proof": "The demand is documented, not imagined. Hint Health's 2026 report puts US direct primary care membership at 409 per 100,000 people in 2025, up from 44 in 2017 — 837% per-capita growth, about 1.4 million members and more than 2,700 clinicians. Qualifying membership became HSA-eligible on 1 January 2026, employer-funded memberships rose from 18% in 2017 to roughly 60% in 2025, the median membership is around $99 a month and the average panel is about 504 patients — so every new member is recurring revenue, and five to eight members can cover this retainer. Word of mouth commonly stalls around 200 members, after which a practice needs a real funnel. The honest competition note: generic direct primary care marketing agencies exist, but published prices run roughly $934 to $2,300 or more a month with website builds of $3,000 to $12,000, their copy is English-generic, and no specialist we can find builds a bilingual Urdu and Arabic family-membership funnel with faith-aware positioning and Muslim small-employer outreach. The honest limits: we never give medical advice, never promise a health outcome or a member count, collect no health details, and state on every page that direct primary care is not insurance.",
    "related": [
      "clinic-shorts-retainer",
      "halal-local-seo",
      "gbp-fix-review-system"
    ],
    "short": "Done-for-you member funnel for bilingual direct primary care practices — local SEO, Urdu, Arabic and English family-membership pages, discovery-call booking and a small-employer pitch pack that fill your panel.",
    "slug": "family-membership-funnel"
  },
  {
    "audiences": [
      "Independent audiology and hearing-aid clinics in Houston, Dallas, Chicago, Dearborn and Detroit, New Jersey and New York, London, Birmingham, Toronto and similar diaspora cities",
      "Bilingual Urdu-, Hindi- or Arabic-speaking audiologists whose patients already arrive by word of mouth, but whose websites say none of it",
      "Clinics where adult children book for their parents and need the first conversation to happen in the family's own language",
      "Practices losing searching families to chains, warehouse counters and over-the-counter devices because nothing online explains their care"
    ],
    "deliverables": [
      "Local service pages for the searches families actually type — Urdu speaking audiologist near me, Arabic hearing test near me, hearing test for parents — each stating your languages, area and first step plainly",
      "Urdu, Arabic and English landing pages answering the real family questions: what a hearing test involves, whether a parent can be accompanied, how fitting and follow-up work, and what to bring to the first visit",
      "A free hearing-screening booking and WhatsApp callback funnel — name, phone and preferred language only, never health details — so you can call the family back yourself",
      "Google Business Profile and local SEO so your clinic is the answer when a son or daughter searches for an audiologist who speaks their parents' language",
      "Dignified audiologist-intro short videos in Urdu, Arabic and English — who you are, how a hearing test works, how a fitting is done — with no patient ever filmed without written consent",
      "Recall and review-request follow-up for past patients, including replacement-cycle reminders four to six years after a fitting, in the patient's preferred language",
      "Monthly plain-number reporting: searches, calls, screenings booked, callbacks completed and fittings started"
    ],
    "extraImages": [
      {
        "after": "deliverables",
        "alt": "A calm, empty audiology hearing-test room with a sound-treated booth, a chair and headphones inside, and an audiometer desk with a blank screen outside",
        "caption": "Your test room, your languages and your fitting care already exist. We build everything around them: the local pages, the bilingual family pages and the screening booking funnel.",
        "src": "/images/services/walidain-hearing-funnel-testing-room.jpg"
      }
    ],
    "faqs": [
      {
        "a": "No — and be careful with anyone who says they can. We are not an audiologist, a hearing-aid manufacturer or an insurer, and we never promise that a family will book, that a patient will buy a device, or that any hearing outcome will follow. What we build is the route to booked screenings: local pages families can find, bilingual pages they can trust, and a simple callback funnel — reported plainly every month.",
        "q": "Can you guarantee new hearing patients for our clinic?"
      },
      {
        "a": "The one-time funnel build is $1,000 to $2,000 — local service pages, Urdu, Arabic and English landing pages, the free hearing-screening booking and callback funnel and your first audiologist-intro videos — plus a retainer of $499 to $799 a month. It starts with a free bilingual visibility audit, so you see exactly what searching families find today before any money changes hands.",
        "q": "How much does the Walidain Hearing Funnel cost?"
      },
      {
        "a": "No. The form asks only for a name, a phone number and a preferred language. It never asks for symptoms, test results, medical history or any other health information. Every clinical conversation stays between the patient, the family and you, and no sensitive health data passes through our pages.",
        "q": "Will the booking form collect health details?"
      },
      {
        "a": "You do, always. Device prices, trial terms, warranties and insurance or financing details are stated in your clinic's own wording, exactly as you provide and approve them. We never invent a price, promise cover, or present a device as suitable for anyone — that judgement is yours as the clinician, and our pages say so.",
        "q": "Who sets device prices and insurance wording on our pages?"
      },
      {
        "a": "Yes — that is exactly who it is built for. Generic audiology agencies chase chains and warehouse competition with English-only marketing. A single prescription hearing-aid pair averages several thousand dollars at a local clinic, so one new patient can cover many months of this retainer, which is why the funnel is priced for an independent bilingual practice.",
        "q": "We are a small independent clinic. Is this built for us?"
      }
    ],
    "image": "/images/services/walidain-hearing-funnel-hero.jpg",
    "imageAlt": "An elderly father and his adult son welcomed at the reception desk of a small independent audiology clinic, hearing aids displayed behind them",
    "imageCaption": "The patient is the parent; the searcher is usually the son or daughter. Our funnel is built for both — in the family's own language.",
    "isNew": true,
    "name": "Walidain Hearing Funnel for Bilingual Audiology Clinics",
    "priceLabel": "$1,000–$2,000 build + $499–$799/mo",
    "priceNote": "The one-time funnel build is $1,000–$2,000, plus a retainer of $499–$799 a month. Start with a free bilingual visibility audit: we search the way families search and show you exactly what they find today, before any money changes hands.",
    "problem": [
      "Somewhere in Houston, Chicago or London tonight, a daughter is searching Urdu speaking audiologist near me on her phone. Her father turns the television up until the neighbours hear it, answers questions nobody asked, and has quietly stopped following the khutbah he never used to miss. She wants a hearing test explained in his language, a clinic where she can sit beside him, and an honest first step that does not begin with a sales pitch. What she finds is a chain's booking page, a warehouse hearing counter, an over-the-counter device advertisement, and your clinic's thin website that never mentions your languages at all. She books the chain, or she puts it off another year. Your clinic — the one built for exactly this family — never enters the conversation.",
      "The ground under that search is moving in your favour, and independent clinics now win or lose on it. More than 50 million people in the US live with hearing loss, roughly a third of those aged 65 to 74 and close to half of those over 75, yet hearing-aid adoption was only about 39% in 2025 — demand is rising while a large untreated gap remains. The first generation of diaspora parents is now in its late sixties and seventies, and their children search in English for care in Urdu, Hindi or Arabic. The clinic that says all of this clearly, in the family's own language, with a simple way to book a screening, is the clinic that family chooses."
    ],
    "process": [
      {
        "text": "We search Urdu speaking audiologist and Arabic hearing test in your city the way a family searches, and show you the gap in plain screenshots — including which family offers your funnel should lead with.",
        "title": "Free bilingual visibility audit"
      },
      {
        "text": "Local service pages, bilingual family landing pages, the screening booking and callback funnel and your first intro videos — every price, credential and device claim checked and approved by you before publication.",
        "title": "We build the Walidain Hearing Funnel"
      },
      {
        "text": "Intro videos published, recall and review follow-up running in each patient's language, and monthly reporting of searches, calls, screenings booked and fittings started.",
        "title": "Follow-up and plain numbers"
      }
    ],
    "proof": "The demand is documented, not imagined. The global hearing-aids market was about $10.9 billion in 2025 and is forecast to reach roughly $19.2 billion by 2035. In the US, more than 50 million people have hearing loss; about a third of adults aged 65 to 74 and close to half of those 75 and over are affected, while hearing-aid adoption reached only about 39.1% in 2025 — so the untreated gap is still large. An AARP analysis of national survey data counts about 40.7 million US adults with difficulty hearing, of whom only about 17% use a hearing aid. A single prescription pair averages about $4,727 without insurance, and about $3,601 at local clinics, so one new patient can cover many months of this retainer. The honest competition note: generic audiology marketing agencies exist, but a single office commonly spends $2,500 to $6,000 a month on marketing with leads at $60 to $150, their copy is English-generic, and no specialist we can find builds an Urdu and Arabic family funnel for audiology. The honest limits: we never diagnose, never promise a hearing outcome or a patient count, collect no health details, and state device prices and insurance only in your own wording.",
    "related": [
      "clinic-shorts-retainer",
      "halal-local-seo",
      "gbp-fix-review-system"
    ],
    "short": "Done-for-you patient funnel for bilingual audiology clinics — local SEO, Urdu, Arabic and English family pages, free screening booking and callback follow-up that bring parents through your door.",
    "slug": "walidain-hearing-funnel"
  },
  {
    "audiences": [
      "Independent real estate agents, small brokerages and property dealers whose enquiries arrive on WhatsApp and Instagram after office hours",
      "Teams running listings on portals and social media who lose buyers because the first reply comes next morning",
      "Agencies where one person answers every message and site visits are booked from memory, with no reminders or follow-up",
      "Developers and project marketers who need every enquiry qualified before a salesperson spends time on it"
    ],
    "deliverables": [
      "A 24/7 WhatsApp front desk configured from our own AI Front Desk template — it answers price, photos, location, size and availability questions instantly from your approved listing data, at 11 pm as reliably as at 11 am",
      "Site-visit booking inside the same chat: the buyer picks a time, gets a confirmation, a location pin and reminders before the visit, so fewer visits are forgotten",
      "Automatic follow-up after every visit and every unanswered enquiry — polite check-ins that keep your listing in front of the buyer until they decide",
      "Instagram and Facebook lead qualification: budget, area, timeline and financing questions asked in chat, so your team only calls buyers who are ready",
      "A clean lead sheet for every conversation — name, number, property, budget, visit status — handed to your team each morning, with hot leads flagged",
      "Human handover rules you approve: negotiation, legal questions and anything sensitive go straight to you, never answered by the system",
      "Monthly plain-number reporting: enquiries answered, average first-reply time, visits booked, visits attended and leads qualified"
    ],
    "extraImages": [
      {
        "after": "deliverables",
        "alt": "A modern house exterior at dusk with warm lights in the windows and a plain blank for-sale sign",
        "caption": "Your listings already have the photos, prices and locations. We configure the front desk that answers with them the moment a buyer asks — day or night.",
        "src": "/images/services/real-estate-ai-front-desk-listing.jpg"
      }
    ],
    "faqs": [
      {
        "a": "No — and be careful with anyone who says they can. We never promise a sale, a buyer or a price. What we build is the route from enquiry to booked visit: instant answers from your approved data, visit booking with reminders, and follow-up that does not depend on someone remembering. That work is reported plainly every month.",
        "q": "Can you guarantee property sales?"
      },
      {
        "a": "The one-time setup is $1,000 to $2,000 — your listings loaded, WhatsApp and Instagram flows configured, booking and reminders set up, and your team shown the lead sheet — plus a retainer of $499 to $799 a month for follow-up, listing updates and reporting. It starts with a free enquiry audit: we message your own number the way a buyer would at night and show you exactly what happens today.",
        "q": "How much does the Real Estate AI Front Desk cost?"
      },
      {
        "a": "No. It is configured from our own AI Front Desk template, the same system we adapt for clinics, salons and restaurants. Your listings, prices, areas and rules go in as configuration — you are not renting someone else's chatbot subscription through us, and there is no per-seat software bill hiding in the retainer.",
        "q": "Does this depend on a paid chatbot platform?"
      },
      {
        "a": "Only what you approve. Prices, photos, locations and availability come from your listing data, exactly as you provide them. Negotiation, payment plans, legal status and anything sensitive are handed to you or your team — the front desk books the visit and keeps the conversation warm, it never negotiates on your behalf.",
        "q": "Will it quote prices or negotiate with buyers?"
      },
      {
        "a": "Yes — that is exactly who it is built for. One extra completed sale covers many months of retainer, and the enquiries you lose today are not lost to better properties, they are lost to faster replies. A small team with an instant front desk answers like a big brokerage.",
        "q": "We are a small agency. Is this built for us?"
      }
    ],
    "image": "/images/services/real-estate-ai-front-desk-hero.jpg",
    "imageAlt": "A real estate desk at night with a smartphone, house keys and a small model house under warm lamp light",
    "imageCaption": "Most property enquiries arrive at night, when nobody is at the desk. Our front desk answers in seconds, with your price, photos and location.",
    "isNew": true,
    "name": "Real Estate AI Front Desk",
    "priceLabel": "$1,000–$2,000 setup + $499–$799/mo",
    "priceNote": "The one-time setup is $1,000 to $2,000, plus a retainer of $499 to $799 a month. Start with a free enquiry audit: we message your number at night, the way a buyer would, and show you the reply time and what the buyer actually receives — before any money changes hands.",
    "problem": [
      "It is 10:40 pm. A buyer scrolling listings sees your house, likes the photos, and sends the message every agent knows: price? location? available? You are asleep, or with family, or driving. The reply goes out at 9 the next morning — polite, complete, and too late. In those ten hours the buyer has messaged four other agents, two replied within minutes, and a site visit is already booked for Saturday. You did not lose that buyer on price or location. You lost him on reply time, and it happens every single night, quietly, in the chat you never saw.",
      "The pattern underneath is simple. Property hunting happens after work — evenings, weekends, late nights — exactly when small teams are offline. Portals and Instagram have trained buyers to expect an instant answer, and the first agent to respond with price, photos and a visit time usually gets the visit. Meanwhile the follow-up that actually closes sales — the reminder before the visit, the check-in after it, the second message to the enquiry that went quiet — depends on someone remembering, so it mostly does not happen. A front desk that answers instantly, books the visit and follows up on schedule fixes all three leaks at once."
    ],
    "process": [
      {
        "text": "We message your WhatsApp and Instagram the way a buyer would, at night, and show you the reply time and the answers a buyer receives today — including which listings get asked about most.",
        "title": "Free enquiry audit"
      },
      {
        "text": "Your listings, prices, photos, locations and handover rules are loaded into our AI Front Desk template; booking, reminders and follow-up flows are configured and tested with your team before go-live.",
        "title": "We configure your front desk"
      },
      {
        "text": "Every enquiry answered in seconds, visits booked and reminded, quiet leads followed up, and a plain-number report each month: enquiries, reply times, visits booked and attended.",
        "title": "Follow-up and plain numbers"
      }
    ],
    "proof": "The behaviour is documented, not imagined. Industry lead-response research has shown for years that the odds of qualifying a lead collapse as response time stretches from minutes to hours, and property buyers behave the same way: they message several agents at once and visit with whoever answers first with useful detail. Most listing traffic and enquiries arrive outside office hours, when small teams cannot reply. The honest competition note: generic chatbot tools exist, but they are rented subscriptions you must configure and babysit yourself, and most real-estate CRMs assume a salesperson is awake to work the lead. What we install instead is a configured front desk — your listings, your rules, booking and follow-up included — built from the same AI Front Desk template we run for clinics, salons and restaurants, so there is no third-party chatbot bill and no setup project on your side. The honest limits: we never promise a sale or a buyer, never negotiate or quote beyond your approved data, and every sensitive conversation is handed to you.",
    "related": [
      "instant-lead-response",
      "ai-receptionist-setup",
      "faith-aware-dream-home-funnel"
    ],
    "short": "A 24/7 WhatsApp and Instagram front desk for real estate teams — instant price, photo and location answers, site-visit booking with reminders, lead qualification and automatic follow-up, configured from our own template.",
    "slug": "real-estate-ai-front-desk"
  },
  {
    "slug": "us-llc-registration-pakistani-founders",
    "name": "US LLC Registration for Pakistani Founders",
    "short": "Guided US LLC setup for founders in Pakistan — state filing, EIN without an SSN, registered agent and US business address, plus banking application support, arranged through established US formation partners with honest Urdu guidance at every step.",
    "problem": [
      "You sell to clients in America, run a store that pays in dollars, or freelance for companies that keep asking for a US entity and a US bank account — and every answer you find online is either a sales page promising everything in two minutes or a forum thread contradicting itself. Which state? Do you need an SSN for the EIN? Will a bank even look at a Pakistani passport? What does it cost in year two, not just year one? The confusion is exactly where founders overpay: they buy the first package an advertisement pushes, discover the registered agent, address and yearly filings cost extra, and only learn about the annual Form 5472 obligation after the company exists.",
      "The facts are simpler than the advertisements make them look. A Pakistani citizen can own a US LLC without living in the US and without an SSN. The state filing itself is a form and a state fee. The EIN is issued free by the IRS, though without an SSN it is applied for by fax or mail and takes weeks, not minutes. A registered agent and a US business address are yearly services, and a foreign-owned single-member LLC has a yearly federal information filing even with no income. What a founder actually needs is someone who explains the whole cost — year one and every year after — in plain language, picks the right state for the business, and stays answerable on WhatsApp while the paperwork moves. That is the service we run."
    ],
    "audiences": [
      "Pakistani freelancers and agency owners billing US clients",
      "E-commerce and Amazon sellers who need a US entity",
      "SaaS, app and digital-product founders selling in dollars",
      "Content creators and consultants paid by US platforms",
      "Founders who want US banking options such as Mercury, Wise Business, Payoneer or Airwallex"
    ],
    "deliverables": [
      "State selection advice — Wyoming, Delaware or another state, explained against your business, not a sales script",
      "LLC formation filing through an established US formation partner, with Articles of Organization and Operating Agreement",
      "EIN application support for owners without an SSN or ITIN, with realistic timelines stated before you pay",
      "Registered agent service and a US business address arranged for the first year, renewal prices disclosed up front",
      "Banking application guidance — Mercury, Wise Business, Payoneer, Airwallex and similar routes, with the honest note that approval is always the bank's decision",
      "A plain-language compliance calendar: state annual report, registered agent renewal and the yearly Form 5472 filing for foreign-owned LLCs",
      "Urdu and English support on WhatsApp from first question to documents in hand"
    ],
    "proof": "We are an agency, not a law firm, and we say so plainly: the state filing, registered agent and address are provided through established US formation companies that specialise in non-resident founders, and our job is selection, guidance and follow-through in your language. Published partner pricing we work from includes formation bundles from about $297 a year plus state fees with EIN, agent and address included, and one-time formation from about $399 with state fees included — we confirm the exact current price for your state and package in writing before any payment, because provider prices change. The honest limits: no one can guarantee a bank account, a payment-processor approval or a visa, and anyone who promises those is selling you a story. An EIN itself is free from the IRS; what you pay for is correct filing, the agent, the address and not making an expensive mistake. Yearly costs after year one — agent renewal, state annual report and tax filing help if you want it — are listed in your quote before you commit, not discovered later.",
    "priceLabel": "Quote on WhatsApp",
    "priceNote": "Message us on WhatsApp with your business type and the state you are considering. We reply with a written quote that separates provider fees, state fees and our guidance fee, and shows the year-two renewal cost as well — no obligation, and no payment until the full cost is clear.",
    "process": [
      {
        "title": "Free WhatsApp consultation",
        "text": "Tell us what you sell, who pays you and why you want a US LLC. If an LLC will not actually help your situation, we say so before you spend anything."
      },
      {
        "title": "Written quote and formation",
        "text": "You receive the full written cost — formation, state fee, EIN support, registered agent, address and renewals. On approval, the filing is submitted through our US formation partner and you track each document as it arrives."
      },
      {
        "title": "EIN, banking guidance and compliance calendar",
        "text": "We guide the EIN application, walk you through banking applications with your documents ready, and hand over a simple yearly calendar so renewals and filings never surprise you."
      }
    ],
    "faqs": [
      {
        "q": "Can a Pakistani citizen open a US LLC without visiting the US?",
        "a": "Yes. US states allow foreign owners, and no US residency, citizenship or visit is required to form an LLC. You will need a passport for identity checks, a registered agent in the state of formation, and patience for the EIN step, which is slower without an SSN."
      },
      {
        "q": "Do I need an SSN or ITIN for the EIN?",
        "a": "No. The EIN is issued by the IRS free of charge. Owners without an SSN or ITIN apply using Form SS-4 by fax or mail, which typically takes several weeks. Our partners prepare and submit this correctly; we give you the realistic timeline in your quote, not a two-minute promise."
      },
      {
        "q": "Will I definitely get a US bank account?",
        "a": "No one can promise that, and be careful with anyone who does. With an LLC, EIN and US address you can apply to banks and fintechs that accept non-resident founders — Mercury, Wise Business, Payoneer, Airwallex and similar — but approval is always their decision based on your documents and business. We prepare your application properly and guide alternatives if one route declines."
      },
      {
        "q": "What does it cost after the first year?",
        "a": "Budget for three things: registered agent renewal, the state annual report fee (Wyoming's minimum is about $60; Delaware's LLC tax is higher), and tax filing help if you use it. A foreign-owned single-member LLC must file Form 5472 with a pro forma Form 1120 every year even with no income, and missing it carries heavy penalties, so we put it on your calendar from day one. Your quote shows these renewals before you pay."
      },
      {
        "q": "Which state should I choose — Wyoming or Delaware?",
        "a": "For most solo founders and small online businesses, Wyoming is the common choice: lower fees and no state income tax. Delaware suits companies planning investors or complex ownership. The right answer depends on your business, which is why the consultation comes before the quote."
      },
      {
        "q": "Are you a law firm or tax advisor?",
        "a": "No. AA Digital Network is an agency. Formation, registered agent and address services are provided by established US formation partners; we handle selection, guidance and follow-through in Urdu and English. For personal tax advice in Pakistan or the US, consult a qualified tax professional — we will tell you when a question needs one."
      }
    ],
    "related": [
      "website-development",
      "instant-lead-response",
      "tax-season-client-funnel"
    ],
    "isNew": true,
    "image": "/images/services/us-llc-registration-pakistani-founders-hero.jpg",
    "imageAlt": "A Pakistani founder at his desk in Lahore with a laptop, passport and business documents, planning his US company",
    "imageCaption": "You do not need to move to America to own an American company. You need the right state, correct filings and honest timelines.",
    "extraImages": [
      {
        "after": "deliverables",
        "src": "/images/services/us-llc-registration-pakistani-founders-documents.jpg",
        "alt": "A neat folder of US business formation documents with a pen and smartphone on a desk",
        "caption": "Articles of Organization, Operating Agreement, EIN letter — every document explained in plain language as it arrives."
      }
    ]
  }
,
  {
    "slug": "90-day-local-seo",
    "name": "90-Day Local SEO Sprint",
    "short": "A 90-day done-for-you local SEO sprint — Google Business Profile categories fixed, UTM and call tracking installed, one page per service and city, FAQ pages, ChatGPT, Apple Maps and Yelp listings, a reviews system and a local news pitch, so nearby customers find you first.",
    "problem": [
      "A customer two streets away searches plumber near me, dentist near me, best barber in your city — and your competitor's name appears in the map pack while yours does not. Not because their work is better. Because their Google Business Profile has the right primary category and yours has a vague one, their services are listed and yours are missing, their reviews arrive every week and yours stopped in 2023, and their website has a page for exactly that service in exactly that city while yours has one homepage trying to rank for everything. Local search is not a mystery and it is not luck. It is a checklist, and most local businesses have never had anyone work through it properly.",
      "The ground is also shifting under the checklist. Customers now ask ChatGPT and other AI assistants who to call, check Apple Maps on their iPhone, and read Yelp before they trust the stars. A business listed only on Google is invisible in half of those answers. Meanwhile the owner cannot tell which calls came from search, which from ads and which from word of mouth, because nothing is tracked — so every marketing decision is a guess. Our 90-Day Local SEO Sprint fixes the whole chain in one quarter: profile, tracking, pages, listings, reviews and local press, with plain numbers at the end of each month."
    ],
    "audiences": [
      "Local service businesses — plumbers, electricians, dentists, clinics, salons, barbers, restaurants, workshops — that live on nearby searches and phone calls",
      "Multi-service or multi-city businesses whose one homepage cannot rank for every service in every area they cover",
      "Owners spending on ads with no call tracking, who cannot say which spend produces jobs",
      "Businesses with good work and thin reviews, losing the map pack to competitors with a reviews system",
      "Clinics and practices that need to appear in ChatGPT answers, Apple Maps and Yelp, not only Google"
    ],
    "deliverables": [
      "Google Business Profile rebuild: correct primary and secondary categories, every service listed with descriptions, service areas, hours, photos and attributes — the single biggest local ranking lever, set properly",
      "UTM tracking on every profile and listing link, plus call tracking numbers, so you see exactly which searches, pages and listings produce calls",
      "One dedicated page per service plus city — 'Emergency Plumber in [City]', not one generic page — each with local proof, pricing guidance and a call button",
      "FAQ pages answering the real questions customers ask before calling — price, timing, guarantees, areas covered — written to win both Google snippets and AI answers",
      "Listings claimed and corrected everywhere customers look: Google, Apple Maps, Yelp, Bing and the data sources AI assistants like ChatGPT draw from, with identical name, address and phone everywhere",
      "A reviews system: QR cards and follow-up messages that ask every happy customer at the right moment, plus replies to every review in your voice",
      "A local news pitch: a genuine story angle about your business pitched to local papers, community sites and neighbourhood newsletters for a mention and a link",
      "Monthly plain-number reporting: map-pack visibility, calls tracked, reviews gained, pages ranking — no vanity metrics"
    ],
    "proof": "Local search behaviour is documented, not imagined: the overwhelming majority of local searches happen on a phone, with intent to call or visit the same day, and the map pack takes the clicks before any website. Category relevance is consistently the strongest controllable ranking factor in local studies, reviews volume and recency come next, and dedicated service-plus-city pages are how multi-area businesses outrank one-page competitors. AI assistants answer from the same listing data — consistent details across Google, Apple, Yelp and Bing are what get a business named in a ChatGPT answer. The honest limits: we never guarantee a ranking position or a number of calls, never buy or fake reviews, and never stuff keywords or invent locations you do not serve. What we guarantee is the work — profile rebuilt, tracking installed, pages published, listings corrected, reviews system running, pitch sent — reported in numbers you can check.",
    "priceLabel": "$1,000–$2,000 setup + $499–$799/mo",
    "priceNote": "The 90-day sprint setup is $1,000 to $2,000 — profile rebuild, tracking, service-plus-city pages, FAQ pages, listings and reviews system — plus a retainer of $499 to $799 a month for reviews, content, local links and reporting. Start with a free local SEO audit on WhatsApp +92 333 7476228: we search your main service in your city, show you the map pack, your categories, your reviews gap and your listings, before any money changes hands.",
    "process": [
      {
        "title": "Free local SEO audit",
        "text": "Message us on WhatsApp +92 333 7476228. We search your services in your city the way customers do and show you the map pack, your profile categories, review gap, listing errors and missing pages — in plain screenshots."
      },
      {
        "title": "Days 1–30: profile, tracking, listings",
        "text": "Google Business Profile categories and services rebuilt, UTM links and call tracking installed, Apple Maps, Yelp, Bing and AI-source listings claimed and corrected to match."
      },
      {
        "title": "Days 31–90: pages, reviews, press",
        "text": "Service-plus-city pages and FAQ pages published, reviews system running with QR cards and follow-ups, local news pitch sent, and monthly numbers showing calls, visibility and reviews as they move."
      }
    ],
    "faqs": [
      {
        "q": "Can you guarantee we rank number one on Google Maps?",
        "a": "No — and be careful with anyone who says they can. Rankings depend on distance, competition and Google's own changes. What we do is fix every controllable factor — categories, services, reviews, pages, listings, tracking — and report the movement in plain numbers each month."
      },
      {
        "q": "How much does the 90-Day Local SEO Sprint cost?",
        "a": "Setup is $1,000 to $2,000 depending on services and cities, plus $499 to $799 a month. It starts with a free audit on WhatsApp +92 333 7476228, so you see your current map-pack position and gaps before deciding."
      },
      {
        "q": "What are UTM and call tracking, and why do we need them?",
        "a": "UTM tags tell you which link a visitor came from — your Google profile, Apple Maps, Yelp or an ad. Call tracking numbers tell you which of those produced phone calls. Together they end guessing: you see which visibility turns into jobs, and we double down on what works."
      },
      {
        "q": "Why one page per service and city?",
        "a": "Because that is how customers search. 'Emergency plumber in Leeds' and 'boiler repair in Leeds' are different searches with different intent. One generic page ranks for neither; a dedicated page for each service and city you genuinely serve can rank for both."
      },
      {
        "q": "How do ChatGPT and AI assistants fit in?",
        "a": "AI assistants recommend businesses from listing data — Google, Apple, Yelp, Bing and review sites. Consistent name, address, phone, categories and fresh reviews across all of them are what get your business named in an AI answer. We claim and correct those listings as part of the sprint."
      },
      {
        "q": "Will you get us reviews?",
        "a": "We build the system that earns them honestly: QR cards at the counter, a polite follow-up message after each job, and replies to every review. We never buy or fake reviews — platforms remove them and can suspend the profile."
      }
    ],
    "related": [
      "halal-local-seo",
      "gbp-fix-review-system",
      "white-label-seo"
    ],
    "isNew": true,
    "image": "/images/services/90-day-local-seo-hero.jpg",
    "imageAlt": "A local plumber in his workshop checking his phone for customer calls, van and tools behind him",
    "imageCaption": "Your next customer is searching two streets away. The map pack decides who gets the call — categories, reviews and pages decide the map pack.",
    "extraImages": [
      {
        "after": "deliverables",
        "src": "/images/services/90-day-local-seo-reviews.jpg",
        "alt": "A happy customer at a clinic reception scanning a QR card with her phone to leave a review",
        "caption": "Reviews are earned at the counter, not wished for later. A QR card and one polite follow-up turn happy customers into the proof the next customer reads."
      }
    ]
  }
,
  {
    "slug": "ai-answer-visibility",
    "name": "AI Answer Visibility (GEO) for Halal & Local Businesses",
    "short": "Done-for-you AI-answer visibility for halal and diaspora local businesses — we test what ChatGPT, Gemini, Perplexity and Google AI say about your category, fix the facts, pages and mentions behind the answer, and re-test every month.",
    "problem": [
      "Ask ChatGPT for the best halal restaurant in your city, or an Urdu-speaking dentist near you, and watch what happens. The answer names two, three, maybe four businesses — confidently, in a friendly paragraph, with reasons. If your business is not one of those names, you did not lose a ranking. You were never in the conversation. The customer reads the shortlist, picks one, and calls. There is no page two to be on, no blue link to scroll to, and no sign anywhere that a customer just chose your competitor because an AI assistant had never clearly heard of you.",
      "This is the quiet shift underneath local search. Owners check their Google ranking, see themselves on the map, and feel safe — while a growing share of customers has stopped searching and started asking. AI answers are built from facts scattered across the web: your Google profile, Yelp and directory listings, your website's service and FAQ pages, reviews and replies, and mentions on other sites. When those facts disagree, are thin, or never state the things your customers care about — halal certification, languages spoken, women-only hours, family seating — the assistant recommends the business whose facts are clear. We fix exactly that, and we prove the starting point with screenshots before you pay anything."
    ],
    "audiences": [
      "Halal restaurants, grocers, butchers and bakeries whose customers now ask AI assistants where to eat and shop",
      "Clinics, dentists and pharmacies serving Urdu, Hindi or Arabic-speaking families who search by language",
      "Realtors, salons, tutors and trades in diaspora neighbourhoods across the US, UK and Canada",
      "Owners who rank fine on Google but have never once checked what ChatGPT or Gemini says about them",
      "Businesses whose real strengths — certification, languages, women-only hours, prayer space — appear nowhere in plain words online"
    ],
    "deliverables": [
      "A free 3-prompt audit first: we ask ChatGPT, Gemini and Perplexity the questions your customers ask and send you the screenshots, competitor names included",
      "A full 10-prompt visibility test across ChatGPT, Gemini, Perplexity and Google AI Mode, recorded as your baseline report",
      "Listing facts made identical everywhere — Google Business Profile, Yelp, Apple Maps, Bing and key directories: name, address, phone, hours, categories and services",
      "Website pages AI can quote: clear service, area and FAQ pages stating your halal status, languages, hours and prices in plain sentences, with schema markup",
      "A robots and llms.txt check so AI crawlers are actually allowed to read your site, not silently blocked",
      "Review replies and a steady reviews system, because fresh, answered reviews are one of the signals assistants weigh",
      "Third-party mentions earned honestly — local directories, community listings and genuine local press angles, never fake reviews or planted mentions",
      "Monthly re-testing of the same prompts with a plain report: where you are named, where competitors still win, and what we fix next"
    ],
    "proof": "The behaviour is measured, not imagined. BrightLocal reported in February 2026 that 45% of US adults had used AI tools for local business recommendations in the previous year, up from just 6% a year earlier. SOCi's 2026 Local Discovery Index found AI use for finding local businesses rising from 9% to 52% in a year. And the gap is exactly where small businesses sit: an Indexed study in November 2026 tested 284 small businesses with 852 questions across four AI engines and found 55% were never named by any engine, while 79% of answers named only competitors. Specialist GEO agencies exist, but published pricing puts the median retainer near $6,850 a month, with local starter packages around $2,950 a month — far beyond a neighbourhood restaurant or clinic. Our sprint is $499 once, then $249 to $399 a month. The honest limits: we never guarantee that any AI assistant will recommend you — answers change from day to day — and we never fake reviews or mentions. What we do is make your facts clear, consistent and quotable everywhere the assistants look, then show you the prompt results every month.",
    "priceLabel": "$499 fix sprint + $249–$399/mo",
    "priceNote": "The one-time fix sprint is $499 — listings corrected, quotable service and FAQ pages with schema, AI-crawler check, reviews system — plus a retainer of $249 to $399 a month for monthly prompt re-testing, content and mentions. It starts with a free 3-prompt audit on WhatsApp: we show you exactly what the assistants say about your category today, before any money changes hands.",
    "process": [
      {
        "title": "Free 3-prompt audit",
        "text": "Message us on WhatsApp with your business and city. We ask ChatGPT, Gemini and Perplexity what your customers ask — best halal restaurant, Urdu-speaking dentist, and the like — and send you the screenshots, whoever gets named."
      },
      {
        "title": "The $499 fix sprint",
        "text": "We correct your listing facts everywhere, publish the service, area and FAQ pages assistants quote, add schema, open your site to AI crawlers, and start your reviews system — every claim checked with you before it goes live."
      },
      {
        "title": "Monthly prompt tests",
        "text": "Each month we re-run your ten customer prompts across the four engines and report plainly: named or not, who won instead, and the next fixes. No vanity metrics, no screenshots cherry-picked to flatter."
      }
    ],
    "faqs": [
      {
        "q": "Can you guarantee ChatGPT will recommend my business?",
        "a": "No — and be careful with anyone who says they can. AI answers change from day to day; research shows only a share of named businesses repeat when the same question is asked again. What we guarantee is the work: your facts corrected and consistent, quotable pages published, AI crawlers allowed in, mentions earned honestly, and the same ten prompts re-tested and reported every month so you see the trend, not a promise."
      },
      {
        "q": "How much does AI Answer Visibility cost?",
        "a": "The fix sprint is $499 once, then $249 to $399 a month for monitoring, content and mentions. Compare that with published GEO agency pricing — a median retainer near $6,850 a month and local starter packages around $2,950 a month. It starts with a free 3-prompt audit on WhatsApp, so you see your current position before deciding anything."
      },
      {
        "q": "We already rank well on Google. Why do we need this?",
        "a": "Because asking is replacing searching. BrightLocal found 45% of US adults used AI tools for local recommendations in a year, up from 6% the year before. A strong Google ranking does not put your name in a ChatGPT answer — consistent facts, quotable pages and mentions do. This service covers the channel your Google ranking cannot see."
      },
      {
        "q": "What exactly do you fix in the sprint?",
        "a": "Four things. Your listing facts — name, address, phone, hours, categories — made identical on Google, Yelp, Apple Maps, Bing and directories. Your website: service, area and FAQ pages that state your halal status, languages and hours in plain sentences, with schema. Your site's AI access: robots and llms.txt checked so crawlers are not blocked. And your trust signals: review replies, a reviews system and honest third-party mentions."
      },
      {
        "q": "Why does halal and language wording matter to an AI assistant?",
        "a": "Because assistants recommend from stated facts. If your certification, your Urdu or Arabic service, or your women-only hours are only in a photo, a logo or your customers' heads, the assistant cannot say them — so it recommends a competitor whose facts are written down. We write your real strengths in the plain sentences assistants quote, checked and approved by you first."
      },
      {
        "q": "How will I know it is working?",
        "a": "You get the same ten customer prompts re-tested every month across ChatGPT, Gemini, Perplexity and Google AI Mode, with screenshots and a plain count of where you are named, where competitors win, and what we fix next. One screenshot proves nothing; the monthly trend is the report."
      }
    ],
    "related": [
      "90-day-local-seo",
      "halal-local-seo",
      "gbp-fix-review-system"
    ],
    "isNew": true,
    "image": "/images/services/ai-answer-visibility-hero.jpg",
    "imageAlt": "A halal restaurant owner in an apron looking thoughtfully at his smartphone in his warm, empty restaurant in the evening",
    "imageCaption": "Your customers are asking an AI assistant where to eat tonight. The answer names three restaurants — the question is whether yours is one of them.",
    "extraImages": [
      {
        "after": "deliverables",
        "src": "/images/services/ai-answer-visibility-clinic.jpg",
        "alt": "A clinic receptionist in hijab answering the phone at a bright modern reception desk",
        "caption": "When a family asks for a clinic that speaks their language, the assistant can only name clinics that say so in plain words. We make sure yours does."
      }
    ]
  }
];

export function getService(slug: string): Service | undefined {
  return SERVICES.find((s) => s.slug === slug);
}
