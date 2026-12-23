---
title: "Content decay"
group: "Content"
order: 3
summary: "How to tell whether an older page is really losing search traffic, what the cause is, and when an update helps."
status: proven
checked: 2026-12-22
sources:
  - url: https://developers.google.com/search/docs/monitor-debug/debugging-search-traffic-drops
    quotes:
      - "Main causes for drops in organic Search traffic"
      - "self-assess your whole website overall (not just individual pages)"
      - "a misplaced noindex tag, which would depend on Google crawling the page"
      - "some changes can take effect in a few days, while others could take several months"
      - "Choose the Date filter on top of the chart and select Last 16 months."
      - "make sure it's not a drop that happens every year due to a festivity or a trend"
      - "Compare last 3 months year over year"
      - "Select Clicks Difference to order it based on pages that lost the most traffic."
      - "If your impressions remain the same but your clicks drop"
      - "we recommend avoiding making radical changes if your page is already performing well"
      - "understand if the drop was only for your website or throughout the web"
      - "you'll likely want to wait a few weeks to analyze your site in Search Console again"
      - "there's no guarantee that changes you make to your website will result in noticeable impact in search results"
  - url: https://developers.google.com/search/docs/ranking/ranking-systems-guide
    quotes:
      - "systems designed to show fresher content for queries where it would be expected"
  - url: https://developers.google.com/search/docs/fundamentals/creating-helpful-content
    quotes:
      - "Are you changing the date of pages to make them seem fresh when the content has not"
      - "removing a lot of older content primarily because you believe it will help your search rankings overall"
      - "by somehow making your site seem \"fresh?\" (No, it won't)"
  - url: https://developers.google.com/search/docs/ranking/core-updates
    quotes:
      - "Deleting content is a last resort, and only to be considered if you think the content can't be salvaged."
      - "We recommend waiting at least a full week after a core update completes before analyzing your site in Search Console."
  - url: https://developers.google.com/search/docs/appearance/publication-dates
    quotes:
      - "Google doesn't depend on a single date factor because all factors can be prone to issues."
      - "when a page was published or significantly updated"
  - url: https://developers.google.com/search/blog/2022/10/performance-data-deep-dive
    quotes:
      - "the actual anonymized queries are always omitted from the tables"
---

"Content decay" is an SEO term for a page that slowly loses search traffic. Google's guide to traffic drops does not use it or list a page's age as a cause. It names ranking updates, technical, security and spam problems, changes in demand, and site moves.[^1] So the job is to find out which of these you have before rewriting anything.

## Find the pages that are losing clicks

In Search Console's Performance report:

1. Set the date range to the last 16 months, to see whether the same dip came last year.
2. Compare the last three months year over year. This removes most seasonal swings.
3. Open the Pages table and sort by Clicks Difference.[^1]
4. Click a page that lost clicks, then open the Queries table to see which searches faded.

The report goes back only 16 months. If you want longer trends, store the data yourself through the API or bulk export.[^1] Query rows will not add up to the page's total, because rare queries are hidden for privacy.[^6]

## Read the pattern

| What changed | Likely cause | What to do |
|---|---|---|
| Clicks down, impressions steady | A weaker title or snippet than the rivals', or richer results from them[^1] | Look at the live results page, then the [title](doc:concepts/seo/meta-title-length) |
| Impressions down, position steady | Fewer people search for it | Check Google Trends, which shows whether the drop is yours alone[^1] |
| Position slightly down | Normal movement | Leave it. Google advises against radical changes to a page that performs well[^1] |
| Position far down, many queries | A ranking update or better competing pages | Compare your page honestly with the ones above it. Google also says to assess the whole site, not only the page.[^1] After a core update, wait at least a full week once it completes before judging[^4] |
| A sudden fall to near zero | A technical fault | Check [crawl errors](doc:concepts/seo/crawl-errors) first. A stray `noindex` tag causes a slower drop, because Google has to crawl the page again to see it[^1] |

[Ranking drops](doc:concepts/seo/historical-ranking-fluctuations) covers falls across a whole site.

## When freshness matters

Google has systems that favor newer content for queries where people would expect it, such as a recent event or a film that has just come out.[^2] It does not follow that every page needs regular updates. A page on prices, laws, software versions or "best of" lists goes stale. A definition may not.

Update when something on the page is wrong, missing or out of date, and change the date only then. Google lists changing dates without substantial changes as a warning sign of content made for search engines.[^3] It also estimates the date from several factors, not only the one you print.[^5]

## Do not prune by age

Removing old pages in the hope that the site will look fresher is on the same list of warning signs, and Google adds that it will not work.[^3] Google calls deletion a last resort, for content that cannot be salvaged.[^4] Merging two weak pages on one subject and redirecting the old address is usually better, since visitors and links still arrive somewhere useful.

After an update, Google suggests waiting a few weeks before you look at the numbers again. Some changes take several months to show, and it does not promise any effect.[^1] Note the date of each change, or you will not be able to connect a recovery to it.
