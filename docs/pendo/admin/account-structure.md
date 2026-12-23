---
title: Subscriptions and applications
summary: A subscription holds one or more applications, each with its own Public App ID, tags and guides; visitors, accounts, users and segments are shared across the subscription, and an organization level can sit above several subscriptions.
status: proven
checked: 2026-12-22
sources:
  - url: https://support.pendo.io/hc/en-us/articles/360035077512-Multi-app-subscriptions
    quotes:
      - "Every Pendo subscription has a default application and can contain additional applications"
      - "adding a mobile app creates an iOS app and an Android app that share one Public App ID and one Scheme ID"
      - "Visitors, Accounts, Product Areas, segments, reports, internal users, and integrations are processed and stored at the subscription level"
      - "Events, Pages, Features, tags, guides, and feedback requests are collected, processed, and stored at the application level"
      - "The same Visitor ID must always identify the same end user in every app"
      - "metadata from one app can overwrite metadata from another"
      - "prefix each app's field with the app name or abbreviation"
      - "Users aren't shared between subscriptions"
      - "A subscription is located in a specific region: US, EU, and so on"
  - url: https://support.pendo.io/hc/en-us/articles/4431930555675-Organization-settings-overview
    quotes:
      - "Organization settings are a configuration level above subscription settings"
      - "Organization settings access, granted by Pendo"
      - "depends on which of the above-listed features you're contracted for"
      - "Verify your domain, which is needed for setting up SAML SSO"
      - "Build shared guide themes and layouts between subscriptions"
  - url: https://support.pendo.io/hc/en-us/articles/360057485431-Migrating-Pendo-data-to-new-subscriptions
    quotes:
      - "You can't split data from one Pendo application into multiple Pendo applications"
      - "excluding the default application, which can't be moved"
      - "between subscriptions within the same data center environment through a paid Professional Services engagement"
      - "we can migrate your existing Pendo data across environments as a paid Professional Services engagement"
  - url: https://support.pendo.io/hc/en-us/articles/360031862352-Pendo-in-multiple-environments-for-development-and-testing
    quotes:
      - "such as Dev, QA, and Prod, use the same Public App ID value in all of them"
      - "This allows you to filter out the data from your lower environments"
order: 2
---

| Level | Holds |
|---|---|
| **Organization** (optional) | Access settings and shared content for one or more subscriptions: MAU totals, domain verification for SAML, SCIM, CNAME, shared guide themes[^2] |
| **Subscription** | Visitors, accounts, segments, reports, internal users and integrations, all in one data region[^1] |
| **Application** | Events, Pages, Features, tags and guides[^1] |

Pendo has to grant access to organization settings, and the tabs you see depend on your contract.[^2]

An application is normally one product on one platform, with its own **Public App ID** (the key in the install script). Mobile is the exception: adding a mobile app creates an iOS app and an Android app that share one.[^1]

## One subscription or several

Use one subscription for products that share users. The same visitor ID must then mean the same person in every app. If two apps number their users independently, visitor `1234` becomes one confused record, and metadata from one app can overwrite the other's. Make the IDs unique first, or use separate subscriptions.[^1]

Metadata is shared too. If each app has its own idea of `role`, send `appAcmeRole` and `appBetaRole` rather than two versions of one field.[^1]

Separate subscriptions share nothing, including internal users.[^1] Choose them when the data must be kept apart by law, contract or region.

## Test and production

Pendo's advice is one Public App ID for dev, QA and production, with the test traffic filtered out by an exclude list.[^4] That way a Page or Feature is tagged once. The cost is that a missing exclude entry puts test clicks in production reports, so add the entries before the first test deploy.

## Changes that are hard to undo

- Data collected in one application can never be split into two.[^3]
- An application and its history can move to another subscription in the same region, but only as a paid Professional Services job, and never the default application.[^3]
- Moving to another data region is also paid work.[^3] Pick the region when you sign; the choices are in [consent and privacy](doc:pendo/setup/consent#where-data-is-stored).
