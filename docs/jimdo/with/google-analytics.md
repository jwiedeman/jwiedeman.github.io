---
title: Google Analytics on Jimdo
summary: The Website Builder's built-in connection sends sales, form and booking events by itself, after cookie consent; you cannot add your own events.
status: reviewed
checked: 2026-12-16
sources:
  - https://support.jimdo.com/hc/de/articles/45335436020753-Wie-verbinde-ich-Google-Analytics-mit-meiner-Jimdo-Website
  - https://support.jimdo.com/hc/de/articles/45335463059601-Welche-Nutzer-Aktionen-kann-ich-in-Google-Analytics-oder-Google-Ads-messen
  - https://support.jimdo.com/hc/de/articles/50475367517073-Eigenen-Code-oder-externe-Widgets-im-Jimdo-Website-Builder-einf%C3%BCgen
---

This page is about the Jimdo Website Builder. On Jimdo Creator you [paste the Google tag yourself](doc:jimdo/setup/add-scripts).

You need a paid plan and a published site.

1. In the dashboard, go to **[[fact:jimdo#ga_path]]**.
2. Paste the measurement ID (`G-XXXXXXXXXX`) and click **Activate**.

## What it records

Besides page views, Jimdo sends:

- sales in the online shop
- contact form enquiries
- clicks on the WhatsApp button
- appointments made with Jimdo's booking tool
- marketing consent given in a form or at checkout
- clicks on phone numbers and email addresses, if they are set up as links

Jimdo does not publish the event names. Open GA4's Realtime report, trigger each action and note what arrives before you mark key events.

## What it cannot do

- **No custom events.** The Website Builder accepts no code, and so no Tag Manager.
- **No external tools.** A booking made in another company's tool is not recorded.
- **No data without consent.** Only visitors who accept in the cookie banner are measured. Expect fewer visits than in Jimdo's own statistics.

## Domains with umlauts

For a domain such as `müller.de`, enter the encoded form in Google Analytics: `xn--mller-kva.de`.
