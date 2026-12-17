---
title: Domain verification and Aggregated Event Measurement
summary: Verify your domain in the business portfolio with a DNS record, an HTML file or a meta tag; since 2023 this is no longer needed for conversion events, but it still controls who can edit links to your site.
status: reviewed
checked: 2026-12-16
sources:
  - https://developers.facebook.com/docs/sharing/domain-verification/
  - https://developers.facebook.com/docs/sharing/domain-verification/verifying-your-domain/
  - https://support.chatarchitect.com/books/meta-business-portfolio-setup/page/share-your-domain-with-a-partner
  - https://support.chatarchitect.com/books/meta-business-portfolio-setup/page/about-business-portfolios
  - https://www.adviso.ca/en/blog/evolution-aggregated-measurement-meta
  - https://developers.facebook.com/docs/meta-pixel/advanced/
order: 9
---

## What verification does now

Domain verification proves to Meta that your business portfolio owns a domain. It decides who may edit the headline and description of links to your site in posts and ads, and it lets you share the domain with an agency's portfolio. It is a one-time job.

From 2021 to 2023 it was also required for conversion tracking: Meta's response to Apple's App Tracking Transparency made advertisers verify their domain and rank at most eight events per domain. Meta announced on May 15, 2023 that neither step is needed any more, and the Aggregated Event Measurement screen was removed from Events Manager. Guides that tell you to rank eight events are out of date. Meta still recommends verifying.

## Verify a domain

You need full control of the business portfolio. Verify in the portfolio that owns the site, not an agency's; you can share it later.

1. Open [[fact:meta-ads#domains_path]] and click **Add**. Enter the domain without `https://` or a path.
2. Choose one method:

| Method | Do this |
|---|---|
| DNS | Add the TXT record Meta shows at your DNS host, with host `@` if asked. Usually minutes; Meta allows up to 72 hours |
| HTML file | Upload Meta's file to the root of the site |
| Meta tag | Add Meta's `<meta>` tag inside `<head>` of the home page |

3. Click **Verify**.

Leave the record, file or tag in place; Meta says it may check it again. DNS is the most robust choice: site rebuilds and theme changes cannot remove it.

## Share it with a partner

In [[fact:meta-ads#domains_path]], select the verified domain, click **Assign partner**, and enter the partner's business portfolio ID. Choose partial access or full control. The partner can run ads but does not own the domain, and you can remove them at any time.

## Aggregated Event Measurement today

Aggregated Event Measurement is still the protocol Meta uses for web and app events from people on iOS 14.5 or later, and Meta says it may use statistical modeling where data is missing. It no longer needs setup. Two things from the old rules still matter:

- Send conversions from all your domains to the same dataset under the same event name, so redirects, link shorteners and country domains still count.
- Results for iOS users can be partly modeled. Expect them to differ from your own records.
