---
title: Account structure
summary: How customers (manager accounts), ad accounts, campaigns and ad groups nest, how agencies link to clients, and who pays.
status: reviewed
checked: 2026-12-16
sources:
  - https://learn.microsoft.com/en-us/advertising/guides/account-hierarchy-permissions?view=bingads-13
  - https://learn.microsoft.com/en-us/advertising/guides/entity-hierarchy-limits?view=bingads-13
  - https://learn.microsoft.com/en-us/advertising/msa-help/hlp_ba_conc_ssuserroles
  - https://learn.microsoft.com/en-us/advertising/msa-help/hlp_ba_conc_uet_faq
  - https://learn.microsoft.com/en-us/advertising/campaign-management-service/conversiongoal?view=bingads-13
  - https://learn.microsoft.com/en-us/advertising/msa-help/hlp_ba_conc_aboutagencyclientprocess
order: 1
---

| Level | Holds |
|---|---|
| **Customer**, also called a manager account | Users, billing, and UET tags, conversion goals and audiences that can be shared across its accounts |
| **Account** (ad account) | Campaigns, a payment method and a primary contact |
| **Campaign** | Budget, targeting, bid strategy, negative keywords |
| **Ad group** (asset group in Performance Max) | Keywords or audiences, and ads |

Whoever signs up becomes the Super Admin of a new customer. One login can be a user in several customers, with a different role in each.

## Sharing measurement across accounts

UET tags and audiences can be shared down a hierarchy, so one tag on a site can serve several ad accounts. A conversion goal's **scope** is either one account or the whole customer, and cannot be changed after creation; to change it, create a new goal and pause the old one.

## Agencies

An agency links to a client's ad account (or whole customer) by sending a client link request, which the client's Super Admin or Standard user accepts. The request says whether the client or the agency pays. Manager accounts can link to other manager accounts up to five levels deep, with no limit on the number of client accounts.

Microsoft recommends a link rather than adding agency staff as users. The link can be ended from the client side under **Settings → Direct managers → Unlink**, and staff turnover at the agency is then the agency's problem.

## Who should own it

Create the customer under your own business, make at least two of your own people Super Admin, and link agencies to it. Billing documents are visible to the account owner and the direct manager responsible for payment.
