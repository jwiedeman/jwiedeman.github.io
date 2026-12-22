---
title: "Crawl errors"
group: "Crawling and indexing"
order: 14
summary: "Which failed fetches need action, how fast each kind costs you pages, and how to trace one to its cause."
status: proven
checked: 2026-12-22
sources:
  - url: https://developers.google.com/crawling/docs/troubleshooting/dns-network-errors
    quotes:
      - "Google treats network timeouts, connection reset, and DNS errors similarly to 5xx server errors."
      - "already indexed URLs that are unreachable will be removed from Google's index within days"
      - "Make sure that Google IP addresses are not blocked by any firewall rule."
      - "both UDP and TCP requests are allowed"
  - url: https://developers.google.com/crawling/docs/troubleshooting/http-status-codes
    quotes:
      - "already indexed URLs are preserved in the index, but eventually dropped"
      - "Google decreases the crawl rate for the site."
      - "URLs that are already indexed and return a 4xx status code are removed from the index"
  - url: https://developers.google.com/search/docs/crawling-indexing/troubleshoot-crawling-errors
    quotes:
      - "is expected and won't trigger a manual action or harm your site's overall indexing or ranking"
      - "You might see 404 errors in Search Console for URLs that never existed on your site"
      - "crawlers check robots.txt at every redirect hop, so if a destination URL is blocked, the original URL is also considered blocked"
      - "Googlebot can't crawl as many URLs from your site as it discovered"
      - "returning 503 or 429 for more than 2 days will cause Google to drop those URLs from the index"
      - "your page references many resources that can't be loaded"
      - "Googlebot will retry these URLs for about 2 days"
      - "Search Console doesn't provide a crawl history for your site that can be filtered by URL or path"
  - url: https://developers.google.com/search/blog/2020/11/search-console-crawl-stats-report
    quotes:
      - "check your site's general availability to Google in the last 90 days"
      - "broken down by response, file type of the fetched URL"
  - url: https://developers.google.com/search/docs/monitor-debug/search-console-start
    quotes:
      - "shows which pages have errors, warnings, or are excluded from Search"
  - url: https://developers.google.com/crawling/docs/crawlers-fetchers/verify-google-requests
    quotes:
      - "Run a reverse DNS lookup on the accessing IP address from your logs"
      - "Run a forward DNS lookup on the domain name retrieved in step 1"
      - "This is useful if you're concerned that spammers"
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
---

A crawl error is a failed attempt by a search engine to fetch an address. Errors that affect the whole host come first, because they can remove healthy pages within days. A list of 404s, the most visible kind, is often the least urgent. For what each status code does, see [HTTP status codes](doc:concepts/seo/http-status-codes).

## Order of urgency

1. **DNS failures, timeouts and dropped connections.** Google treats them like server errors: crawling slows at once, and pages it cannot reach leave the index within days.[^1]
2. **robots.txt cannot be reached.** With a DNS or network fault, Google generally stops crawling the site and does not fall back on its saved copy.[^9] See [when the file fails to load](doc:concepts/seo/robots-txt#when-the-file-fails-to-load).
3. **5xx and 429.** Crawling slows for the site. Pages stay indexed for a while and are then dropped.[^2]
4. **401 and 403 on public pages.** Google removes such pages from the index, as it does with a 404.[^2] The cause is often a firewall or bot filter that blocks Googlebot while letting your browser through.
5. **[Redirect loops and long chains](doc:concepts/seo/redirect-chains).**
6. **404s.** Pages that are gone should return 404. Google says this is expected and does not harm the rest of the site, and that it also reports addresses that never existed.[^3]

Act on a 404 only if the page was removed by mistake, has moved, or still gets visits or links. Links on your own site that point to it are a separate repair: [broken links](doc:concepts/seo/broken-links).

## Where to look

**Search Console's Crawl Stats report** answers "is it the whole host?". It shows availability over the last 90 days and splits requests by response and file type.[^4]

**The Page indexing report** answers "which pages?". It shows which addresses have errors or are left out of search.[^5]

**Server logs** answer "what happened to this page?". Search Console has no crawl history you can filter by address.[^3] Logs have a blind spot, though: if DNS failed or the CDN refused the request, your own server never saw it. Check the CDN's log as well.

Anyone can put "Googlebot" in a user agent, so confirm the visitor before drawing conclusions. Look up the host name for the IP address, check that it belongs to Google, then look up that name and see that it returns the same address.[^6]

```bash
host 66.249.66.1
host crawl-66-249-66-1.googlebot.com
```

## Errors with a hidden cause

**The page works for you and fails for Google.** Compare a live test in URL Inspection with your browser. Look for country blocks, bot challenges and firewall rules that catch Google's IP ranges. DNS servers must accept queries over both UDP and TCP.[^1]

**"Blocked by robots.txt" on a page you allow.** Google checks robots.txt at each step of a redirect. If the final address is blocked, the first is reported as blocked.[^3]

**"Hostload exceeded" in URL Inspection.** Google has more addresses to fetch than your server can take.[^3] Reduce the surplus addresses or add capacity.

**Soft 404 on a real page.** Google saw an error page or an empty one behind a 200. The cause can be scripts and other files it could not load,[^3] so check the rendered page, not the source.

## When crawling itself causes the errors

If Googlebot is overloading the server, return 500, 503 or 429 for a short time, a day or two at most. It lowers crawling on the whole host, including pages that work.[^7] Google retries for about two days, and addresses that keep failing after that risk being dropped.[^3] The setting in Search Console that used to limit the rate was retired in January 2024.[^8] You can file a request for less crawling, but not for more.[^7]
