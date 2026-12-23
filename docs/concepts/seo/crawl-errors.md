---
title: "Crawl errors in Search Console"
group: "Crawling and indexing"
order: 14
summary: "Which crawl and indexing errors in Search Console need work, which are normal, what Google does with the page in each case, and how to trace a failure to DNS, a firewall or the server."
status: proven
checked: 2026-12-22
sources:
  - url: https://developers.google.com/crawling/docs/troubleshooting/dns-network-errors
    quotes:
      - "Google treats network timeouts, connection reset, and DNS errors similarly to 5xx server errors."
      - "crawling immediately starts slowing down"
      - "already indexed URLs that are unreachable will be removed from Google's index within days"
      - "are not blocked by any firewall rule"
      - "firewall rule that's blocking Google DNS queries"
      - "are blocked by any firewall rule, and that both UDP and TCP requests are allowed"
      - "Check that all your name servers are pointing to the correct IP addresses of your site."
      - "flush Google's Public DNS cache"
  - url: https://developers.google.com/crawling/docs/troubleshooting/http-status-codes
    quotes:
      - "already indexed URLs are preserved in the index, but eventually dropped"
      - "proportionate to the number of individual URLs that are returning a server error."
      - "URLs that are already indexed and return a 4xx status code are removed from the index"
      - "All 4xx errors, except 429, are treated the same"
      - "By default, Google's crawlers follow up to 10 redirect hops."
  - url: https://developers.google.com/search/docs/crawling-indexing/troubleshoot-crawling-errors
    quotes:
      - "is expected and won't trigger a manual action or harm your site's overall indexing or ranking"
      - "for URLs that never existed on your site, such as mistyped links or URL-like strings"
      - "Don't redirect removed pages to your home page or serve placeholder content"
      - "If a removed URL is still listed in a sitemap, remove it"
      - "it didn't load properly for Googlebot, it was missing critical resources, or it displayed a prominent error message during rendering"
      - "An empty internal search result page."
      - "Such pages are excluded from Search."
      - "crawlers check robots.txt at every redirect hop, so if a destination URL is blocked, the original URL is also considered blocked"
      - "Googlebot can't crawl as many URLs from your site as it discovered"
      - "returning 503 or 429 for more than 2 days will cause Google to drop those URLs from the index"
      - "Googlebot will retry these URLs for about 2 days"
      - "Search Console doesn't provide a crawl history for your site that can be filtered by URL or path"
  - url: https://developers.google.com/search/blog/2020/11/search-console-crawl-stats-report
    quotes:
      - "check your site's general availability to Google in the last 90 days"
      - "broken down by response, file type of the fetched URL"
      - "For domain properties with multiple hosts, you can check the host status for each of the top hosts"
  - url: https://developers.google.com/search/docs/monitor-debug/search-console-start
    quotes:
      - "gives you an overview of all the pages Google indexed or tried to index in your website"
      - "If new issues are found by Google on your site, you'll receive an email from Search Console alerting you."
  - url: https://developers.google.com/crawling/docs/crawlers-fetchers/verify-google-requests
    quotes:
      - "Run a reverse DNS lookup on the accessing IP address from your logs"
      - "Run a forward DNS lookup on the domain name retrieved in step 1"
  - url: https://developers.google.com/crawling/docs/crawlers-fetchers/reduce-crawl-rate
    quotes:
      - "return a 500, 503, or 429 HTTP response status code instead of 200"
      - "It reduces your site's crawl rate across the whole hostname"
      - "longer than 1-2 days"
      - "You cannot request an increase in crawl rate"
  - url: https://developers.google.com/search/blog/2023/11/sc-crawl-limiter-byebye
    quotes:
      - "The crawl rate limiter tool in Search Console is being deprecated on Jan 8th, 2024."
  - url: https://developers.google.com/crawling/docs/robots-txt/robots-txt-spec
    quotes:
      - "Google generally stops crawling the site until the issue is resolved"
      - "Google's crawlers generally don't fall back to a cached copy of the robots.txt file"
      - "A robots.txt on a subdomain is only valid for that subdomain."
  - url: https://developers.google.com/search/docs/crawling-indexing/block-indexing
    quotes:
      - "the crawler will never see the noindex rule, and the page can still appear in search results"
  - url: https://developers.google.com/webmaster-tools/v1/urlInspection.index/UrlInspectionResult
    quotes:
      - "Last time this URL was crawled by Google using the primary crawler."
  - url: https://www.seroundtable.com/google-search-console-page-indexing-report-delayed-41571.html
    quotes:
      - "It is stuck at June 11, 2026, for me, and has not been updated in 14 days."
      - "almost three weeks into the delay"
      - "It is stuck again for two weeks"
  - url: https://seroundtable.com/google-downplays-importance-of-fresh-index-reporting-42381.html
    quotes:
      - "The last update was on October 16th"
      - "this is why we put dates in there"
      - "Indexing doesn't change quickly, and when it does, you see that reflected in the performance reports first."
---

Errors that affect the whole host come first, because they can remove healthy pages within days. A list of 404s, the most visible kind, is often the least urgent. Search Console also lists pages that are left out of the index for a good reason, so check first whether an entry names pages you wanted in search.

## What each error means, most urgent first

| Error | What Google does | What to do |
|---|---|---|
| DNS failure, timeout, dropped connection | Slows crawling at once. Pages it cannot reach leave the index within days[^1] | [Find the fault](#the-site-works-for-you-and-fails-for-google) |
| robots.txt cannot be reached | With a DNS or network fault, generally stops crawling the site and does not fall back on its saved copy[^9] | Fix the host. See [when the file fails to load](doc:concepts/seo/robots-txt#when-the-file-fails-to-load) |
| Server error (5xx), 429 | Slows crawling in proportion to the number of failing addresses. Keeps indexed pages for a while, then drops them[^2] | Fix the [server error](doc:concepts/infrastructure/server-errors) |
| Unauthorized (401), forbidden (403) | Treats it like a 404: the page leaves the index[^2] | On a public page, look for a login, firewall or bot filter that stops Googlebot |
| Redirect error | Gives up. By default it follows up to 10 hops[^2] | Point every old address [straight at the final one](doc:concepts/seo/redirect-chains) |
| Blocked by robots.txt | Does not read the page[^10] | Unblock it, or leave it if you meant it |
| Soft 404 | Keeps a page that looks empty or like an error out of search, although it answers 200[^3] | [Check the rendered page](#soft-404-on-a-page-that-works) |
| Not found (404) | Removes the page from the index[^2] | Nothing, if the page is meant to be gone |

[HTTP status codes](doc:concepts/seo/http-status-codes) explains the codes themselves. Pages that Google read but did not choose are covered under [index counts](doc:concepts/seo/search-console-index-differences).

## 404s you can ignore

Pages that are gone should return 404. Google says this is expected and does not harm the rest of the site. It also reports addresses that never existed, made from mistyped links or text that looked like a URL.[^3]

Act when the page was removed by mistake, has moved, or still gets visits or links, or when your own [sitemap](doc:concepts/seo/sitemap-issues) lists it. Links on your own site that point to it are a separate repair: [broken links](doc:concepts/seo/broken-links). Do not send every missing page to the home page: Google treats that as a soft 404.[^3]

## Soft 404 on a page that works

Googlebot probably saw something other than what you see. The page may have failed to load, lacked key files, or shown an error message while rendering.[^3] Open the address in the URL Inspection tool and look at the rendered page, not the source. Empty search result pages are another cause.[^3]

## "Blocked by robots.txt" on a page you never blocked

Google checks robots.txt at every step of a redirect. If the final address is blocked, the first one is reported as blocked too, even if your own rules allow it.[^3] Follow the redirect and look at the robots.txt of the last site in the chain.

The opposite mistake is also common. A page that is blocked in robots.txt and carries `noindex` can stay in search, because Google never reads the `noindex`.[^10] To remove it, allow crawling.

## The site works for you and fails for Google

Compare a live test in URL Inspection with your browser. Look for country blocks, bot challenges and firewall rules that catch Google's addresses.[^1]

For DNS, your own computer may be using a cached answer or a name server that Google cannot reach. Ask every name server, because all of them must return the right address.[^1] One stale server out of four gives errors that come and go.

```bash
for ns in $(dig NS example.com +short); do
  echo "$ns"
  dig A www.example.com @"$ns" +short
done
```

The answers should agree. If `www` is an alias, a server may print only the name it points to, which is normal. Nothing at all, or a timeout message, means that server gave no answer. If you run your own DNS, check that its firewall lets Google's queries in, over both UDP and TCP.[^1] Each hostname has its own robots.txt,[^9] so a broken record for `shop.example.com` can halt the shop while `www` is fine. After the repair, flush the name from Google Public DNS, which Google suggests to speed up the change.[^1] [DNS records](doc:concepts/infrastructure/dns-configuration) covers what each record should hold.

## Where to look

**The Crawl Stats report** answers "is it the whole host?". It shows availability over the last 90 days, splits requests by response and file type, and lists the top hosts of a domain property separately.[^4]

**The Page indexing report** answers "which pages?". It covers the pages Google indexed or tried to index.[^5]

**Server logs** answer "what happened to this page?". Search Console has no crawl history you can filter by address.[^3] If DNS failed or the CDN refused the request, though, your own server never saw it, so check the CDN's log as well.

Anyone can put "Googlebot" in a user agent. Look up the host name for the IP address, check that it belongs to Google, then look up that name and see that it returns the same address.[^6]

```bash
host 66.249.66.1
host crawl-66-249-66-1.googlebot.com
```

## Check the date before you check the site

The Page indexing report can lag by weeks. The trade site Search Engine Roundtable logged it stuck at 11 June 2026 for more than two weeks, and stuck again in July.[^12] A site owner reported another freeze from 16 October. Google's John Mueller replied that indexing changes slowly, and that real changes show in the performance reports first.[^13] [Indexing anomalies](doc:concepts/seo/google-indexing-anomalies) lists other faults in this report.

So when the report looks bad, or does not improve after a fix, read its date. Then inspect one affected address, which shows when Google last crawled it.[^11] If that was before your fix, wait. Also check whether clicks to those pages actually fell.

Search Console emails you when it finds new issues.[^5]

## When crawling itself causes the errors

"Hostload exceeded" in URL Inspection means Google has more addresses to fetch than your server can take.[^3] Reduce the surplus addresses or add capacity.

If Googlebot is overloading the server, return 500, 503 or 429 for a short time, a day or two at most. It lowers crawling on the whole host, including pages that work.[^7] Google retries for about two days, and addresses that keep failing after that risk being dropped.[^3] The setting in Search Console that used to limit the rate was retired in January 2024.[^8] You can file a request for less crawling, but not for more.[^7]
