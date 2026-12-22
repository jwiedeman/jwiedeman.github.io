---
title: Sitecore
summary: An enterprise content platform sold as self-hosted XM and XP, and as the hosted SitecoreAI service.
status: proven
checked: 2026-12-22
sources:
  - url: https://doc.sitecore.com/xp/en/developers/105/platform-administration-and-architecture/enable-disable-the-xdb-and-the-tracker.html
    quotes:
      - 'The XM Scaled packages only contain CMS-specific components'
  - url: https://doc.sitecore.com/xp/en/developers/105/platform-administration-and-architecture/tracking-and-personalization.html
    quotes:
      - 'the Sitecore Tracker can persist information on visitors and their activities on your channels as identifiable contacts and interactions'
      - 'rules built into the Sitecore rendering engine to personalize and present content'
  - url: https://doc.sitecore.com/xp/en/developers/104/what%27s-new/deprecated-features-in-xp-10-4.md
    quotes:
      - 'There will not be a new version of Sitecore Experience Commerce released with Sitecore XP 10.4.'
      - 'will not be able to upgrade their SXP/XC solution to 10.4'
      - 'support Sitecore XC releases up to 10.3'
  - url: https://doc.sitecore.com/sai/en/developers/sitecoreai/index.html
    quotes:
      - 'SitecoreAI is a cloud-native, SaaS, hybrid headless digital experience platform (DXP).'
      - 'The headless aspect means that the content and presentation (front-end) are kept separate.'
      - 'The open-source Content SDK provides a starter Next.js application'
      - 'integrate SitecoreAI content or Sitecore XM/XP content into their ASP.NET Core applications'
      - 'In SitecoreAI, you publish your content to Experience Edge.'
      - 'Every time you deploy, the CM instance is updated to the latest version.'
  - url: https://developers.sitecore.com/sitecoreai/faq
    quotes:
      - 'The global launch of SitecoreAI takes place on November 10, 2025. All XM Cloud customers will be upgraded automatically.'
      - 'XP and XM customers will continue to be fully supported'
  - url: https://doc.sitecore.com/sai/en/developers/sitecoreai/sitecoreai/limitations-and-restrictions.html
    quotes:
      - 'XP/xConnect/xDB functionality including existing personalization rules (a new embedded personalization experience is available for SitecoreAI)'
      - 'Marketing applications, including Experience Analytics, Experience Profile'
      - 'SXA with MVC, and SXA Search components'
      - 'Sitecore Forms. Use SitecoreAI Forms instead.'
      - 'Custom search indexes'
      - 'IP Geolocation. Alternatives include Personalization in SitecoreAI Page builder and the Sitecore Cloud SDK. MVC'
      - 'Email Experience Manager (EXM)'
  - url: https://developers.sitecore.com/downloads/Sitecore_Experience_Platform/105/Sitecore_Experience_Platform_105/Release_Notes
    quotes:
      - '2026-08-05: Released Sitecore Experience Platform 10.5.0.'
      - 'Sitecore XP 10.5 targets .NET Framework 4.8.1.'
      - 'Sitecore 10.5 container images are built on Windows Server 2022 (ltsc2022) and Windows Server 2025 (ltsc2025) only.'
  - url: https://doc.sitecore.com/xp/en/developers/105/what%27s-new/deprecated-features-in-xp-10-5.html
    quotes:
      - 'Sitecore Experience Platform 10.5 supports SQL Server 2022 and SQL Server 2025.'
      - 'Solr 8 and Solr 9 no longer supported'
  - url: https://endoflife.ai/article-sitecore-10-0-10-1-eol
    quotes:
      - 'Sitecore 10.5: Mainstream Support ends 2029-12-31; Extended Support ends 2032-12-31'
      - 'Sitecore 10.4: Mainstream Support ends 2027-12-31; Extended Support ends 2030-12-31'
      - 'Sitecore 10.3: Mainstream Support ends 2025-12-31; Extended Support ends 2028-12-31'
      - 'Sitecore 10.2: Mainstream Support ends 2024-12-31; Extended Support ends 2027-12-31'
      - 'Sitecore 10.1: Mainstream Support ends 2023-12-31; Extended Support ends 2026-12-31'
      - 'Sitecore 10.0: Mainstream Support ends 2023-12-31; Extended Support ends 2026-12-31'
      - 'security updates in that phase are no longer listed as included'
---

"Sitecore" can mean quite different products, and the answer to most technical questions depends on which one you run:

| Product | What it is | Who renders the page |
|---|---|---|
| XM | Self-hosted .NET content management, without the marketing database[^1] | Sitecore, or a separate front end[^4] |
| XP | XM plus the tracker, which stores visitors and their activity as contacts and interactions, and personalizes from them[^2] | Same as XM |
| XC | Commerce add-on for XP. It stops at 10.3, and a site that uses it cannot move to XP 10.4[^3] | Same as XP |
| SitecoreAI | Hosted service that keeps content and front end separate[^4] | Your front end. Sitecore's starter is a Next.js app built with the Content SDK[^4] |

SitecoreAI replaced XM Cloud on November 10, 2025, and existing customers were moved over automatically.[^5] Older documentation that says XM Cloud is about the same service. XM and XP remain supported products.[^5]

Sitecore suits large organizations with developers on hand, many sites or languages, and strict editorial workflow. A small team gets little from it that a simpler CMS would not give.

## Moving to SitecoreAI is a rebuild

The editing tools look familiar, but much of what surrounds them in XP does not exist in SitecoreAI. The following are absent:[^6]

- xDB, xConnect and existing personalization rules, which must be recreated in SitecoreAI's own personalization
- Experience Analytics, Experience Profile and the other marketing applications
- Email Experience Manager
- SXA's MVC renderings and its search components
- Sitecore Forms, which SitecoreAI Forms replaces
- custom search indexes

A site rendered by Sitecore itself needs a new front end, because SitecoreAI has no MVC.[^6] Content goes to Experience Edge, a hosted API, and the front end reads it from there.[^4] There is no version to choose either: the environment gets the latest release each time you deploy.[^4]

## Which self-hosted version

XP 10.5 came out on August 5, 2026, and targets .NET Framework 4.8.1.[^7] Check the servers before planning an upgrade: it needs SQL Server 2022 or 2025 and Solr 10,[^8] and its container images need a Windows Server 2022 or 2025 host.[^7]

These dates come from endoflife.ai, a third-party tracker that cites Sitecore's support article KB0641167:[^9]

| Version | Mainstream support ends | Extended support ends |
|---|---|---|
| 10.5 | December 31, 2029 | December 31, 2032 |
| 10.4 | December 31, 2027 | December 31, 2030 |
| 10.3 | December 31, 2025 | December 31, 2028 |
| 10.2 | December 31, 2024 | December 31, 2027 |
| 10.0 and 10.1 | December 31, 2023 | December 31, 2026 |

The same tracker reports that since June 2026 Sitecore no longer lists security updates as part of extended support.[^9] Confirm with Sitecore what your contract covers if you run 10.3 or older.
