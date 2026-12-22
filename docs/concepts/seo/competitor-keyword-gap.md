---
title: "Competitor keyword gaps"
group: "Content"
order: 8
summary: "How the keyword gap reports in Ahrefs and Semrush work, what their labels mean, and why the numbers are only estimates."
status: proven
checked: 2026-12-22
sources:
  - url: https://help.ahrefs.com/en/articles/9025740-how-to-use-content-gap-to-find-keyword-ideas-from-competitor-websites
    quotes:
      - "Content gap can be found as one of the tools under Competitive Analysis in the top navbar"
      - "You can enter up to 10 competitors to compare against."
      - "Click on “Show keyword opportunities” to generate the Compare Gap report."
      - "select “Exact URL” in the scope"
      - "Make sure you have the Keywords option selected."
  - url: https://www.semrush.com/knowledge-base/en/articles/18178505-keyword-gap
    quotes:
      - "between up to five domains"
      - "Missing: keywords where all of your competitors have rankings but your site"
      - "Weak: keywords where you have a ranking but it is lower than all of your competitors’ rankings."
      - "Untapped: keywords in which you don’t have a ranking but one of your competitors does."
      - "an organic ranking within the top 100 results on Google"
      - "available with a Guru or Business SEO Toolkit subscription only"
  - url: https://ahrefs.com/keyword-difficulty
    quotes:
      - "look at the number of referring domains the top 10 ranking pages have"
      - "Keyword Difficulty doesn't take into account any on-page factors."
  - url: https://help.ahrefs.com/en/articles/1863206-how-is-keyword-difficulty-calculated-in-ahrefs
    quotes:
      - "We estimate the search traffic your target gets from each of those keywords based on its ranking position, monthly search volume, and our estimated CTR for that position."
      - "The number that Ahrefs shows is an estimate, not the actual search traffic data of a website."
  - url: https://developers.google.com/search/docs/fundamentals/third-party-seo
    quotes:
      - "Third-party tools don't have access to our internal ranking data."
  - url: https://developers.google.com/search/docs/fundamentals/ai-optimization-guide
    quotes:
      - "it might be tempting to create separate content for every possible variation of how people might search"
      - "This means you don't have to worry that you don't have enough \"long-tail\" keywords"
      - "a high quantity of pages doesn't make a website higher quality or more relevant to users"
      - "even when there is no exact match between the query and the page's primary content"
  - url: https://ahrefs.com/blog/content-gap/
    quotes:
      - "start by excluding mentions of your competitor’s brand name(s) in the keyword filter"
      - "adjusting the competitors’ positions to display at least two sites ranking in the top 10"
  - url: https://developers.google.com/search/docs/monitor-debug/search-console-start
    quotes:
      - "Verify site ownership. Get access to all of the information Search Console makes available."
---

A keyword gap report lists searches where a competitor ranks and you do not. It needs a third-party tool, because Search Console shows its data only to verified owners of a site.[^8] For gaps you can find in your own data, see [content gaps](doc:concepts/seo/content-gap-analysis).

## Run the report

**Ahrefs:** open Competitive Analysis, keep Keywords selected, enter your domain and up to 10 competitors, then click "Show keyword opportunities". To compare one page with another, set the scope to Exact URL.[^1]

**Semrush:** Keyword Gap compares up to five domains, yours included. Comparing subdomains, subfolders or single URLs takes a Guru or Business SEO Toolkit subscription. An organic keyword counts if the domain ranks anywhere in the top 100 results.[^2]

The Semrush labels are easy to mix up:

| Label | Meaning[^2] |
|---|---|
| Missing | Every competitor ranks, you do not |
| Untapped | At least one competitor ranks, you do not |
| Weak | You rank, but below every competitor |

Missing gets stricter with each competitor you add, so a short list may only mean that you entered an unrelated site. Compare sites that sell or explain the same thing as you. A marketplace or a news site ranks for so much that most of its list will not concern you.

## Cut the list down

Ahrefs suggests removing competitors' brand names first, then keeping keywords where at least two of the sites rank in the top 10.[^7] After that the useful filter is your own judgment: would someone who searches this ever need what you offer? Then look at the live results. If they are all shops and you have an article, the [search intent](doc:concepts/seo/search-intent-matching) does not fit.

Check whether you already have a page on the subject. If you do, improve it. A second page may only [compete with the first](doc:concepts/seo/keyword-cannibalization).

## How far to trust the numbers

- **Traffic is modeled.** Ahrefs works it out from ranking position, search volume and an estimated click rate, and says that the result is not a site's actual traffic.[^4]
- **Difficulty is about links.** Ahrefs' Keyword Difficulty counts the domains that link to the top 10 pages. It ignores everything on the page.[^3] A low score does not mean that a weak page will rank.
- **None of it comes from Google's ranking systems.** Google says that third-party tools have no access to its internal ranking data.[^5]

## Do not write a page per keyword

A gap export tempts you to assign one page to each row. Google says that its systems can match a page to a search without the exact words, that you need not cover every long-tail variation, and that more pages do not make a site better.[^6] Group the rows by the question behind them and write one good page for each group.
