---
title: Events and metadata fields
summary: The event types Pendo collects and reports on, the frustration signals it derives, and the standard visitor and account metadata fields in the install script.
status: reviewed
checked: 2026-12-16
sources:
  - https://support.pendo.io/hc/en-us/articles/23335876011803-Events-overview
  - https://support.pendo.io/hc/en-us/articles/360032294151-Track-Events
  - https://support.pendo.io/hc/en-us/articles/18031691072667-Troubleshoot-installation-for-a-Pendo-implementation-that-uses-the-install-script
  - https://support.pendo.io/hc/en-us/articles/21326198721563-Choose-IDs-and-metadata
---

## Event types

| Type | Source | Retroactive | Shown in reports as |
|---|---|---|---|
| Page load | Web SDK, automatic | Yes | Pages you tag by URL rule |
| Click | Web SDK, automatic | Yes | Features you tag by CSS selector |
| Focus and other browser events | Web SDK, automatic | | Raw events |
| Track Event | `pendo.track()` or server API | No | Track Events, named by your code |
| Guide events | Guides shown, advanced, dismissed | | Guide metrics |

Every event carries visitor ID, account ID, time, URL, browser and operating system, and the remote IP (unless IP collection is off). Raw events can be inspected in Settings → Subscription settings → Applications → your app → **Raw Events** (sampled on busy apps).

## Frustration signals

| Signal | Meaning |
|---|---|
| Rage click | Several fast clicks in one area (also mobile, SDK 3.10.0+) |
| Error click | A click followed at once by a JavaScript error |
| Dead click | A click with no visible response |
| U-turn | Visiting a Page and returning to the previous one shortly after |

A Feature can be marked to ignore expected rage, error or dead clicks.

## Standard metadata fields

Set in `pendo.initialize()` or `pendo.identify()`:

| Object | Field | Use |
|---|---|---|
| `visitor` | `id` | Required for signed-in users; permanent |
| `visitor` | `email` | Recommended for Listen and NPS email |
| `visitor` | `full_name` | Recommended for Listen |
| `visitor` | `role` | Optional |
| `account` | `id` | Strongly recommended; permanent |
| `account` | `name` | Optional |
| `account` | `is_paying`, `monthly_value` | Recommended for Listen |
| `account` | `planLevel`, `planPrice` | Optional |

Any other fields can be added. Names must start with a letter or underscore and contain only letters, numbers and underscores; no spaces, and no `null` values.

## Anonymous visitor IDs

Visitors without an ID get one like `_PENDO_T_mvugjpoysuT`, stored in localStorage or a cookie.
