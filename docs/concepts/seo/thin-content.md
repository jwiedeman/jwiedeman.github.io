---
title: "Thin content"
group: "Content"
order: 1
terms: ["thin content"]
summary: "Thin means adding little, not being short. What Google's policies say, and how to choose between improving, merging and removing a page."
status: proven
checked: 2026-12-22
sources:
  - url: https://developers.google.com/search/docs/fundamentals/seo-starter-guide
    quotes:
      - "there's no magical word count target, minimum or maximum"
      - "Having duplicate content on your site is not a violation of our spam policies"
  - url: https://developers.google.com/search/docs/essentials/spam-policies
    quotes:
      - "Thin affiliation is the practice of publishing content with product affiliate links where the product descriptions and reviews are copied directly from the original merchant without any original content or added value."
      - "Not every site that participates in an affiliate program is a thin affiliate."
      - "Scaled content abuse is when many pages are generated for the primary purpose of manipulating search rankings and not helping users."
      - "no matter how it's created"
      - "Doorway abuse is when sites or pages are created to rank for specific, similar search queries."
      - "Having multiple domain names or pages targeted at specific regions or cities that funnel users to one page"
      - "Republishing content from other sites without adding any original content"
  - url: https://guidelines.raterhub.com/searchqualityevaluatorguidelines.pdf
    quotes:
      - "The page is deliberately created with so little MC that it fails to achieve any purpose"
      - "with little to no effort, little to no originality, and little to no added value for visitors to the website"
      - "Filler can artificially inflate content, creating a page that appears rich but lacks content website visitors find valuable."
      - "all lengths (e.g., short-form videos and full-length professional documentaries)"
  - url: https://developers.google.com/search/docs/appearance/ranking-systems-guide
    quotes:
      - "Announced in 2011 and given the nickname of the \"Panda,\" it evolved and became part of our core ranking systems in 2015."
      - "In March 2024, it evolved and became part of our core ranking systems"
      - "Our ranking systems are designed to work on the page level"
      - "just as having some poor site-wide signals does not mean all the content from a site will rank poorly"
  - url: https://developers.google.com/search/docs/appearance/core-updates
    quotes:
      - "Deleting content is a last resort, and only to be considered if you think the content can't be salvaged."
      - "deleting the unhelpful content can help the good content on your site perform better"
      - "it could take several months for our systems to learn and confirm"
  - url: https://developers.google.com/search/docs/fundamentals/creating-helpful-content
    quotes:
      - "Are you writing to a particular word count because you've heard or read that Google has a"
      - "Are you adding a lot of new content or removing a lot of older content primarily because you believe it will help your search rankings overall"
      - "Does the content provide original information, reporting, research, or analysis?"
  - url: https://developers.google.com/search/docs/crawling-indexing/http-network-errors
    quotes:
      - "an empty page or an error message, Search Console will show a soft 404 error"
---

Thin content is a page that gives a visitor little they could not get elsewhere. It is not the same as a short page. Google says there is no word count target, minimum or maximum,[^1] so if an audit tool flags pages under 300 words, that is the tool's rule and not Google's.

Padding does not help. The handbook for Google's quality raters calls low-effort text "filler" that makes a page look rich without giving visitors anything of value. It says high and low quality content both come in all lengths.[^3]

## What the rules cover

"Thin" is an SEO word more than a Google one. The spam policies apply it only to affiliate sites, but other policies cover what people usually mean by it.[^2]

| Policy | What it catches |
|---|---|
| Thin affiliation | Affiliate pages with descriptions and reviews copied from the merchant and nothing added. Taking part in an affiliate program is fine |
| Scaled content abuse | Many pages made mainly to manipulate rankings, whether by people, templates or [AI](doc:concepts/seo/ai-content-detection) |
| Doorway abuse | Pages for similar searches, such as one per city, that funnel people to the same place |
| Scraping | Other sites' content republished with nothing original added |

Many weak pages break none of these. They are simply not worth ranking. Repeating your own text across your site is not a spam violation either;[^1] that is [duplicate content](doc:concepts/seo/duplicate-content).

"Panda", the 2011 update that older guides warn about, has been part of the core ranking systems since 2015. The "helpful content" system joined them in March 2024.[^4] Neither is a separate system any more, so there is no Panda or helpful content penalty to look for.

## Do weak pages hurt strong ones?

To a degree. Google says ranking works mainly page by page, that site-wide signals also exist, and that some poor site-wide signals do not sink everything on a site.[^4] It also says that where whole sections were made for search engines first, deleting them can help the good content.[^5] It gives no ratio or threshold.

## Find the pages

Start from pages that get no search clicks over a year and that nobody reaches from inside the site, then read them. Ask Google's own question: does it offer original information, reporting, research or analysis?[^6]

Look hardest at pages a system made and nobody wrote: tag and author archives, empty categories, location pages with only the town name changed, and profiles with no content. A page that is nearly empty or shows an error message can also appear in Search Console as a [soft 404](doc:concepts/seo/crawl-errors#soft-404-on-a-page-that-works).[^7]

## Choose what to do

1. **Improve it** if people need the page. Add what you know first-hand: prices, photos, results, answers to questions customers ask.
2. **Merge it** if several weak pages share one subject. Redirect the old addresses. See [keyword cannibalization](doc:concepts/seo/keyword-cannibalization).
3. **Keep it out of search** with `noindex` if visitors use it but searchers would not, as with a thank-you page or a tag archive.
4. **Delete it** if it serves nobody. Google calls deletion a last resort, for content that cannot be salvaged.[^5]

Do not prune to a quota. Google lists removing lots of old content in the hope of lifting the whole site as a warning sign.[^6] After real improvements, it can take several months for the systems to register the change.[^5]
