---
title: Consent and privacy
summary: Initialize Pendo only after consent, mark people who object as Do Not Process, turn off IP and location collection, block text and attributes, and choose the US, EU, Japan or Australia data center.
status: reviewed
checked: 2026-12-16
sources:
  - https://support.pendo.io/hc/en-us/articles/17541315915035-Data-collection-prevention-strategies
  - https://support.pendo.io/hc/en-us/articles/19310195851931-Opt-out-of-tracking-with-DNP
  - https://support.pendo.io/hc/en-us/articles/22832528657179-Global-data-hosting
  - https://support.pendo.io/hc/en-us/articles/360031869612-General-Data-Protection-Regulation-GDPR
  - https://support.pendo.io/hc/en-us/articles/360041032971-Cookies-and-local-storage
  - https://support.pendo.io/hc/en-us/articles/360057485431-Migrating-Pendo-data-to-new-subscriptions
order: 5
---

## Wait for consent

Pendo's general method is to not call `pendo.initialize()` until a condition is met, such as your consent tool reporting analytics consent. Until then nothing is collected. If consent is later refused, stop initializing and mark the visitor Do Not Process.

## Do Not Process (DNP)

DNP stops all future events, guides and replays for a visitor or account; nothing is collected or stored for them afterwards.

- **In Pendo:** People → Visitors (or Accounts) → open the record → tick **Do Not Process**.
- **By API:** set `donotprocess` to `true` on `https://app.pendo.io/api/v1/metadata/:kind/pendo/value/:id/donotprocess` through Pendo's API.

DNP keeps past data. To erase it too, [delete the visitor or account](doc:pendo/admin/data-retention).

DNP differs from an **exclude list**, which still collects and stores data but hides it from reports (and from MAU if all of a visitor's events are excluded).

## IP addresses and location

A subscription admin can turn off **IP address and geolocation collection** in Settings → Subscription settings → Security and privacy. Data already collected stays until support removes it.

## Cookies and storage

Web SDK 2.28.0 and later use localStorage first and first-party cookies only as a fallback. Turning storage off entirely is possible but creates a new anonymous visitor ID on every page load and can show guides repeatedly.

## Text, attributes and URLs

Use `excludeAllText`, the `pendo-ignore` class, the attribute blocklist and URL transforms; see [track events](doc:pendo/setup/track-events#keep-data-out). Pendo also suggests clearing metadata when a user signs out.

## Where data is stored

Pendo runs on Google Cloud in separate environments: US (default), EU, Japan and Australia, plus US1 for data that may only be accessed from the US. Data is not replicated between them. Choose the environment when the subscription is set up; moving later is a paid migration.
