---
title: "Broken links"
group: "Links"
order: 4
summary: "Whether broken links hurt search rankings, which ones to fix first, and when to redirect, restore or leave a 404."
status: proven
checked: 2026-12-30
sources:
  - url: https://developers.google.com/search/docs/crawling-indexing/troubleshoot-crawling-errors
    quotes:
      - "is expected and won't trigger a manual action or harm your site's overall indexing or ranking"
      - "already-crawled 404 URLs in Search Console don't meaningfully consume crawl budget"
      - "You might see 404 errors in Search Console for URLs that never existed on your site"
      - "can confuse users and search engines, and Google treats these as soft 404 errors"
      - "Only redirect when you have an equivalent replacement page"
      - "Blocking 404 URLs in robots.txt prevents Google from seeing the status code."
      - "Returning a 410 status code generally leads to less frequent crawling (for indexing, Google treats 404 and 410 status codes the same)."
      - "make sure the server returns a 404 HTTP status code"
      - "Consider adding a search box and links to your most popular articles or categories"
  - url: https://www.pewresearch.org/data-labs/2024/05/17/when-online-content-disappears/
    quotes:
      - "A quarter of all webpages that existed at one point between 2013 and 2023 are no longer accessible, as of October 2023."
      - "23% of news webpages contain at least one broken link, as do 21% of webpages from government sites."
  - url: https://github.com/lycheeverse/lychee
    quotes:
      - "lychee is a fast, asynchronous link checker which detects broken URLs and mail addresses in local files and websites."
      - "A GitHub Action that runs lychee is available"
  - url: https://www.rfc-editor.org/rfc/rfc9110.html
    quotes:
      - "A 404 status code does not indicate whether this lack of representation is temporary or permanent"
      - "server and that this condition is likely to be permanent"
  - url: https://developers.google.com/search/blog/2011/05/do-404s-hurt-my-site
    quotes:
      - "Instead of returning a 404, you could 301 redirect the misspelled URL to the correct URL and capture the intended traffic from that link."
  - url: https://developers.google.com/search/blog/2015/05/announcing-google-search-console-new
    quotes:
      - "Announcing Google Search Console - the new Webmaster Tools"
---

A 404 for a page that no longer exists is normal. Google says that it does not harm the site's overall indexing or ranking, and that known 404 URLs do not meaningfully use up crawl budget.[^1] Broken links are worth fixing because people hit them, and because a link to a dead page no longer supports the page it was meant for.

## Fix these first

1. **Broken links in menus, footers and templates.** One edit repairs every page.
2. **Broken links on pages that sell**, and in checkout, help and sign-up.
3. **Your deleted or moved pages that other sites still link to.** The visitors are already on their way.
4. **Broken links to other sites** in your articles.

Leave the rest. Search Console also lists addresses that never existed on your site, such as mistyped links. Google says you can generally ignore those.[^1]

## Choose the right repair

| Situation | Do |
|---|---|
| Your link has a typo or an old address | Correct the link itself. Do not add a redirect to cover it |
| The page moved | Redirect the old address permanently, then update your own links |
| The page was deleted by mistake | Restore it at the same address |
| The page is gone, and a close equivalent exists | Redirect to that equivalent |
| The page is gone, with nothing similar | Return 404 or 410, and remove the links to it |
| Another site misspells your address | Redirect the misspelling if it brings visitors[^5] |

**Do not send every dead address to the home page.** Google treats a redirect to an unrelated page as a soft 404, so nothing is gained, and the visitor is left wondering what happened.[^1]

A 404 does not say whether the page may come back; 410 means that it is probably gone for good.[^4] Google handles the two the same for indexing, though 410 generally leads to fewer repeat visits from its crawler.[^1] Do not block dead addresses in robots.txt, because Google then cannot see that they are gone.[^1]

## Find them

To find the broken links that you publish, crawl your own site. Google Search Console, once called Webmaster Tools,[^6] does not do that job: its Page indexing report shows the dead addresses that Google has found. Your server logs show the ones that visitors and bots request.

For a static site or a documentation repository, check links on each change. The open-source checker lychee reads local files and websites, and has a GitHub Action.[^3] Expect false alarms: some sites refuse automated requests, so open a "broken" external link in a browser before you remove it.

External links need a recurring check, because they break without any change on your side. Pew Research Center found that a quarter of the pages that existed at some point from 2013 to 2023 were gone by October 2023. It also found at least one broken link on 23% of news pages and 21% of government pages.[^2] For a source you depend on, link to an archived copy or cite the title and date, so that a reader can still find it.

## Make the 404 page useful

Say plainly that the page was not found, keep the normal menu, and offer a search box and links to popular sections. Check that the server really answers with status 404:[^1]

```sh
curl -s -o /dev/null -w '%{http_code}\n' https://example.com/no-such-page
```

If this prints 200, every mistyped address looks like a real page. Single-page apps often have this fault, because the server returns the same file for every path.
