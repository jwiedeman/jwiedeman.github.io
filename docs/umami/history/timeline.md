---
title: Timeline
summary: Umami 1.0 shipped in October 2020. Version 2 (April 2023) added teams and event data, version 3 (November 2025) dropped MySQL, and the 3.x releases of 2026 added boards, session replays, heatmaps and error tracking.
status: proven
checked: 2026-12-22
sources:
  - url: https://umami.is/blog/umami-today-2026
    quotes:
      - "Umami started in 2020 as a simple, open-source alternative to Google Analytics."
      - "Posted by Mike Cao"
  - url: https://github.com/umami-software/umami/tags?after=v1.2.0
    quotes:
      - "v1.0.0 Legend labels Oct 22, 2020"
  - url: https://github.com/umami-software/umami/releases/tag/v2.0.0
    quotes:
      - "17 Apr 20:35"
      - "The new teams feature allows you to share websites with other users without having to create a Share URL."
      - "The event data feature has been completely redesigned."
      - "you will need to migrate your data in a separate step"
  - url: https://github.com/umami-software/umami/tags?after=v2.1.0
    quotes:
      - "Apr 17, 2023 dfae0c1"
  - url: https://umami.is/blog/improved-teams-collaboration
    quotes:
      - "February 15th, 2024"
      - "Teams are now a completely separate entity that owns websites."
  - url: https://umami.is/blog/umami-v2.18.0
    quotes:
      - "May 15th, 2025"
      - "In this release of Umami, we are introducing a new Attribution report, distinct IDs, a new tracker attribute and more!"
  - url: https://umami.is/blog/umami-v3
    quotes:
      - "November 6th, 2025"
      - "This release comes with a new interface"
  - url: https://github.com/umami-software/umami/releases/tag/v3.0.0
    quotes:
      - "Umami v3 no longer supports MySQL as a database option, only PostgreSQL."
      - "Umami v3 introduces two additional elements you can use for tracking, links and pixels."
  - url: https://umami.is/blog/year-in-review-2025
    quotes:
      - "In late 2025, a serious React vulnerability was discovered that affected many Next.js applications, including Umami."
  - url: https://umami.is/blog/umami-v3.1
    quotes:
      - "March 18th, 2026"
      - "Today we are excited to announce the release of Umami v3.1 to Umami Cloud."
  - url: https://github.com/umami-software/umami/releases/tag/v3.1.0
    quotes:
      - "16 Apr 23:42"
      - "including the much-anticipated Boards and Session Replay"
  - url: https://umami.is/blog/umami-v3.2
    quotes:
      - "June 24th, 2026"
      - "The headline feature in v3.2 is Heatmaps"
  - url: https://umami.is/blog/umami-v3.3
    quotes:
      - "August 11th, 2026"
      - "The headline feature in v3.3 is two-factor authentication"
  - url: https://umami.is/blog/umami-v3.4
    quotes:
      - "September 16th, 2026"
      - "Umami v3.4 introduces support for the Model Context Protocol (MCP)"
  - url: https://umami.is/blog/umami-v3.5
    quotes:
      - "November 11th, 2026"
      - "This release brings browser error tracking to Umami"
  - url: https://umami.is/docs/updates
    quotes:
      - "Umami no longer falls back to DATABASE_URL when APP_SECRET is missing, and will not start without it."
      - "The default password must be replaced."
  - url: https://github.com/umami-software/umami/releases/tag/v3.5.1
    quotes:
      - "02 Dec 23:12"
  - url: https://github.com/umami-software/umami/blob/v1.0.0/LICENSE
    quotes:
      - "MIT License Copyright (c) 2020 Mike Cao"
  - url: https://github.com/umami-software/umami/blob/v3.5.1/LICENSE
    quotes:
      - "MIT License Copyright (c) 2022 Umami Software, Inc."
---

Umami 1.0 came out in October 2020,[^2] and Umami has been on version 3 since November 2025.[^7]

| Date | Event |
|---|---|
| October 22, 2020 | Version 1.0.0[^2] |
| April 17, 2023 | Version 2.0.0,[^4] with teams and redesigned event data. Moving from version 1 needed a separate data migration[^3] |
| February 2024 | Teams own websites, instead of members lending theirs to the team[^5] |
| May 2025 | Version 2.18: attribution report and Distinct IDs[^6] |
| November 2025 | Version 3: new interface,[^7] links and pixels. MySQL support ends[^8] |
| Late 2025 | A serious React vulnerability affects Umami along with many other Next.js applications.[^9] See [updates](doc:umami/setup/self-host#updates) for the versions that fix it |
| March 2026 | Version 3.1 on Cloud;[^10] self-hosters get it on April 16. Boards and session replays[^11] |
| June 2026 | Version 3.2: heatmaps[^12] |
| August 2026 | Version 3.3: two-factor login[^13] |
| September 2026 | Version 3.4: MCP server for AI assistants[^14] |
| November 2026 | Version 3.5: error tracking.[^15] `APP_SECRET` and a changed admin password become mandatory[^16] |
| December 2, 2026 | Version 3.5.1,[^17] the latest on December 22, 2026 |

## Who owns it

Mike Cao published Umami in 2020 as a simple alternative to Google Analytics, first under his own name.[^1][^18] The copyright now belongs to Umami Software, Inc.[^19] The license has been MIT in both cases,[^18][^19] so anyone may run a changed copy as a service without publishing the changes.
