---
title: "Google News"
group: "Content"
order: 14
summary: "There is no application for Google News any more. What makes a site eligible, what a news sitemap must contain, and how Top Stories works."
status: proven
checked: 2026-12-22
sources:
  - url: https://www.seroundtable.com/google-publisher-center-add-publications-gone-37288.html
    quotes:
      - "publishers can no longer add publications to the Publisher Center"
      - "Content is automatically considered for Google News and news surfaces, as has been the case since Dec. 2019."
      - "Content from publishers that adheres to our content policies is automatically eligible for consideration in Google News and across News surfaces."
      - "based on factors like relevance, prominence, authoritativeness, freshness, location, and language"
  - url: https://www.seroundtable.com/google-news-automatically-generated-publications-39149.html
    quotes:
      - "Following our announcement in April 2024 last year"
      - "Google News is fully transitioning to automatically generated publication pages in late March 2025"
      - "Google News will no longer use RSS feeds or web locations that were submitted in Publisher Center."
      - "Some publications may not have an automatically-generated landing page."
  - url: https://www.seroundtable.com/google-publisher-center-automatically-generated-publication-pages-38893.html
    quotes:
      - "Google News will use site favicons for publisher logos, and site names for publication titles."
  - url: https://developers.google.com/search/docs/crawling-indexing/sitemaps/news-sitemap
    quotes:
      - "Only include recent URLs for articles that were created in the last two days."
      - "a sitemap may have up to 1,000 news:news tags"
      - "It must exactly match the name as it appears on your articles on news.google.com"
      - "Don't specify the time when you added the article to your sitemap."
      - "It won't cause any problems with Google Search if the file is empty."
      - "Google News crawls news sitemaps as often as it crawls the rest of your site."
      - "may enable better tracking of your content in Search in Search Console"
      - "you must use the following required tags"
  - url: https://developers.google.com/search/docs/appearance/structured-data/article
    quotes:
      - "While there's no markup requirement to be eligible for Google News"
  - url: https://developers.google.com/search/blog/2021/04/more-details-page-experience
    quotes:
      - "using the AMP format is no longer required"
      - "irrespective of its Core Web Vitals score or page experience status, will be eligible to appear in the Top Stories carousel"
  - url: https://developers.google.com/search/docs/appearance/favorites
    quotes:
      - "When a user adds your site to their favorites, your content is more likely to appear in"
      - "In AI Mode and AI Overviews, your content is more likely to appear as a supporting link"
      - "your site is included in Search generative AI features in Search Console"
      - "but the subdirectory https://www.example.com/blog isn't eligible"
      - "https://www.google.com/preferences/favorites?q=Your_Website's_URL"
  - url: https://developers.google.com/search/docs/appearance/publication-dates
    quotes:
      - "Add a user-visible date to the page and feature it prominently."
      - "Ensure that the date (and optional time and timezone) match between the equivalent user-visible and structured values."
  - url: https://developers.google.com/search/blog/2026/08/update-site-reputation-policy
    quotes:
      - "third-party content is published on a trusted website just to exploit that site's good reputation to rank higher in Search"
      - "For users inside the EEA, the impact of the manual action won't apply."
      - "it ranks independently from the rest of the site"
      - "Beginning August 30"
      - "will directly affect search results for the portion of the site affected"
---

You cannot apply to Google News. Google has considered sites automatically since December 2019, and in April 2024 it also stopped letting publishers add a publication in Publisher Center.[^1][^2] Content that follows Google's content policies is eligible for consideration automatically. Eligibility is no promise of appearing: Google ranks news by factors that include relevance, prominence, authoritativeness, freshness, location and language.[^1]

Google's help pages for publishers block automated reading, so the claims about Publisher Center come from Search Engine Roundtable, which quotes them. We have not read the content policies themselves. Read the current version before you rely on this page.

## What changed in Publisher Center

In late March 2025 Google News moved to publication pages that it generates itself. It stopped using RSS feeds and web locations submitted in Publisher Center, and pages that publishers had built by hand were due to disappear. Some publications may get no page at all.[^2] The logo now comes from your favicon and the title from your site name in Google.[^3] Guides that tell you to submit a feed or create sections in Publisher Center are out of date.

## Technical steps that help

None of these is an entry ticket.

**Article markup is optional.** Google says that there is no markup requirement for Google News, though `Article` structured data tells it more explicitly what the page is, who wrote it and what the title is.[^5]

**Show a clear date.** Put a visible publication or update date on the article, and make it match the one in your markup.[^8]

**Send a news sitemap.** It can be a separate file or an extension of your [XML sitemap](doc:concepts/seo/sitemap-issues). A separate file may make tracking in Search Console easier. The rules differ from an ordinary sitemap:[^4]

- List only articles created in the last two days, then remove them or their `news:news` tags.
- Stay within 1,000 `news:news` tags per file.
- Give each entry the publication name, language, publication date and title. The name must match the one on news.google.com exactly.
- Use the date of first publication, not the time the entry was added.

If you publish nothing for two days, the file will be empty. Search Console may warn you, but it does no harm.[^4] A news sitemap does not make Google crawl faster: Google News crawls it as often as the rest of your site.[^4]

## Top Stories in Search

Top Stories is a block in ordinary search results. Google announced in 2021 that it would no longer require AMP, and that a page would be eligible whatever its [Core Web Vitals](doc:concepts/web-performance/core-web-vitals), as long as it meets the Google News policies.[^6]

Readers can also choose you. When someone adds your site to their favorites, your articles are more likely to appear for that person in Top Stories, and as links in AI Overviews and AI Mode. Only whole domains and subdomains qualify, not a folder such as `/blog`. Google also says that the site must be included in Search generative AI features in Search Console. You can link readers to the setting at `https://www.google.com/preferences/favorites?q=example.com`.[^7]

## A risk for publishers: rented sections

If your news site hosts sections run by an outside company, check them against Google's site reputation policy. It targets third-party content published on a trusted site just to exploit that site's reputation. Since 30 August 2026 a manual action under the policy no longer applies to results shown in the European Economic Area, though Google may rank the section separately from the rest of the site there. Outside the area it still directly affects results for that section.[^9]
