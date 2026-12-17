---
title: Roles
summary: Meta has two access levels, full control and partial access, set separately for the business portfolio and for each asset; give partial access by default and keep full control for two or three people.
status: reviewed
checked: 2026-12-16
sources:
  - https://support.chatarchitect.com/books/meta-business-portfolio-setup/page/about-business-portfolio-and-business-asset-permissions
  - https://support.chatarchitect.com/books/meta-business-portfolio-setup/page/business-portfolio-assets-and-their-task-based-permissions
  - https://developers.facebook.com/docs/marketing-api/conversions-api/get-started/
order: 2
---

These pages come from Meta's Business Help Center, which we read through a mirror of its text because Meta's own pages need a browser to render.

## On the business portfolio

| Access | Can do | Old name |
|---|---|---|
| **Full control** | Everything: settings, people, partners, assets, deleting the portfolio | Admin |
| **Partial access: basic** | Work only on the assets assigned. The default for new people | Employee |
| **Partial access: apps and integrations** | Set up the Conversions API, monitor events, edit apps, create access tokens | Developer |
| **Finance** (add-on) | View or manage invoices, spend and payment methods | |

Temporary access gives basic access for 3 to 75 days, then removes the person automatically. Use it for contractors.

## On each asset

Assets have their own full control and partial access, independent of the portfolio role. For an ad account:

| Task | Partial: view performance | Partial: manage campaigns | Full control |
|---|---|---|---|
| View ads, access reports | Yes | Yes | Yes |
| Create and edit ads | | Yes | Yes |
| Settings, finances, permissions | | | Yes |

For a dataset, partial access lets someone view data and create conversion ads with it. Full control adds settings, events, audiences and user access.

## Choosing

- An analyst: basic on the portfolio, view performance on the ad account.
- A media buyer: basic, manage campaigns on the ad account, and use of the dataset.
- A developer adding the Conversions API: apps and integrations, plus the dataset.
- Owners: full control for two or three people, so one leaving does not lock you out.

Portfolio permissions override asset permissions. An asset shared by a partner caps what you can give your own people on it.
