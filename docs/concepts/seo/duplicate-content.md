---
title: "Duplicate content"
group: "Crawling and indexing"
order: 8
terms: ["duplicate content"]
summary: "Why there is no penalty for ordinary duplicates, what they do cost, and what to do about copies on your own site and on other people's."
status: proven
checked: 2026-12-22
sources:
  - url: https://developers.google.com/search/docs/fundamentals/seo-starter-guide
    quotes:
      - "It's inefficient, but it's not something that will cause a manual action. Copying others' content, however, is a different story."
      - "Having duplicate content on your site is not a violation of our spam policies"
      - "search engines can generally figure this out for you on their own most of the time"
  - url: https://developers.google.com/search/docs/crawling-indexing/canonicalization
    quotes:
      - "it clusters them together"
      - "duplicates are crawled less frequently"
      - "Different language versions of a single page are considered duplicates only if the primary content is in the same language"
      - "Accidental variants: for example, the demo version of the site is accidentally left"
  - url: https://blogs.bing.com/webmaster/December-2025/Does-Duplicate-Content-Hurt-SEO-and-AI-Search-Visibility
    quotes:
      - "Duplicate content doesn't trigger search penalties on its own"
      - "Ask partners to add a canonical tag pointing to your original URL when agreements allow"
      - "LLMs group near-duplicate URLs into a single cluster and then choose one page to represent the set"
      - "the model may select a version that is outdated"
      - "signals such as clicks, links, impressions, and engagement are often diluted"
      - "Staging or archive pages that are publicly accessible"
      - "too many pages with identical titles"
  - url: https://developers.google.com/search/docs/crawling-indexing/canonicalization-troubleshooting
    quotes:
      - "The canonical link element is not recommended for those who want to avoid duplication by syndication partners"
      - "The most effective solution is for partners to block indexing of your content."
      - "filing a request under the Digital Millennium Copyright Act"
      - "Pages will generally split out faster if the difference between the new content and the other clustered pages is clear and significant."
      - "you won't be able to see any of the traffic for your duplicate page"
  - url: https://developers.google.com/search/blog/2022/03/url-parameters-tool-deprecated
    quotes:
      - "we're deprecating the URL Parameters tool in 1 month"
      - "Google's crawlers will learn how to deal with URL parameters automatically"
  - url: https://developers.google.com/search/docs/specialty/ecommerce/pagination-and-incremental-page-loading
    quotes:
      - "Google no longer uses these tags"
  - url: https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls
    quotes:
      - "Don't use the robots.txt file for canonicalization purposes."
---

Duplicate content is the same or nearly the same content at more than one address. On your own site it brings no penalty. Google calls it inefficient but not a cause for manual action; copying other people's content is a different matter.[^1] Bing says the same about penalties.[^3]

## What duplicates cost

Google groups pages whose main content matches, picks one as canonical, and crawls the others less often.[^2] The cost is loss of control: the version shown may not be the one you would have chosen. If the chosen page is on a site you do not own, you cannot see the traffic at all.[^4]

Bing sees a second cost: clicks and links are split among the copies, which weakens each of them. Its team also says language models group near-duplicates in the same way and pick one page to represent the set, which may be an outdated one.[^3]

## Find copies you did not mean to make

Request variants of one address and see which answer 200 instead of redirecting:

```bash
for u in http://example.com/shoes https://example.com/shoes \
         https://www.example.com/shoes https://www.example.com/shoes/ \
         https://www.example.com/Shoes "https://www.example.com/shoes?ref=x"; do
  curl -s -o /dev/null -w "%{http_code} %{redirect_url} $u\n" "$u"
done
```

Look as well for staging copies open to crawlers, a cause both Google[^2] and Bing name. Bing Webmaster Tools can flag large numbers of identical titles under Recommendations.[^3]

## Pick the fix by who needs the copy

| Situation | Fix |
|---|---|
| Nobody needs the second address (HTTP, `www`, trailing slash, old path) | Permanent [redirect](doc:concepts/seo/redirect-chains) |
| Visitors need it (sorting, tracking parameters, print view) | [Canonical tag](doc:concepts/seo/canonical-issues) to the main version |
| Filters create thousands of combinations | [Faceted navigation](doc:concepts/seo/faceted-navigation-seo) |
| Same language, different countries | [hreflang](doc:concepts/seo/hreflang-issues). Real translations are not duplicates; pages where only the header and footer are translated are[^2] |
| Several thin pages on one subject | Merge them into one and redirect the rest |
| Staging site | Password |

Do not use robots.txt for this.[^7] Google cannot read a blocked copy, so it cannot tell that it is one.

Two old remedies are gone. Google retired Search Console's URL Parameters tool in 2022 and handles parameters by itself.[^5] It also no longer uses `rel="next"` and `rel="prev"`.[^6]

## Copies on other sites

**Partners who republish your articles.** The two engines disagree. Bing advises a canonical tag on the partner's copy pointing to your original.[^3] Google does not recommend that, because the partner's page is often very different, and says the partner should block the copy from being indexed.[^4] A `noindex` on the partner's copy satisfies Google's advice, so agree on it in the contract before the first article goes out.

**Manufacturer descriptions.** If a shop's product page has the same text as every other seller's, a tag cannot help. Add what the others lack: measurements, photos, answers to questions customers ask.

**Copies made without permission.** Ask the site's host to remove them, or file a copyright removal request with Google.[^4]

## After the fix

Pages wrongly grouped as duplicates separate faster when the difference between them is clear and significant.[^4] Changing a few words in the introduction is unlikely to be enough.
