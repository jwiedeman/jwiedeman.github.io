---
title: "Timeline"
summary: "From launch in 2012 to the merger with the Google tag in 2026, with the dates that explain old tutorials and old containers."
status: reviewed
checked: 2026-12-16
sources:
  - https://www.simoahava.com/analytics/trigger-guide-google-tag-manager/
  - https://analytics.googleblog.com/2012/10/google-tag-manager.html
  - https://support.google.com/tagmanager/answer/4620708
  - https://support.google.com/tagmanager/answer/17079602
  - https://support.google.com/tagmanager/answer/7582054
  - https://developers.google.com/tag-platform/tag-manager/server-side/release-notes
---

Use this to judge old advice. If a tutorial mentions something on the left, it was written before the date on the right.

| A tutorial says | Superseded |
|---|---|
| Rules and macros | 2014-2015, renamed triggers and variables in version 2 |
| Put the snippet after `<body>` | September 2016 |
| Universal Analytics tag, `ga()` | July 2023 |
| GA4 Configuration tag | September 5, 2023 |
| `gtag('config', ...)` in the page | Deprecated in 2026. Existing code keeps working |
| Head snippet plus `<noscript>` in the body | 2026 |

## Events

| Date | What happened |
|---|---|
| Oct 1, 2012 | Google launches Tag Manager, free |
| Mar 2014 | History listener, for sites that change screens without loading pages |
| Jun-Jul 2014 | Enhanced ecommerce support; tag priority; better preview |
| Oct 15, 2014 | Version 2 beta with a new interface; the API; container import and export for everyone |
| May 20, 2015 | New accounts are created in version 2 |
| Jul-Aug 2015 | Folders; tag sequencing |
| Nov 23, 2015 | Environments |
| Jan 21, 2016 | Automatic malware scanning |
| May 18, 2016 | App containers move to Firebase |
| Aug 29, 2016 | Workspaces, and the Edit permission |
| Sep 28, 2016 | Main snippet moves to `<head>` |
| Oct 24, 2016 | AMP containers |
| Mar 30, 2017 | API version 2 |
| Apr 26, 2017 | Approvals for Tag Manager 360 |
| Sep-Oct 2017 | YouTube, scroll depth and visibility triggers; Conversion Linker |
| Mar 16, 2018 | Zones for Tag Manager 360 |
| Mar 26, 2019 | Trigger groups; users must accept an invitation |
| May 23, 2019 | Custom templates |
| Oct 2, 2019 | Community Template Gallery |
| Jun 30, 2020 | Server-side tagging |
| Aug 4, 2020 | Consent mode (beta) |
| Nov 7, 2022 | Guide for hosting on Cloud Run, now preferred to App Engine |
| Jun 7, 2023 | Transformations in server containers |
| Sep 5, 2023 | GA4 Configuration tags become Google tags |
| Jun 27, 2024 | Tag Diagnostics |
| Jul 15, 2024 | Internet Explorer no longer supported |
| Apr 10, 2025 | Containers with Google Ads or Floodlight tags load a Google tag automatically |
| May 8, 2025 | First-party mode renamed Google tag gateway for advertisers |
| Dec 11, 2025 | Built-in variables for GA4 client and session IDs |
| Jul 1, 2026 | Simpler Overview page and navigation |
| Sep 17, 2026 | AI-suggested version names and descriptions |
| Oct 8, 2026 | `gtm.js` stops waiting for `gtag('config')` |
| Oct 12, 2026 | Destination tags and container-wide settings |
| Nov 17, 2026 | Google tags start becoming Tag Manager containers |
| Dec 8, 2026 | Country and region variables |

Announced for January 2027: the same change for sites with unsupported installations.

## Why it matters

GTM began as a way to avoid asking developers to paste scripts. Google's own tag (`gtag.js`) grew up beside it and did part of the same job, which left many sites with both. The 2026 changes [merge the two](doc:google-tag-manager/setup/google-tag#what-the-2026-merge-means): one kind of snippet, one interface, and the ID prefix deciding what may run. Check the date on anything you follow.
