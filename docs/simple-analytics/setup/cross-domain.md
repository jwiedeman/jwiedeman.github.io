---
title: Several domains
summary: Data is filed by hostname. Use data-hostname to report several domains as one website, and list your other domains as unwanted referrers so that moving between them does not start a new visit.
status: proven
checked: 2026-12-30
sources:
  - url: https://docs.simpleanalytics.com/overwrite-domain-name
    quotes:
      - "Sometimes you want to link multiple domains into one domain in your dashboard."
      - "Make sure you add the new used domain name (example.com) to your dashboard."
      - "With custom views you can keep websites separate and combine multiple websites into one view."
  - url: https://docs.simpleanalytics.com/explained/visits-and-entrances
    quotes:
      - "The referrer’s hostname is different from your website’s hostname (traffic from external sources)"
      - "The referrer’s hostname is in your list of unwanted referrers, for example a payment provider"
      - "We don’t recognize a person across separate visits"
  - url: https://docs.simpleanalytics.com/unwanted-referrers
    quotes:
      - "You can specify a list of hostnames in the data-non-unique-hostnames setting of our embed script."
      - "Leave out https:// and a first part like www., www2., m. or l., because we remove those from referrers."
      - "We still store the referrer of that pageview"
      - "You can separate hostnames with a comma."
  - url: https://raw.githubusercontent.com/simpleanalytics/scripts/main/src/default.js
    quotes:
      - "// The cleaned referrer has no www. and uses the defined hostname, so compare"
      - "nonUniqueHostnames.indexOf(currentReferrerHostname) > -1"
      - '.replace(/^https?:\/\/((m|l|w{2,3}([0-9]+)?)\.)?'
  - url: https://docs.simpleanalytics.com/custom-views
    quotes:
      - "You need a plan that includes custom views."
      - "you can only include websites from the same team in one custom view"
  - url: https://docs.simpleanalytics.com/api/export-data-points
    quotes:
      - "When the hostname is overwritten, we store the original hostname"
order: 5
---

There is no visitor identifier to carry from one domain to another. Two things are left to decide: which website the page views land in, and whether a move between your domains counts as a new visit.

## One website for several domains

By default each page view is filed under its own hostname. To report `shop.example.net` as part of `example.com`, set the hostname in the script on the shop, and make sure `example.com` is in your dashboard:[^1]

```html
<script async data-hostname="example.com" src="https://scripts.simpleanalyticscdn.com/latest.js"></script>
```

The two sites' pages then share one list, so `/contact` on both becomes one row. The raw export keeps the real address in the `hostname_original` field.[^6]

If you would rather keep the websites apart and still see a total, make a custom view that combines them.[^1] That needs a plan with custom views, and all the websites must be in one team.[^5]

## Stop counting a move between your domains as a new visit

A page view whose referrer has a different hostname starts a new visit.[^2] Someone who clicks from `example.com` to `shop.example.net` is therefore counted twice, and so is a customer who comes back from a payment page. List those hostnames, which the docs call unwanted referrers, separated by commas and without `https://`:[^3]

```html
<script async data-non-unique-hostnames="example.com,checkout.stripe.com" src="https://scripts.simpleanalyticscdn.com/latest.js"></script>
```

That is the tag for the shop. The main site needs its own, with `shop.example.net` in the list, for people who go the other way.

Leave out a leading `www.`, `m.` or `l.` as well. The script removes them from the referrer[^3] before it compares it with your list,[^4] so an entry such as `www.example.com` should never match. We read the comparison in the code and did not test it on a live site.

The listed hostnames still appear among your referrers.[^3]

## What you cannot get

No setting shows one person's path across domains, because nobody is recognized from one visit to the next.[^2] If you need that, you need a tool that keeps an identifier.
