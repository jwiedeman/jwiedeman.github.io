---
title: Crazy Egg
summary: Crazy Egg builds heatmap reports, records visitor sessions and runs A/B tests and surveys from one script; plans are priced by the pageviews you choose to track and by recordings a month.
status: proven
checked: 2026-12-22
sources:
  - url: https://support.crazyegg.com/knowledge-base/crazy-egg-overview/
    quotes:
      - "Use Heatmaps to research users, User Recordings to see how visitors move through your site, and A/B Tests to iterate on a design"
      - "Viewing Heatmaps of your website provides you with five different data visualization reports."
  - url: https://support.crazyegg.com/knowledge-base/crazy-egg-subscription-plans/
    quotes:
      - "the counts are limited to the pages you actively track with Snapshots and A/B test variants"
      - "You have the flexibility to use video recordings and Snapshots together or independently"
      - "These plans cater to website owners and marketers"
  - url: https://www.crazyegg.com/pricing
    quotes:
      - "Start Your 30 day FREE Trial"
      - "Starter $29 /mo* Start free 30-day trial"
      - "Plus $99 /mo* Start free 30-day trial"
      - "Pro $249 /mo* Start free 30-day trial"
      - "Enterprise $599 /mo* Start free 30-day trial"
      - "Target A/B Tests by device type, country, UTMs, conversions, and more"
      - "Target A/B Tests by all available audience segments"
      - "Unlimited A/B Testing, CTAs & Error Tracking"
      - "Export Heatmaps & Recordings to AI"
      - "SAML Single Sign On (SSO)"
      - "* All plans are billed annually. No overages, ever."
      - "Crazy Egg's Free plan doesn't require a credit card to sign up, and includes these features: Web Analytics Instant Heatmaps Conversion Analytics Surveys for websites"
      - "to get more Heatmaps or Recordings as an add-on to your plan"
      - "This is based on a sampling rate for each of your website domains"
  - url: https://support.crazyegg.com/knowledge-base/instant-heatmaps-overview/
    quotes:
      - "Instant Heatmaps automatically generate heatmaps for the last 30 days of traffic on every page."
      - "Clickmap only (no Scrollmap, Confetti, Overlay, or List)"
      - "Sampled sessions only"
      - "Not available for every page type"
      - "Instant Heatmaps = fast, automatic, and free"
  - url: https://www.crazyegg.com/terms
    quotes:
      - "you authorize us to charge your credit card the full cost of your Plan"
      - "You will not receive a notice from Crazy Egg that your Free Trial Period is about to end or has ended."
      - "you will immediately lose all access to the Analysis Service and any data or information stored in your account"
  - url: https://support.crazyegg.com/knowledge-base/crazy-egg-privacy-data-practices/
    quotes:
      - "All data Crazy Egg collects is stored electronically in the USA on the Amazon Web Services infrastructure."
  - url: https://support.crazyegg.com/knowledge-base/not-supported-by-crazy-egg-recordings/
    quotes:
      - "Crazy Egg is currently unable to record the following webpage elements"
      - "To enable recordings on 2D Canvas, you will need to contact us for us to set it up."
  - url: https://support.crazyegg.com/knowledge-base/crazy-egg-model-context-protocol-mcp/
    quotes:
      - "Server URL: https://mcp.crazyegg.com/mcp"
      - "The connection uses the permissions of the Crazy Egg user you sign in as."
      - "It is not inherently read-only: the assistant can retrieve data and, where permitted, create, modify, or delete data"
---

Crazy Egg is for website owners and marketers who want to see how people use their pages.[^2] One script feeds heatmap reports, recordings of single visits and A/B tests.[^1]

## Three kinds of capture

| | Heatmap reports (also called Snapshots) | Instant Heatmaps | Recordings |
|---|---|---|---|
| Shows | Five views of one page: heatmap, scroll map, confetti, overlay and list[^1] | Clicks only, from a sample of the last 30 days[^4] | Replays of single visits |
| You start it by | Creating a report for a URL | Nothing: they are made automatically, though not for every type of page[^4] | [Turning recordings on](doc:crazy-egg/setup/recordings) for a domain |
| Uses up | Tracked pageviews | Nothing: they are free[^4] | The recordings allowance |

Pageviews count only on pages with a heatmap report or an A/B test, not on the whole site.[^2] Recordings are counted separately, at a sampling rate you set for each domain.[^3] Heatmap reports do not need recordings, and recordings do not need heatmap reports.[^2]

A heatmap report also [stops by itself](doc:crazy-egg/reference/limits#heatmap-reports-end-by-themselves), by default after 60 days or 25,000 visits.

## Plans

List prices in December 2026:[^3]

| Plan | Price a month | What it adds |
|---|---|---|
| Free | $0 | Web analytics, Instant Heatmaps, conversion analytics, surveys |
| Starter | $29 | Heatmap reports, recordings |
| Plus | $99 | A/B tests, pop-up calls to action, error tracking |
| Pro | $249 | A/B test targeting by country, campaign and conversion; [exports for AI tools](doc:crazy-egg/admin/delete-data#export-first) |
| Enterprise | $599 | Every targeting option, SAML single sign-on |

The paid prices are billed a year at a time,[^3] so Starter costs $348 up front. The allowances are in [Limits](doc:crazy-egg/reference/limits).

Paid plans start with a 30-day trial.[^3] If you do not cancel in time, the card is charged the full cost of the plan (a year, at these prices), and Crazy Egg says it sends no notice that the trial is ending. Canceling during the trial cuts off access to your data at once.[^5]

## When to use something else

- **You need a large sample of recordings.** Enterprise includes [10,000 a month](doc:crazy-egg/reference/limits); more is a paid add-on.[^3]
- **You need data kept in the EU.** All data is stored in the United States.[^6]
- **Your product is drawn on a canvas.** WebGL and 3D canvas cannot be recorded, and 2D canvas only after support sets it up.[^7]

## Connecting an AI assistant

Crazy Egg runs an MCP server at `https://mcp.crazyegg.com/mcp`. It acts with the rights of whoever signs in and can change or delete data if that person can, so connect it with a [Read-Only user](doc:crazy-egg/admin/roles) if you only want answers.[^8]
