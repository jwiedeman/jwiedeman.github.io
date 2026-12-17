---
title: Account structure
summary: A business portfolio holds ad accounts, Pages, Instagram accounts, datasets, catalogs and domains; people and partner businesses get access to each asset separately.
status: reviewed
checked: 2026-12-16
sources:
  - https://support.chatarchitect.com/books/meta-business-portfolio-setup/page/about-business-portfolios
  - https://support.chatarchitect.com/books/meta-business-portfolio-setup/page/business-portfolio-assets-and-their-task-based-permissions
  - https://support.chatarchitect.com/books/meta-business-portfolio-setup/page/add-partners-to-your-business-portfolio
  - https://developers.facebook.com/docs/business-management-apis/business-asset-management/guides/ad-accounts/
  - https://developers.facebook.com/docs/marketing-api/conversions-api/get-started/
order: 1
---

The **business portfolio** is the top level. Meta used to call it Business Manager, and developer documentation still does. You manage it in Meta Business Suite under **Settings**. A portfolio is needed for monthly invoicing, political and social issue ads, domain verification and publisher block lists.

## What sits in it

| Asset | What it is |
|---|---|
| Ad account | Holds campaigns, the payment method and billing. Has its own currency and time zone |
| Facebook Page, Instagram account, Threads account | The identities ads run as |
| Dataset | Receives pixel, Conversions API, app and offline events. Shown as a pixel in older screens |
| Catalog | Products for catalog ads |
| Custom conversion | A rule built on a dataset, shareable like other assets |
| Domain | A verified website. See [domain verification](doc:meta-ads/setup/domain-verification) |
| App | A Meta developer app, such as the one created for the Conversions API |

## Who gets in

- **People** are added to the portfolio, then assigned individual assets. See [roles](doc:meta-ads/admin/roles).
- **Partners** are other business portfolios, such as an agency. You share an asset with the partner's portfolio, and the partner decides which of its own people can use it.
- **System users** are non-human accounts for integrations. They hold API tokens that do not depend on a person's login.

## Ownership

Whoever's portfolio owns an asset controls it. An ad account claimed into a portfolio can afterwards be managed only from that portfolio. Agencies should be partners on the client's assets, not owners of them. If an agency created the ad account or dataset, ask it to transfer them or rebuild them under your portfolio before the relationship ends.
