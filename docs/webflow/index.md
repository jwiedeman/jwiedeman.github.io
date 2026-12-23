---
title: Webflow
summary: Hosted visual website builder with a CMS and optional ecommerce, which publishes pages to Webflow's own hosting.
status: proven
checked: 2026-12-22
sources:
  - url: https://webflow.com/pricing
    quotes:
      - "Every site built in Webflow automatically lives inside of a Workspace."
      - "that share a common template or layout"
      - "Purchase an ecommerce site plan to unlock features designed especially for online retailers."
      - "2% transaction fee"
      - "You can export your site and host it anywhere you like with any of our paid Workspace plans"
      - "Dynamic content must be exported on a collection-by-collection basis and forms will stop working."
      - "If you export your code, it can’t be reimported."
      - "Use CMS data dynamically inside custom code embeds."
      - "Two consecutive months over the limit triggers an automatic plan upgrade."
      - "300 static pages"
      - "1 GB bandwidth"
      - "Annual contract required"
  - url: https://webflow.com/webflow-way/seo/site-level-seo
    quotes:
      - "Webflow automatically compiles the HTML, CSS, and JavaScript files for your site"
  - url: https://webflow.com/integrations/google-site-tools-for-webflow
    quotes:
      - "server-side languages like PHP or Python do not run there"
  - url: https://webflow.com/blog/google-analytics-custom-events-webflow
    quotes:
      - "Learn how to send custom GA4 events from a Next.js app on Webflow Cloud, client-side with gtag and server-side via the Measurement Protocol."
  - url: https://webflow.com/blog/simplified-plans-and-updated-pricing-2026
    quotes:
      - "introducing a new Premium Site plan by combining the CMS and Business Site plans into one"
      - "all customers on the Premium plan will have 20,000 CMS items and 40 CMS Collections included"
      - "included bandwidth, which will decrease from 100GB to 50GB"
      - "It also unlocks enhanced security and compliance features like custom SSL certificates and security headers."
      - "changes take effect on your next renewal or billable change on or after November 16, 2026"
      - "For all other existing sites, changes take effect on your next renewal or billable change on or after June 29, 2026."
      - "you can lock in your current plan for another year by switching to yearly billing before the changes take effect"
      - "May 13, 2026"
  - url: https://community.webflow.com/discover-share/post/webflow-custom-code-map-where-each-of-the-5-code-boxes-lands-and-6-wwuO1Pt3JzJf5GS
    quotes:
      - "It can use CMS fields, and you can turn it into a component to reuse it."
---

Webflow is a visual editor that writes your site's HTML, CSS and JavaScript files,[^2] with a CMS and hosting attached. You design the page structure itself instead of filling in a fixed template.

## Two plans, not one

Every site lives in a Workspace, and each has its own plan. The Site plan pays for one live site: its domain, CMS and traffic. The Workspace plan pays for people and staging sites.[^1] When a feature is missing, find out which of the two it belongs to before you upgrade.

| Site plan | Static pages | CMS items | Bandwidth a month |
|---|---|---|---|
| Starter (free) | 2 | 50 | 1 GB |
| Basic | 300 | None | 10 GB |
| Premium | 300 | 20,000 | From 50 GB |

These are the limits on the pricing page.[^1][^5] On a paid plan, going over the bandwidth limit two months in a row moves you to a higher plan automatically.[^1] Premium replaced the CMS and Business plans in May 2026. Existing sites change over at a renewal or billable change: from June 29, 2026 for most, and from November 16, 2026 for sites on legacy pricing or in Freelancer or Agency Workspaces. A site that was billed yearly before its date can keep an old plan well into 2027.[^5]

## How it works

- **CMS.** Content lives in Collections. All items in a Collection share one template,[^1] so a script on the template runs on every item's page.
- **Ecommerce.** Needs its own type of Site plan. The cheapest one takes a 2% transaction fee.[^1]
- **Server code.** The custom code fields run nothing on the server.[^3] For that there is Webflow Cloud, which hosts apps, for example in Next.js, next to the site.[^4]

## When to choose something else

- **You may want to leave.** A paid Workspace plan lets you export the code, but the CMS content comes out one Collection at a time, forms stop working, and exported code cannot be imported again.[^1] Treat export as an exit, not a backup.
- **You need your own security headers on a small budget.** They come with the Team plan, which is sold on an annual contract, not with Basic or Premium.[^5][^1]

## CMS values in a script

We found no documented data layer. To pass an item's values to a script, put a **Code Embed** on the Collection template and insert the fields into it.[^6] Starter and Basic do not include CMS data in embeds, so this needs Premium or an Ecommerce plan.[^1]

```html
<script>
  window.dataLayer = window.dataLayer || [];
  dataLayer.push({ event: 'article_view', category: 'INSERT-CATEGORY-FIELD' });
</script>
```

Replace the placeholder with the field, using the embed editor. A quotation mark or line break in the value breaks the script, so use short, plain fields. We have not run this sample on a live site.
