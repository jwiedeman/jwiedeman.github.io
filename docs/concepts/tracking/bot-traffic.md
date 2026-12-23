---
title: "Bot traffic"
group: "When data is missing or wrong"
order: 13
summary: "Which bots reach your analytics, how each tool filters them, and how to recognize and remove the ones that get through."
status: proven
checked: 2026-12-22
sources:
  - url: https://blog.cloudflare.com/radar-2026-year-in-review/
    quotes:
      - "60% of requests for HTML content on Cloudflare’s network came from bots"
  - url: https://vercel.com/blog/the-rise-of-the-ai-crawler
    quotes:
      - "none of the major AI crawlers currently render JavaScript"
      - "Blog 17 Dec 2024"
      - "Googlebot's infrastructure, enabling full JavaScript rendering"
      - "Perplexity (PerplexityBot)"
      - "AppleBot renders JavaScript through a browser-based crawler, similar to Googlebot."
  - url: https://plausible.io/docs/bot-traffic-filtering
    quotes:
      - "we saw 18x more pageviews in server logs than in Plausible"
      - "GA4 recorded all of them as legitimate traffic."
      - "We block known bots and crawlers by their User-Agent header"
      - "browsers that report being controlled by automation tools such as Selenium or Playwright"
      - "approximately 40,800 known data center IP ranges"
      - "They don't run JavaScript, so they never load our script."
      - "can occasionally result in some of these visits not being recorded"
  - url: https://arxiv.org/html/2605.01247v1
    quotes:
      - "AI browsing agents typically operate using real browsers and perform everyday tasks, making them difficult to detect"
      - "FP-Agent detects all seven AI browsing agents, whereas Cloudflare detects only one"
  - url: https://www.humansecurity.com/ai-agent/chatgpt-atlas/
    quotes:
      - "The default user agent matches Chrome on macOS, with no “Atlas” token"
  - url: https://experienceleague.adobe.com/en/docs/analytics/admin/admin-tools/manage-report-suites/edit-report-suite/report-suite-general/bot-removal/bot-rules
    quotes:
      - "Select Enable IAB Bot Filtering Rules to remove bots in IAB’s (International Advertising Bureau’s) International Spiders & Bots List"
      - "Edit Settings > General > Bot Rules"
      - "Hits marked as bots are billed as server calls."
      - "Bot traffic data is stored in a separate repository for display in the Bots and Bot Pages reports."
  - url: https://matomo.org/faq/new-to-piwik/faq_63/
    quotes:
      - "By default, Matomo excludes requests from visitor analytics that are identified as bots or crawlers."
      - "The parameter tells Matomo to record tracking requests that have been identified as bots instead of excluding them."
  - url: https://developers.google.com/search/docs/crawling-indexing/verifying-googlebot
    quotes:
      - "spammers or other troublemakers are accessing your site while claiming to be from Google"
      - "Run a reverse DNS lookup on the accessing IP address from your logs"
      - "to the lists of Google crawlers' and fetchers' IP ranges"
  - url: https://www.rfc-editor.org/rfc/rfc9309.html
    quotes:
      - "These rules are not a form of access authorization."
  - url: https://thyngster.com/?p=4548
    quotes:
      - "crawling websites and making a lost of the Measurement IDs"
      - "there's no way to stop this spam"
  - url: https://stape.io/tag/google-analytics-spam/
    quotes:
      - "An automated script sends false data to GA accounts using measurement protocol."
  - url: https://help.mediavine.com/filtering-out-known-bot-traffic
    quotes:
      - "GA4 automatically excludes traffic from known bots and spiders. Known bot traffic is identified via Google research, as well as a list maintained by the Interactive Advertising Bureau (IAB)."
---

Many bots never appear in web analytics, because they do not run the tracking script. The ones that do run it look like people, and those are the ones to hunt.

## Why the server log and the reports disagree

In 2026, 60% of requests for HTML pages on Cloudflare's network came from bots.[^1] That is a figure for servers, not for analytics. A study by Vercel and MERJ, published in December 2024, found that none of the major AI crawlers ran JavaScript, including those of OpenAI, Anthropic, Meta and Perplexity; Googlebot and Applebot did.[^2] In 2026 Plausible still says the same of the crawlers from OpenAI, Anthropic and Perplexity.[^3] A crawler that only downloads the page never starts a tag. Plausible, comparing its own reports with a server log, saw 18 times more page views in the log.[^3]

So a log with far more traffic than your reports is normal, and is no proof that [data is missing](doc:concepts/tracking/events-not-firing#size-the-gap).

## Bots that do get counted

- **Browser automation.** Scrapers, uptime checks and test scripts that drive a real browser run every tag on the page. Plausible sent three kinds of simulated bot traffic to its own product and to GA4, and reports that GA4 recorded all three.[^3] Plausible sells a competing product, so repeat the test yourself if the answer matters.
- **AI agents.** They use real browsers to shop or book for someone, which makes them hard to detect. In a 2026 study, Cloudflare's bot detection caught one of seven.[^4] ChatGPT's Atlas browser identifies itself as ordinary Chrome, according to the security company HUMAN.[^5] Whether such a visit is unwanted is a business question: it may end in an order.
- **Fake hits.** A script sends events straight to Google Analytics,[^11] using a measurement ID collected from your pages.[^10] No visit takes place, so blocking visitors to your site does not help.

## What each tool filters

| Tool | Filter |
|---|---|
| Google Analytics | Known bots, found through Google's own research and the IAB's list, automatically, according to the ad network Mediavine, which cites Google.[^12] See also [filter traffic](doc:google-analytics/setup/filter-traffic#bots) |
| Adobe Analytics | The IAB's list, if **Enable IAB Bot Filtering Rules** is selected under **Edit Settings → General → Bot Rules**, plus your own rules by user agent or IP address. Removed hits stay visible in the Bots reports and are still billed[^6] |
| Matomo | Requests identified as bots, by default. Adding `bots=1` to the request records them[^7] |
| Plausible | Automated browsers that admit to it, known user agents, about 40,800 data center address ranges, and traffic patterns. Some real visitors on VPNs are lost too[^3] |

Lists catch bots that admit to being bots, or that come from known addresses. A scraper that runs a normal browser on a home connection passes them all.

## Recognize it

Bots usually show up as a jump that touches one slice of the data. Break the days of the jump down by city, browser version, screen size, landing page and source. A real campaign spreads over many values. A bot tends to sit in one combination, with almost no engagement and no sales.

Then look at the server or CDN log for the same hours. If the visits are there, note the address range and user agent, which you can block. If they are missing, the hits were fake and only a filter in the analytics tool will help.

## Remove it

1. **Exclude it in reports first.** A segment is reversible. A filter that drops data on arrival is not, so use one only for a pattern you are sure of.
2. **Block at the edge.** A firewall rule or bot management at your CDN stops the visit before any tag runs, in every tool at once. Do not block by the name "Googlebot" alone, as anyone can claim it. Google explains how to check a visitor by [reverse DNS or its published address ranges](https://developers.google.com/search/docs/crawling-indexing/verifying-googlebot).[^8]
3. **Protect the forms.** Fake leads do more harm than fake page views if an ad platform bids on them. Check the submission on the server, and send the conversion only after it passes.

`robots.txt` does none of this. It is a request to crawlers, not access control.[^9]
