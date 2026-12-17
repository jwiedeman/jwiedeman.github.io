---
title: Roles
summary: Microsoft Advertising has four user roles. Super Admin controls billing and all users, Standard users run campaigns and manage most users, Advertiser Campaign Managers run campaigns, and Viewers read.
status: reviewed
checked: 2026-12-16
sources:
  - https://learn.microsoft.com/en-us/advertising/msa-help/hlp_ba_conc_ssuserroles
  - https://learn.microsoft.com/en-us/advertising/guides/account-hierarchy-permissions?view=bingads-13
  - https://learn.microsoft.com/en-us/advertising/msa-help/hlp_ba_conc_aboutagencyclientprocess
order: 2
---

| Role | Can do | Give it to |
|---|---|---|
| **Super Admin** | Everything in every account: billing, payment methods, account details, all users including other Super Admins, links to manager accounts | Two or three owners |
| **Standard User** | Manage campaigns and some billing on chosen accounts; add or remove Standard Users, Advertiser Campaign Managers and Viewers. Cannot touch Super Admins or payment methods, or create or delete accounts | Day-to-day managers |
| **Advertiser Campaign Manager** | Add, edit and delete campaigns in chosen accounts; see payment methods; no user or billing tasks | People who only run ads |
| **Viewer** | Read only, including reports | Analysts, finance |

A Super Admin sees every account in the customer; the other roles see only the accounts they are given. Only Super Admins and Standard Users can be an account's primary contact, which receives critical notices such as paused campaigns and low prepaid balance.

An **Aggregator** role exists for resellers who manage advertisers through the API. It is granted by request, not chosen in the interface.

## Agencies

Agency staff working through a client link act with their role in the agency's customer, limited by the link. A Super Admin on a linked customer is restricted when the link is Standard rather than Administrative. Review links under **Settings → Direct managers** as well as your user list.

## Keep two Super Admins

Only a Super Admin can manage Super Admins and payment methods. If your only Super Admin leaves, nobody in the account can appoint another; expect to go through Microsoft Advertising support, which Microsoft does not document as a process.
