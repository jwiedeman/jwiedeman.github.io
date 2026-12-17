---
title: Several domains
summary: Simple Analytics files data by hostname; use data-hostname to report several domains as one website, and list your other domains as non-unique hostnames so moving between them does not count a new visitor.
status: reviewed
checked: 2026-12-16
sources:
  - https://docs.simpleanalytics.com/overwrite-domain-name
  - https://docs.simpleanalytics.com/non-unique-hostnames
  - https://docs.simpleanalytics.com/explained/unique-visits
  - https://docs.simpleanalytics.com/script
  - https://docs.simpleanalytics.com/custom-views
order: 5
---

There is no visitor identifier to carry between domains, so "cross-domain tracking" here only means two things: which website the page views land in, and whether a move between your domains counts as a new visitor.

## One website for several domains

By default each page view is filed under its own hostname, which must be added in the dashboard. To report `shop.example.net` under `example.com`, set the hostname on the script there:

```html
<script async data-hostname="example.com" src="https://scripts.simpleanalyticscdn.com/latest.js"></script>
```

The same attribute is how you test on localhost or preview URLs before launch. Without it, data from shared preview domains such as `*.vercel.app` is dropped unless that exact hostname is in your dashboard.

## Stop counting a move between your domains as a new visitor

A page view whose referrer is a different hostname counts as a unique page view, the dashboard's "visitor". So a person who clicks from `example.com` to `shop.example.net` counts twice. List your other domains, and payment providers that send visitors back to you, in the script's `data-non-unique-hostnames` attribute (comma-separated, without `https://`), for example `data-non-unique-hostnames="checkout.stripe.com,shop.example.net"`. Page views referred from those hostnames are then not counted as new visitors.

To keep websites separate in the dashboard but see them together, Simple Analytics offers custom views that combine several websites.

## What you cannot get

Because nothing identifies a person, no setting shows one journey across domains, and the same person on two websites in your account is unrelated in both.
