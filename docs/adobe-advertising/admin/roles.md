---
title: Roles and permissions
summary: Search, Social, & Commerce uses four Admin Console product profiles, while Advertising DSP has its own user screen where invited users start read-only.
status: reviewed
checked: 2026-12-16
sources:
  - https://github.com/AdobeDocs/advertising.en/blob/main/help/search-social-commerce/user-administration.md
  - https://github.com/AdobeDocs/advertising.en/blob/main/help/dsp/admin/user-invite.md
  - https://github.com/AdobeDocs/advertising.en/blob/main/help/dsp/admin/advertiser-create.md
  - https://github.com/AdobeDocs/advertising.en/blob/main/help/dsp/introduction/sign-in.md
order: 2
---

The products manage access differently.

## Search, Social, & Commerce (new interface)

Access is managed in Adobe Admin Console under **Adobe Advertising, Search, Social, & Commerce**, with one product per client instance. There are four default product profiles, which cannot be edited or deleted:

| Profile | Can do | Give it to |
|---|---|---|
| **Read-Only Optimization** | See portfolios, simulations and campaigns; no edits | Stakeholders, finance |
| **Basic Optimization** | Manage portfolios and planning with basic settings, edit campaigns and objectives | Day-to-day campaign managers |
| **Expert Optimization** | Everything in Basic plus expert portfolio settings, spend recommendations and conversion settings | Senior search specialists |
| **Optimization Admin** | Everything, including creating new client instances | Almost nobody; Adobe warns against assigning it without a business reason |

Custom profiles can combine the granular permissions differently. Each profile name must be unique across all instances in the organization, so include the instance in the name (`Acme_US_ReadOnly`). Adobe advises user groups named for the rights they carry, with groups assigned to profiles.

Admin types are the usual Admin Console ones: system admins manage everything for the organization; product admins manage users and profiles for the product. You need some admin role to open the product in Admin Console.

The legacy interface used its own roles, among them administrator, Adobe account manager and agency account manager; some setup tasks, such as conversion feeds, are limited to those.

## Advertising DSP

DSP has its own user list, under **Settings → Users** (or **Settings → Account → Edit users**). Users see all advertisers in the account. New users have **read-only** access by default; read-only users cannot, for example, create advertisers. Only administrator users can invite, resend and uninvite. DSP is moving sign-in to Adobe IDs, so people can use one Adobe login for DSP and other Adobe products.

## Advertising Creative

Adobe's public Creative documentation used here does not describe its permission model; ask your Adobe team.
