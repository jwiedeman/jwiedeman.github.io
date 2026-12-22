---
title: Kentico Xperience
summary: A .NET content management and marketing platform that exists as two separate products, the older Xperience 13 and the current Xperience by Kentico.
status: proven
checked: 2026-12-22
recheck: 2027-01-01
sources:
  - url: https://www.kentico.com/services/support/support-lifecycle
    quotes:
      - 'During this period, we will issue releases only in the form of security hotfixes.'
      - 'From January 1, 2027: We will cease all support, maintenance, updates, releases, hotfixes, patches, repairs (including security repairs)'
      - 'End of 2022 for MVC and end of 2023 for Portal Engine'
  - url: https://docs.kentico.com/documentation/developers-and-admins/installation/support-policy
    quotes:
      - 'Refreshes are planned for every month'
      - 'Each release is supported for at least 12 months from its release date, up to a maximum of 24 months for releases in October.'
      - 'larger updates that add new features'
      - 'Kentico always adds fixes and new features as part of the latest release of Xperience by Kentico, even if an issue is reported for an older release.'
  - url: https://docs.kentico.com/documentation/developers-and-admins/upgrade-to-xperience-by-kentico
    quotes:
      - 'sites are no longer used in Xperience by Kentico. Instead, websites are represented by website channels.'
      - 'the Page API and data structure is completely different'
      - 'Consists of two separate applications'
      - 'Both the live site and administration run as a single application'
      - 'Migrate your data and content from the old project using the Kentico Migration Tool.'
      - 'Manually transfer any code, customizations, and any unsupported content'
      - 'customizations of the Kentico Xperience 13 administration UI are incompatible'
  - url: https://docs.kentico.com/guides/upgrade-to-xbyk/upgrade-from-kx13/adjust-your-code-and-adapt
    quotes:
      - 'A few KX13 features have no direct counterpart in Xperience by Kentico at the moment.'
      - 'both run through integrations'
      - 'Scoring rules and persona assignment require a custom implementation'
      - "Custom conversions and test variants from KX13 don't carry over"
      - 'posts and social campaigns managed from the KX13 administration move to dedicated social tools outside Xperience'
  - url: https://docs.kentico.com/documentation/developers-and-admins/installation/system-requirements
    quotes:
      - 'You can run Xperience on operating systems that support .NET 10, including Windows, macOS, and various Linux distributions.'
      - "We recommend hosting your projects in Kentico's SaaS"
      - 'Tools that support ASP.NET Core development with the .NET 10 SDK'
      - 'Microsoft SQL Server 2019 or newer'
      - 'We recommend SQL Server 2025.'
      - 'SQL Server 2019 and 2022 are deprecated, and support for them is planned to be removed in the next major version.'
      - 'If you want to host your Xperience by Kentico applications in a private cloud environment'
  - url: https://docs.kentico.com/documentation/developers-and-admins/installation/licenses
    quotes:
      - 'Private cloud licenses are available in two license tiers'
      - 'Standard and Advanced. Activate Xperience by registering your license keys'
      - 'Your license sets how many standard channels and how many microchannels your project can use.'
      - 'contains at most 20 items in website and headless channels, or at most 5 emails in email channels'
  - url: https://docs.kentico.com/documentation/developers-and-admins/digital-marketing-setup/content-personalization
    quotes:
      - 'Widget personalization requires the Xperience by Kentico Advanced license tier.'
      - 'Develop widgets and sections that allow website editors to add the required content.'
  - url: https://docs.kentico.com/documentation/developers-and-admins/development/content-retrieval/retrieve-headless-content
    quotes:
      - 'Features described on this page require the Xperience by Kentico Advanced license tier.'
  - url: https://docs.kentico.com/documentation/developers-and-admins/configuration/website-channel-management
    quotes:
      - 'Open the Channel management application in the Xperience administration.'
  - url: https://docs.kentico.com/13/managing-users/user-management
    quotes:
      - 'Access applications that are restricted to global administrators (typically those that affect the entire system, for example Sites)'
  - url: https://docs.kentico.com/13/release-notes-xperience-13
    quotes:
      - 'The Portal Engine and ASPX template development models for websites are no longer supported.'
      - 'Web parts can no longer be used to build website pages. They remain in the system as components for administration interface pages.'
---

Kentico sells a .NET platform that combines a content management system with marketing features such as contacts, forms, email and personalization. Two products have nearly the same name, and advice for one is usually wrong for the other:

| | Kentico Xperience 13 | Xperience by Kentico |
|---|---|---|
| State | Security fixes only in 2026. All support stops after [[fact:kentico#kx13_support_ends]][^1] | Current. New features are planned monthly[^2] |
| Structure | Two applications, one for the live site and one for the administration[^3] | One application for both[^3] |
| Websites are called | Sites | Website channels[^3] |

Version 12 is already out of support: since the end of 2022 for MVC sites and the end of 2023 for Portal Engine sites.[^1] Instructions for building pages from web parts are for Portal Engine. Version 13 dropped it and keeps web parts only inside its administration.[^11]

## Tell which one you have

Look at the administration. If website settings are in an application called **Channel management**, it is Xperience by Kentico.[^9] If there is a **Sites** application, it is Xperience 13 or older, but in 13 only global administrators can open it.[^10] If you see neither, ask an administrator to look, since your account may lack the permission.

## Leaving Xperience 13

This is a migration to another product, not an update. Kentico's Migration Tool moves data and content, but code and customizations are moved by hand. The API for pages is completely different, and changes made to the old administration interface do not work in the new one.[^3]

Some features have no direct replacement.[^4] Check these before you agree a budget:

- **Web analytics and A/B testing** now come from outside tools, added with [Kentico's tag package](doc:kentico/setup/add-scripts). Old conversions and test variants do not carry over.[^4]
- **Personas and lead scoring** need custom code.[^4]
- **Social posting** moves to a separate tool.[^4]

## What the current product needs

It runs on .NET 10, on Windows, macOS or Linux, with Microsoft SQL Server. Kentico recommends SQL Server 2025. Versions 2019 and 2022 still work, but the next major version is due to drop them. It also recommends its own hosting, but you can run it on yours.[^5] You need developers, because the widgets and sections that editors use are written in code.[^7]

A release is supported for 12 to 24 months, but fixes go only into the newest one.[^2] Plan for regular updates: a bug you report in an older release is fixed only by updating.

If you host it yourself, the license comes in two tiers, Standard and Advanced.[^6] Personalized widgets[^7] and headless delivery[^8] need Advanced. Licenses also limit the number of channels, and count a smaller kind, the microchannel, separately. It holds at most 20 items, or 5 emails if it is an email channel.[^6]

## When to choose something else

It suits organizations that already work in .NET and want content and marketing tools from one supplier. Without a .NET team or agency, every new page layout becomes an outside job. If you only need a blog or a brochure site, a hosted site builder does the job without a developer.
