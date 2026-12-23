---
title: "Backlinks"
group: "Links"
order: 6
summary: "What backlinks still do in Google, where to see yours, what third-party scores mean, and which findings deserve action."
status: proven
checked: 2026-12-22
sources:
  - url: https://developers.google.com/search/docs/appearance/ranking-systems-guide
    quotes:
      - "it continues to be part of our core ranking systems"
      - "which might be most helpful in response to a query"
  - url: https://developers.google.com/search/docs/fundamentals/how-search-works
    quotes:
      - "Other pages are discovered when Google extracts a link from a known page to a new page"
  - url: https://developers.google.com/search/docs/crawling-indexing/site-move-with-url-changes
    quotes:
      - "A list of sites linking to your old URLs. You can find the links to your site in Search Console."
      - "Consider prioritizing your efforts by the number of inbound visits for each link."
  - url: https://blogs.bing.com/webmaster/september-2023/Bing-Webmaster-Tools-to-Remove-Disavow-Links-Feature-in-October-2023
    quotes:
      - "displays inbound links data not only for your site, but also for any website"
  - url: https://moz.com/learn/seo/domain-authority
    quotes:
      - "Domain Authority is not a Google ranking factor and has no effect on the SERPs."
      - "The score ranges from 1 to 100"
  - url: https://help.ahrefs.com/en/articles/1409408-what-is-domain-rating-dr
    quotes:
      - "shows the strength of a website's backlink profile compared to the others in our database on a 100-point scale"
      - "Most likely, other websites gained a lot of backlinks."
  - url: https://developers.google.com/search/docs/essentials/spam-policies
    quotes:
      - "human review that can result in a manual action"
      - "Buying or selling links for ranking purposes"
      - "Excessive link exchanges"
      - "Keyword-rich, hidden, or low-quality links embedded in widgets"
      - "Requiring a link as part of a Terms of Service, contract, or similar arrangement without allowing a third-party content owner the choice of qualifying the outbound link"
  - url: https://developers.google.com/search/blog/2022/12/december-22-link-spam-update
    quotes:
      - "it can now detect both sites buying links, and sites used for the purpose of passing outgoing links"
      - "any credit passed by these unnatural links are lost"
  - url: https://www.seo-kreativ.de/en/blog/google-disavow-tool/
    quotes:
      - "This report isn’t a comprehensive list of every link on your site. It shows a sample of internal and external links"
---

Backlinks are links from other sites to yours. Google uses them to discover pages,[^2] and to judge what pages are about and which might be most helpful. PageRank, in a much changed form, is still among its core ranking systems.[^1]

Google's guide to its ranking systems gives no weight or rank for links,[^1] so treat claims such as "a top three factor" as opinion.

## See who links to you

| Source | Shows | Good for |
|---|---|---|
| Google Search Console | A sample of the links to your own verified site,[^3] not all of them[^9] | Links that Google itself has seen |
| Bing Webmaster Tools | Links to your site, and to any other website[^4] | A free look at a competitor |
| Ahrefs, Moz, Semrush and others | Links found by that company's own crawler | History, filters and larger comparisons |

Expect the lists to differ, because each comes from a different crawl. A link that is missing from one tool was not necessarily removed. Compare a tool only with itself over time.

## What the scores mean

Domain Authority is Moz's score from 1 to 100. Moz itself says that it is not a Google ranking factor and has no effect on search results.[^5] Domain Rating is Ahrefs' version, which places a site's backlinks on a 100-point scale relative to the others in its database.[^6]

Both are relative. Your score can drop although you lost no links, because other sites gained some.[^6] Use them to sort a long list, not as a goal or as something to report to a client as progress.

## Questions worth an hour

**Which linked pages are dead?** Take the pages with the most backlinks and check their status. Redirect the ones that moved or have a close replacement. This is usually the best return in the whole exercise, since the links exist already. [Broken links](doc:concepts/seo/broken-links) explains when a redirect is right.

**Which of your pages earn links?** They show what others find worth citing. Make more of that, and link from it to the pages that sell.

**Who links to several competitors but not to you?** Trade directories, suppliers, local press and round-up articles are realistic to contact. A link that sends visitors is worth having whatever it does for ranking.

**Which links use an old address or name?** Ask the owner to update them. Google suggests ordering that work by the visits each link brings.[^3]

## Links that can cost you

Google's spam policies name buying or selling links for ranking, excessive exchanges, keyword-rich links in widgets, and contracts that require a link without letting the other site qualify it.[^7] Its SpamBrain system looks for sites that buy links and for sites that exist to pass them, and removes the credit.[^8] Paying for links therefore often buys nothing, and at worst brings a manual action.[^7]

Strange links that you did not create are a different matter, and rarely need any work. See [disavowing links](doc:concepts/seo/toxic-links-disavow).
