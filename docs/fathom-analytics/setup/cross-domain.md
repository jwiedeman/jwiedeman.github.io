---
title: Several domains on one site
summary: Turn on Multi domains in a site's settings to filter one dashboard by domain; choose Combined to keep one visit across the domains, or Separate for apps where each customer has a domain.
status: proven
checked: 2026-12-22
sources:
  - url: https://usefathom.com/docs/features/multi
    quotes:
      - "going to Settings, then click on the Site name you want to enable it on and scroll down to the Multi domains setting and select Enabled"
      - "Once enabled, you'll see a Domains tab in the Content box on your dashboard."
      - "When you filter by that domain, our dashboard updates to show you data just for that domain"
      - "Jane's clicking around counts as one visitor with three views. Her visit is counted on the domain she loaded first"
      - "Jane's clicking around counts as three visitors with one view per domain."
      - "Using the Separate option is useful when you have a multi-tenant application"
  - url: https://usefathom.com/docs/troubleshooting/duplicate-pathnames
    quotes:
      - "Multi-domains off (the default): the Pages box groups by pathname only, so http/https, www/non-www and other domains serving the same path are combined into one row."
      - "you'll see separate rows for what looks like the same pathname"
      - "Redirects and canonical fixes prevent future duplication. Historical rows will remain as they were recorded."
  - url: https://usefathom.com/data
    quotes:
      - "The site identifier keeps signatures scoped to a site."
      - "Changing the daily salt changes the signature"
  - url: https://usefathom.com/docs/script/firewall
    quotes:
      - "Once you add one or more allowed domains, this means data coming from any other domain will be blocked instantly."
      - "using *.example.com would not allow example.com"
  - url: https://usefathom.com/docs/script/multiple-site-ids-one-website
    quotes:
      - "you will have to disable automatic tracking for this method to work. You do this by adding data-auto=\"false\" to your script"
      - "It's setting the Site ID and then it's firing the \"trackPageview\" function"
  - url: https://usefathom.com/docs/features/all-sites
    quotes:
      - "The top summary adds every site in that site's timezone"
order: 4
---

Nothing special is needed to collect several domains: put the same script, with the same `data-site`, on each. But by default the Pages report groups by path alone, so `/pricing` on `example.com` and `/pricing` on `shop.example.com` become one row.[^2] The **Multi domains** setting separates them.

1. In **Settings**, click the site, scroll to **Multi domains** and choose **Enabled**.[^1]
2. Choose how a person who moves between the domains is counted:[^1]

| Option | Someone who opens three of your domains | Use it for |
|---|---|---|
| **Combined** | One visitor, credited to the domain they opened first | A marketing site, an app and docs that belong together |
| **Separate** | Three visitors, one on each domain | An app where each customer has their own domain |

The dashboard then has a **Domains** tab in its Content box. Click a domain and every report is filtered to it.[^1]

Two things to check after you switch it on. If your site answers both with and without `www.`, or on both `http` and `https`, the same page now shows up twice. Redirect to one address; old rows stay as they are.[^2] And if the site has a list of allowed domains in its **Firewall**, every domain must be on it, because anything missing is dropped. `*.example.com` does not cover `example.com` itself.[^4]

## What it cannot do

There is no visitor ID to pass in a link, as [other tools do](doc:concepts/tracking/cross-domain-tracking#how-each-tool-passes-the-id). A visitor's signature depends on the Site ID and the day.[^3] So the same person on two Fathom sites is two visitors, and no setting connects a visit today with one tomorrow. If you need one count across domains, they must share a Site ID from the start.

## Split one website into several dashboards

To give each section its own dashboard, make a Fathom site for each. Add `data-auto="false"` to the script, then choose the site on each page before sending the view:[^5]

```js
window.addEventListener('load', () => {
  fathom.setSite('XXXXXX');
  fathom.trackPageview();
});
```

Each view goes to one site only. The **All sites** page adds the sites up,[^6] and counts a person once for every section they opened. If you still want a true total, keep one site and filter by path instead.
