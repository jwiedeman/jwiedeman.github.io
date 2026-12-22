---
title: "DNS health"
group: "Site health"
order: 5
summary: "What a DNS failure does to crawling and indexing, and how to find one that only Google sees."
status: proven
checked: 2026-12-22
sources:
  - url: https://developers.google.com/crawling/docs/troubleshooting/dns-network-errors
    quotes:
      - "Google treats network timeouts, connection reset, and DNS errors similarly to 5xx server errors."
      - "already indexed URLs that are unreachable will be removed from Google's index within days"
      - "crawling immediately starts slowing down"
      - "firewall rule that's blocking Google DNS queries"
      - "are blocked by any firewall rule, and that both UDP and TCP requests are allowed"
      - "Check that all your name servers are pointing to the correct IP addresses of your site."
      - "flush Google's Public DNS cache"
  - url: https://developers.google.com/crawling/docs/robots-txt/robots-txt-spec
    quotes:
      - "If a robots.txt file can't be fetched due to DNS or networking issues (such as timeouts, reset connections, or interrupted connections), Google generally stops crawling the site until the issue is resolved."
      - "Unlike 5xx and 429 errors, Google's crawlers generally don't fall back to a cached copy of the robots.txt file"
      - "A robots.txt on a subdomain is only valid for that subdomain."
  - url: https://developers.google.com/search/blog/2020/11/search-console-crawl-stats-report
    quotes:
      - "Host status details in the report let you check your site's general availability to Google in the last 90 days."
      - "For domain properties with multiple hosts, you can check the host status for each of the top hosts"
---

If Google cannot resolve your domain, it slows its crawling at once, and pages already in the index are removed within days.[^1] So treat a DNS error in Search Console as an outage. Which records a site needs is covered in [DNS records](doc:concepts/infrastructure/dns-configuration), and lookup speed in [DNS lookup time](doc:concepts/infrastructure/dns-resolution).

## Why it can stop the whole site

Google treats a DNS error much like a [5xx server error](doc:concepts/infrastructure/server-errors).[^1] There is one difference. When a robots.txt file cannot be fetched because of DNS or network trouble, Google generally stops crawling the site until that is solved, and does not fall back on a stored copy of the file as it does for 5xx errors.[^2]

Each hostname has its own robots.txt, so a broken record for `shop.example.com` can halt the shop while `www` is fine.[^2]

## Find a fault you cannot see yourself

Your own computer may work from a cached answer, or reach a name server that Google cannot.

1. Open the Crawl Stats report in Search Console and look at the host status, which covers the last 90 days. A domain property shows its top hosts separately.[^3]
2. Ask every name server, not just one. All of them must return the right address.[^1] One stale server out of four gives errors that come and go.
3. If you run your own DNS or a firewall in front of it, check that it does not block Google's addresses and accepts both UDP and TCP. Google lists a blocking firewall rule as a cause.[^1]

```bash
for ns in $(dig NS example.com +short); do
  echo "$ns"
  dig A www.example.com @"$ns" +short
done
```

If nothing, or a timeout message, follows a name server, it did not return an address.

## After the fix

Google Public DNS lets anyone flush a name from its cache, and Google suggests this to speed up a change.[^1] Then use URL Inspection in Search Console to test an important page live. Pages that dropped out have to be crawled again before they can return. [Outside monitoring](doc:concepts/infrastructure/downtime-detection) and [auto-renewal of the domain](doc:concepts/infrastructure/domain-expiry) keep it from happening twice.
