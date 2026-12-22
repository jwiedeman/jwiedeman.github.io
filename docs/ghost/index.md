---
title: Ghost
summary: Open-source publishing platform with built-in memberships and newsletters, self-hosted or on Ghost(Pro).
status: proven
checked: 2026-12-22
sources:
  - url: https://docs.ghost.org/introduction
    quotes:
      - "Ghost is an open source, professional publishing platform built on a modern Node.js technology stack"
      - "Ghost is structured as a non-profit organisation"
      - "native support for member signups and paid subscription commerce"
      - "All our projects are released under the permissive open source MIT licence"
  - url: https://docs.ghost.org/faq/major-versions-lts
    quotes:
      - "Ghost 0.x 2013"
      - "Ghost 5.x 2022 Jan 2026"
      - "Ghost 6.x (Current) 2025"
      - "Once a version reaches End of Life it should be considered insecure."
  - url: https://ghost.org/pricing/
    quotes:
      - "For solo blogs & newsletters $ 18 USD / mo Billed yearly"
      - "For custom publications $ 29 USD / mo Billed yearly"
      - "For teams scaling up $ 199 USD / mo Billed yearly"
      - "3 staff users Custom themes 8,000+ integrations Paid subscriptions Advanced analytics"
      - "Our Starter plan comes with a built-in default theme"
      - "without any additional transaction fees from Ghost. Payment processor fees still apply."
      - "Contributors and Suspended users are always free, they won't count towards your plan limits. 1 3 15 Unlimited"
      - "Priority support Higher usage limits"
      - "Based on an audience up to"
      - "Build custom integrations with third-party services using Ghost's flexible APIs and webhook system. – No Yes Yes Yes"
      - "Unlimited staff users"
  - url: https://docs.ghost.org/install/ubuntu
    quotes:
      - "are not compatible with web analytics"
      - "To self-host web analytics or fully self-host the ActivityPub service, you will need to try the new docker compose install method."
  - url: https://docs.ghost.org/faq/mailgun-newsletters
    quotes:
      - "Currently the only bulk mail API we support is Mailgun."
      - "SMTP cannot be used"
  - url: https://docs.ghost.org/hosting
    quotes:
      - "you’ll have to pay for your own email delivery, analytics and CDN"
      - "For heavy users of Ghost, self-hosting generally works out to be more expensive vs Ghost(Pro), but for lightweight blogs it can be cheaper."
  - url: https://ghost.org/help/can-i-run-a-headless-site-with-ghost-pro/
    quotes:
      - "Portal is not available to be used for subscription management with a headless setup"
      - "you would need to rebuild structured data, sitemaps, tag & author archives"
      - "Unsubscribe links contained in email newsletters will always lead to the ghost.io site"
  - url: https://docs.ghost.org/themes/contexts
    quotes:
      - "Each page in a Ghost theme belongs to a context, which determines which template is used"
  - url: https://docs.ghost.org/themes/helpers/functional/get
    quotes:
      - "These requests are made server-side before your templates are rendered."
  - url: https://docs.ghost.org/themes/members
    quotes:
      - "an embeddable memberships feature that can be enabled and customised from the Admin UI"
  - url: https://docs.ghost.org/content-api
    quotes:
      - "can be accessed in a read-only manner by any client to render in a website, app, or other embedded media"
---

Ghost is open-source software for publications: a website, email newsletters and paid memberships in one system. It runs on Node.js, carries the MIT license and is owned by a non-profit.[^1] The first version came out in 2013. Version 6, from 2025, is current, and version 5 reached its end of life in January 2026.[^2]

It suits a writer or newsroom whose product is posts sent by web and email. It is a poor fit for a store, or for a site made of many differently structured page types.

## How it works

The server prints each page from a theme written in Handlebars. The kind of page, such as post, page, tag or author, decides which template is used.[^8] Data is fetched before the page is sent,[^9] so visitors and search engines receive finished HTML.

Readers can sign up as free or paid members.[^1] The signup and account screens belong to **Portal**, a window that opens over any theme.[^10] That window, and the emailed link that completes a signup, are why [signups are hard to track](doc:ghost/troubleshoot/events-not-firing).

## Host it yourself or pay for Ghost(Pro)

Ghost(Pro) is the hosted service run by the same organization. These are the prices for up to 1,000 members, billed yearly:[^3]

| Plan | Per month | What decides it |
|---|---|---|
| Starter | $18 | One staff user, built-in theme only, no paid subscriptions, no custom integrations |
| Publisher | $29 | Three staff users, custom themes, paid subscriptions, full analytics |
| Business | $199 | Fifteen staff users, higher limits, priority support |
| Custom | Quoted | Unlimited staff users |

Ghost takes no share of subscription income on any plan that allows it. The payment processor still charges its fee.[^3]

Self-hosting is free of license costs, but you pay for email delivery, analytics and a CDN yourself. Ghost's own view is that this can be cheaper for a small blog and usually costs more for heavy use.[^6] Two limits surprise people:

- **Newsletters need Mailgun.** It is the only bulk mail service Ghost supports, and an ordinary SMTP account will not do.[^5]
- **The standard install has no web analytics.** Sites installed with Ghost-CLI cannot use Ghost's traffic reports. Those need the newer Docker Compose install.[^4]

## Ghost behind another front end

A separate front end can read the content through the Content API.[^11] You then rebuild what a theme gives you for free, such as sitemaps, structured data and archive pages. On Ghost(Pro), Portal cannot manage subscriptions in this setup, and unsubscribe links in newsletters still lead to the `ghost.io` address.[^7] For a publication that earns from members, a theme is the safer choice.
