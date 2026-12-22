---
title: "DNS lookup time"
group: "Domains and certificates"
order: 2
summary: "What DNS lookups cost a page, how to measure them, and the few things that make them faster."
status: proven
checked: 2026-12-22
sources:
  - url: https://developers.google.com/speed/public-dns/docs/performance
    quotes:
      - "we have observed an average resolution time of 130 ms for name servers that respond"
      - "the actual average end-to-end resolution time is 300-400 ms"
      - "the cache miss factor is the most dominant cause of DNS latency"
      - "The trend towards lower DNS TTL values means that resolutions need more"
  - url: https://developer.chrome.com/docs/devtools/network/reference
    quotes:
      - "DNS lookup. The browser is resolving the request's IP address. Shown only when a new DNS lookup is needed."
  - url: https://developer.mozilla.org/en-US/docs/Web/API/PerformanceResourceTiming/domainLookupStart
    quotes:
      - "0 if the resource is a cross-origin request and no Timing-Allow-Origin HTTP response header is used."
      - "can be used to measure how long it takes for the DNS lookup to happen"
  - url: https://developer.mozilla.org/en-US/docs/Web/Performance/Guides/dns-prefetch
    quotes:
      - "dns-prefetch is only effective for DNS lookups on cross-origin domains, so avoid using it to point to your site or domain"
      - "For websites that open connections to many third parties, this latency can significantly reduce loading performance."
      - "The preconnect hint is best used for only the most critical connections."
  - url: https://developers.cloudflare.com/dns/manage-dns-records/reference/ttl/
    quotes:
      - "by increasing the chance of cached results, but a longer TTL also means that updates to your records take longer to go into effect"
  - url: https://developers.cloudflare.com/dns/cname-flattening/
    quotes:
      - "This process could involve a single lookup or multiple (if your CNAME points to another CNAME)."
      - "returns the final IP address instead of a CNAME record, helping DNS queries resolve faster"
  - url: https://www.rfc-editor.org/rfc/rfc8767.html
    quotes:
      - "data is unable to be authoritatively refreshed when the TTL expires, the record MAY be used as though it is unexpired"
---

Before a browser can connect to a hostname it needs the address, and it pays that cost once for each new hostname on the page. A cached answer costs almost nothing. An uncached one can cost a few hundred milliseconds, so the number of hostnames and the cache matter more than the speed of your DNS provider.

This page is about time. For wrong or missing answers, see [DNS records](doc:concepts/infrastructure/dns-configuration).

## Where the time goes

The browser asks a resolver, usually run by the visitor's internet provider or a public service. If the resolver has the answer in its cache, the delay is one short trip. If not, it must ask your DNS servers, and Google names these cache misses as the main cause of DNS delay. Google's web crawler saw an average of 130 ms for servers that respond, and 300 to 400 ms once failures and lost packets are counted.[^1] Those are a crawler's lookups, and the page gives no date for them, so read them as a scale and not as a benchmark.

Quiet sites suffer more. A busy domain is nearly always in the resolver's cache; a small one is often looked up afresh for the first visitor in a while.

## Measure it

In Chrome DevTools, open **Network**, select a request and open **Timing**. The **DNS lookup** line appears only when a new lookup was needed.[^2] Its absence means the answer was cached, so test with a fresh browser profile and after a pause.

For real visitors, read the page's own navigation entry:

```javascript
const [nav] = performance.getEntriesByType('navigation');
console.log('DNS ms:', nav.domainLookupEnd - nav.domainLookupStart);
```

Collect this from many visits and look at the slow end, because cached lookups show as zero or close to it. For files on other hostnames the values are 0 unless that server sends a `Timing-Allow-Origin` header.[^3] A zero for a third-party script therefore does not mean its lookup was free.

## Make it faster

**Use fewer hostnames.** Each extra tag, font host or widget can add a lookup, followed by a new connection. Hosting fonts and scripts on your own domain removes both. This helps more than anything below.

**Warm up the ones you keep.** `dns-prefetch` resolves a name early, and `preconnect` also opens the connection. MDN advises keeping `preconnect` for the few most important hosts. Neither helps for your own domain, which has been resolved by the time the browser reads the hint.[^4] [Resource hints](doc:concepts/web-performance/resource-hints) covers when to use each.

```html
<link rel="preconnect" href="https://cdn.example.net">
<link rel="dns-prefetch" href="https://widget.example.org">
```

**Do not leave the TTL at its lowest.** A longer time to live raises the chance of a cached answer, at the price of slower changes.[^5] A TTL of 60 seconds left over from a migration makes resolvers ask again and again. An hour is a reasonable setting for records that rarely change. If you rely on DNS to switch to a backup server, you need the short value and should accept the cost.

**Shorten CNAME chains.** When a name points to a name that points to another, the resolver may have to follow each step. Some DNS providers can do this for you and return the final address directly.[^6]

**Choose a DNS provider with servers near your visitors.** This only improves uncached lookups. If your domain is slow from one continent and quick from another, it is the likely reason.

## When your DNS provider goes down

Cached answers hide an outage for a while. Resolvers are also allowed to keep using an expired answer when they cannot refresh it, though not all do.[^7] A longer TTL therefore buys time as well as speed. [Monitor DNS from outside](doc:concepts/infrastructure/downtime-detection), since your own computer may be living off its cache.
