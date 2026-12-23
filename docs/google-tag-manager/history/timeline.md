---
title: "Timeline"
summary: "From launch in 2012 to the merger with the Google tag in 2026, with the dates that explain old tutorials and old containers."
status: reviewed
checked: 2026-12-16
sources:
  - url: https://support.google.com/tagmanager/answer/4620708
  - url: https://analytics.googleblog.com/2012/10/google-tag-manager.html
    quotes:
      - "October 1, 2012"
      - "today, we're announcing our first release of Google Tag Manager"
      - "Google Tag Manager is a free tool"
  - url: https://www.simoahava.com/analytics/variable-guide-google-tag-manager/
    quotes:
      - "The current version of Google Tag Manager was released in October 2014."
      - "We moved away from the programming-centric concepts of Macros and Rules to the more tactile variables and triggers."
  - url: https://www.napkyn.com/blog/google-tag-manager-tag-diagnostics-troubleshooting-and-optimization-guide
    quotes:
      - "Launched on June 27, 2024"
  - url: https://ppc.land/google-tag-manager-starts-counting-back-button-visits-it-used-to-miss/
    quotes:
      - "according to an entry dated November 9, 2026 in the release notes for Google Tag Manager"
      - "On October 8, Google changed how Tag Manager container snippets handle gtag('config') commands"
      - "On November 17, eight days after the bfcache note, the release notes added an entry on \"Google tag and Google Tag Manager unification,\""
  - url: https://ppc.land/google-tag-manager-hands-tags-the-visitors-country-and-region/
    quotes:
      - "December 8, 2026: Google releases Visitor Country, Visitor Region and Geographic Match for web containers"
  - url: https://ppc.land/unsupported-google-tag-installs-get-the-tag-manager-upgrade-in-january-2027/
    quotes:
      - "Google first set out the plan on May 20, 2026"
      - "installations Google classes as unsupported will receive the upgrade in January 2027"
  - url: https://developers.google.com/tag-platform/gtagjs
    quotes:
      - "The gtag('config') command is deprecated and no longer included in default installation snippets."
      - "Existing snippets containing gtag('config') will continue to work for backward compatibility."
  - url: https://support.google.com/tagmanager/answer/17079602
  - url: https://support.google.com/tagmanager/answer/7582054
  - url: https://releasebot.io/updates/google/tag-manager
    quotes:
      - "This release updates the Google Tag Manager Overview page with a streamlined interface"
      - "automatically proposes a Version Name and Version Description"
      - "container snippets will initialize on container load, regardless of any gtag('config') commands"
      - "send data directly to Google measurement products"
      - "centralized settings management"
---

Use this to judge old advice. If a tutorial mentions something on the left, it was written before the date on the right.

| A tutorial says | Superseded |
|---|---|
| Rules and macros | 2014-2015, renamed triggers and variables in version 2[^3] |
| Put the snippet after `<body>` | September 2016 |
| Universal Analytics tag, `ga()` | July 2023 |
| GA4 Configuration tag | September 5, 2023 |
| `gtag('config', ...)` in the page | Deprecated in 2026. Existing code keeps working[^8] |
| Head snippet plus `<noscript>` in the body | 2026 |

## Events

Dates without a marker of their own come from Google's release notes.[^1]

| Date | What happened |
|---|---|
| Oct 1, 2012 | Google launches Tag Manager, free[^2] |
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
| Jun 27, 2024 | Tag Diagnostics[^4] |
| Jul 15, 2024 | Internet Explorer no longer supported |
| Apr 10, 2025 | Containers with Google Ads or Floodlight tags load a Google tag automatically |
| May 8, 2025 | First-party mode renamed Google tag gateway for advertisers |
| Dec 11, 2025 | Built-in variables for GA4 client and session IDs |
| May 20, 2026 | Google sets out the merger of the Google tag and Tag Manager[^7] |
| Jul 1, 2026 | Simpler Overview page[^11] |
| Sep 17, 2026 | AI-suggested version names and descriptions[^11] |
| Oct 8, 2026 | `gtm.js` stops waiting for `gtag('config')`[^11] |
| Oct 12, 2026 | Destination tags and container-wide settings[^11] |
| Nov 9, 2026 | Google tags that count history changes will also count pages restored from the back/forward cache[^5] |
| Nov 17, 2026 | Google tags start becoming Tag Manager containers[^5] |
| Dec 8, 2026 | Country and region variables[^6] |

Announced for January 2027: the same change for sites with unsupported installations.[^7]

## Why it matters

GTM began as a way to avoid asking developers to paste scripts. Google's own tag (`gtag.js`) grew up beside it and did part of the same job, which left many sites with both. The 2026 changes [merge the two](doc:google-tag-manager/setup/google-tag#what-the-2026-merge-means): one kind of snippet, one interface, and the ID prefix deciding what may run. Check the date on anything you follow.
