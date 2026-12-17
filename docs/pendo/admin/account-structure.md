---
title: Subscriptions and applications
summary: A subscription holds one or more applications (web, iOS, Android, extension), each with its own API key and settings; an organization level above can group several subscriptions.
status: reviewed
checked: 2026-12-16
sources:
  - https://support.pendo.io/hc/en-us/articles/360035077512-Multi-app-subscriptions
  - https://support.pendo.io/hc/en-us/articles/4431930555675-Organization-settings-overview
  - https://support.pendo.io/hc/en-us/articles/21326198721563-Choose-IDs-and-metadata
  - https://support.pendo.io/hc/en-us/articles/22832528657179-Global-data-hosting
  - https://support.pendo.io/hc/en-us/articles/360051268732-Subscription-data-retention
  - https://support.pendo.io/hc/en-us/articles/360057485431-Migrating-Pendo-data-to-new-subscriptions
order: 2
---

| Level | Holds |
|---|---|
| **Organization** (enterprise) | Several subscriptions; org-level admins, MAU across subscriptions, SAML domain verification, SCIM, CNAME, shared guide themes |
| **Subscription** | Users, roles, visitors, accounts, segments, data retention, and its data center |
| **Application** | One product on one platform, with its own API key (Public App ID), install settings, tags and guides |

Every subscription starts with one application. Adding apps makes it a **multi-app subscription**, where reports can cover all apps, a chosen set, or one, and users can have different roles per app.

## How to split

- Put the web app and mobile apps of one product in one subscription as separate applications, with the same visitor and account IDs, so a person and a customer account are recognized across them.
- Staging and production sharing the same IDs mix their data. Use exclude lists, ID prefixes in test, or a separate subscription for testing.
- A separate subscription is fully separate data. Moving an application and its history to another subscription, or a subscription to another data center, is a paid Professional Services job. Data in one application can never be split into two.

## Settings that matter early

- **Visitor and account IDs:** permanent.
- **Data center:** US, EU, Japan, Australia, or US1 for data that may only be accessed from the US; chosen per subscription.
- **Application Start Date:** data before it is deleted. Pendo moves it forward automatically for apps disabled more than 90 days.
- **Anonymous visitor data:** a subscription setting that affects MAU.
