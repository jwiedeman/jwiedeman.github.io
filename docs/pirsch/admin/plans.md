---
title: Plans and pricing
summary: "Standard starts at $6 a month and Plus at $12, both for 10,000 page views. Plus is needed for funnels, teams, tags, webhooks, custom metrics, themes and custom domains. Events use up the same allowance."
status: proven
checked: 2026-12-22
sources:
  - url: https://pirsch.io/pricing
    quotes:
      - "Starting at only $6 per month for 10,000 monthly page views."
      - "with no credit card required"
      - "Best Value $ 12 /month"
      - "50 Websites Unlimited Members Unlimited Data Retention Events & Conversion Goals"
      - "Built-In URL Shortener RESTful API & SDKs"
      - "Unlimited Websites Funnels"
      - "Raw Data Access"
      - "On-premise Installation"
      - "SAML-based Single Sign-On"
      - "All prices are exclusive of any applicable sales taxes such as VAT."
      - "Custom events and 10% of events for session extensions count towards your monthly page view limit."
      - "SEPA direct debit (EUR only)"
  - url: https://docs.pirsch.io/billing
    quotes:
      - "After your 30-day free trial or 100,000 page views, you will need to subscribe"
      - "the date filter on the dashboard will be limited to the end of your free trial"
      - "You can switch between Pirsch Plus and Standard at any time."
      - "Deleted domains count against your pageview limit"
      - "We will continue to collect data for your sites for five days before we stop accepting page views."
      - "your access will be limited to the day you reached the limit"
      - "We do not offer refunds."
      - "the remaining balance will be discarded"
      - "click Manage Your Subscription"
      - "Apple Pay Google Pay PayPal"
  - url: https://docs.pirsch.io/advanced/funnels
    quotes:
      - "Funnels are a Pirsch Plus feature."
  - url: https://docs.pirsch.io/advanced/teams
    quotes:
      - "are a Pirsch Plus feature"
  - url: https://docs.pirsch.io/advanced/conversion-goals
    quotes:
      - "Custom metrics are a Pirsch Plus feature."
  - url: https://docs.pirsch.io/advanced/segmentation-tags
    quotes:
      - "If you do not have a Pirsch Plus subscription, tags will be dropped."
  - url: https://docs.pirsch.io/advanced/custom-domains
    quotes:
      - "Custom domains are a Pirsch Plus feature."
  - url: https://docs.pirsch.io/advanced/webhooks
    quotes:
      - "Webhooks are a Pirsch Plus feature."
  - url: https://docs.pirsch.io/advanced/domains-rollup
    quotes:
      - "Duplicate page views and events count towards your monthly limit."
  - url: https://docs.pirsch.io/advanced/outbound-links
    quotes:
      - "Tracking outbound link clicks counts toward your monthly billable page views."
  - url: https://docs.pirsch.io/advanced/file-downloads
    quotes:
      - "Tracking file downloads count towards your billable monthly page views."
  - url: https://docs.pirsch.io/changelog
    quotes:
      - "updated the link shortener to be no longer available during the free-trial"
  - url: https://docs.pirsch.io/advanced/theme
    quotes:
      - "Themes are a Pirsch Plus feature."
  - url: https://docs.pirsch.io/advanced/url-shortener
    quotes:
      - "Redirect based on country of origin, language and operating system (Plus plan)"
      - "Password-protected links (Plus plan)"
order: 1
---

Pirsch sells two self-serve plans, priced by monthly page views, and a custom Enterprise plan. For 10,000 page views, Standard costs $6 and Plus $12 a month, before tax.[^1] Prices for larger volumes are on the [pricing page](https://pirsch.io/pricing).

| Plan | What you get |
|---|---|
| **Standard** | 50 websites, unlimited members, unlimited retention, events, conversion goals, API[^1] |
| **Plus** | Unlimited websites,[^1] and the features in the next table |
| **Enterprise** | Self-hosting or a managed cloud, single sign-on with SAML, raw data access[^1] |

You can switch between Standard and Plus at any time.[^2]

## What needs Plus

| Feature | Note |
|---|---|
| Funnels[^3] | |
| Teams[^4] | Inviting people to a single dashboard works on Standard |
| Custom metrics on goals[^5] | This is how Pirsch does revenue, so a shop needs Plus |
| Tags for segments and A/B tests[^6] | On Standard they are dropped, not stored for later |
| Webhooks[^8] | |
| Custom domains[^7] | |
| Dashboard themes[^13] | |
| Advanced short links[^14] | Redirects by country, language or system, expiry dates, passwords. Plain short links work on Standard[^1] |

## What uses up the allowance

Page views and events count in full, and session extensions at a tenth.[^1] These are easy to miss:

- The script records [outbound link clicks](doc:pirsch/setup/install#script-options)[^10] and file downloads[^11] as events by default, and both count.
- Each hit copied to a [rollup dashboard](doc:pirsch/setup/cross-domain) counts again.[^9]
- A deleted website still counts until the billing cycle ends.[^2]

## When you reach the limit

You lose access to statistics after the day you hit the limit. Pirsch keeps collecting for five more days, then stops accepting page views. Upgrade within those days and nothing is lost; wait for the monthly reset and you have a gap.[^2]

## Trial and payment

The trial lasts [[fact:pirsch#trial]],[^2] and needs no credit card.[^1] If you do not subscribe, collection stops and the dashboard shows nothing later than the end of the trial.[^2] The URL shortener is not part of the trial.[^12]

Payment runs through Stripe: card, Apple Pay, Google Pay, PayPal, or SEPA debit[^2] if you pay in euros.[^1] There are no refunds. A downgrade turns the difference into account balance, and closing the account forfeits it. Invoices are in the Stripe portal: open **Billing** in the top right menu and click **Manage Your Subscription**.[^2]
