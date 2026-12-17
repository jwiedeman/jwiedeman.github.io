---
title: Microsoft Clarity
summary: Microsoft's free tool for session recordings, heatmaps and a behavior dashboard on websites and mobile apps; there is no paid plan, and Microsoft keeps and may use the data.
status: reviewed
checked: 2026-12-16
sources:
  - https://learn.microsoft.com/en-us/clarity/setup-and-installation/about-clarity
  - https://learn.microsoft.com/en-us/clarity/faq
  - https://learn.microsoft.com/en-us/clarity/setup-and-installation/clarity-api
  - https://learn.microsoft.com/en-us/clarity/setup-and-installation/data-retention
  - https://learn.microsoft.com/en-us/clarity/setup-and-installation/clarity-data
  - https://learn.microsoft.com/en-us/clarity/setup-and-installation/clarity-cookies
  - https://learn.microsoft.com/en-us/clarity/mobile-sdk/mobile-sdk-overview
  - https://github.com/microsoft/clarity
---

Clarity records what visitors do on a website or in an app and shows it three ways: individual session recordings, heatmaps of clicks and scrolling, and a dashboard of behavior signals such as rage clicks, dead clicks and quick backs. It is free, with no paid tier and no traffic cap on the dashboard.

## How it works

1. You sign in at clarity.microsoft.com and create a **project** for each site. Each project has a project ID and its own tracking code.
2. The tag loads from `www.clarity.ms`, sets first-party cookies (with consent where required), and sends page structure, page changes and interactions to `clarity.ms/collect`.
3. Recordings are rebuilt from that data in Clarity's player; they are not video. Heatmaps and dashboard metrics are computed from the same data.
4. Apps use a separate [mobile SDK](doc:microsoft-clarity/setup/mobile-apps) that captures drawing commands instead of page structure.

The browser code is open source under the MIT license, so you can read exactly what it collects.

## What it captures

| Captured | Not captured |
|---|---|
| Page structure and changes, clicks, scrolls, mouse movement, resizes, text selection | Text typed into inputs and drop-down choices, in every masking mode |
| JavaScript and image errors, performance timings | Content inside third-party iframes and `<canvas>` |
| Page URL, referrer, device, browser, OS, country | Numbers and email addresses in page text, under the default masking mode |
| Events, tags and IDs you send with the client API | Content you mask with `data-clarity-mask` |

## What it costs you instead of money

- **Microsoft is a controller of the data.** Clarity's FAQ says it acts as a data controller and that Microsoft has access to the data. Clarity sets Microsoft cookies such as `MUID` alongside its own, and can share data with Microsoft Advertising when ad consent is granted.
- **Short history.** Recordings are kept [[fact:microsoft-clarity#playback_retention]]. Heatmap and dashboard data, and recordings you label or favorite, are kept [[fact:microsoft-clarity#long_retention]].
- **Recordings are capped.** Clarity keeps up to [[fact:microsoft-clarity#recordings_per_day]] recordings and samples above that. The FAQ also promises "no sampling"; read together with the API reference, that holds for dashboard counts, not for recordings. See [Limits](doc:microsoft-clarity/reference/limits).
- **No per-person deletion.** You cannot delete one visitor's data or one recording; only the whole project.
- **Consent rules.** For visitors in [[fact:microsoft-clarity#consent_regions]], Clarity sets no cookies without a consent signal, and every page view becomes its own session. See [Cookies and consent](doc:microsoft-clarity/setup/consent).

## When to use something else

- **The site or app is aimed at people under 18.** Microsoft says Clarity should not be used there.
- **You need recordings older than a month**, or the ability to delete one person's data.
- **You cannot let a vendor act as controller of visitor data.**
- **You need exact conversion counts.** Clarity is a behavior tool, not an analytics ledger.

Start with [installing the tag](doc:microsoft-clarity/setup/install), then check [masking](doc:microsoft-clarity/setup/masking).
