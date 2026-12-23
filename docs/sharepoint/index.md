---
title: SharePoint
summary: SharePoint is Microsoft's platform for intranets, team sites and document storage. It cannot host a public website, and its modern pages do not accept pasted scripts.
status: proven
checked: 2026-12-22
sources:
  - url: https://support.microsoft.com/en-us/office/what-is-sharepoint-97b915e6-651b-43b2-827d-fb25777f446f
    quotes:
      - "A cloud-based service, hosted by Microsoft, for businesses of all sizes."
      - "Organizations can deploy and manage SharePoint Server on-premises"
  - url: https://techcommunity.microsoft.com/blog/microsoft365insiderblog/microsoft-sharepoint-turns-25/4505368
    quotes:
      - "Launched in March 2001, SharePoint introduced a new way to store, share, and work together on content in one place."
  - url: https://support.microsoft.com/help/3027254
    quotes:
      - "removing the ability to create a public website after the changeover date of March 9, 2015"
      - "On March 31, 2018, Microsoft will delete all public sites that have been postponed."
  - url: https://learn.microsoft.com/en-us/microsoft-365/solutions/collaborate-in-site
    quotes:
      - "Note that the site can't be shared with unauthenticated people (Anyone setting), but individual files and folders can."
  - url: https://learn.microsoft.com/en-us/sharepoint/modern-experience-sharing-permissions
    quotes:
      - "Each team site, by default, is part of a Microsoft 365 group"
      - "Communication sites are for broadcasting news and status across the organization."
      - "Hub sites are team sites or communication sites that the administrator has configured as the center of a hub."
  - url: https://learn.microsoft.com/en-us/sharepoint/dev/general-development/overview-of-the-sharepoint-page-model
    quotes:
      - "This extensibility option is only available for classic SharePoint experiences. You cannot use this option with modern experiences in SharePoint Online"
      - "Master pages define the shared framing elements"
  - url: https://learn.microsoft.com/en-us/microsoft-365/enterprise/modern-custom-extensions
    quotes:
      - "Application Customizers adds scripts to the page, and accesses well-known HTML element placeholders and extends them with custom renderings."
  - url: https://support.microsoft.com/en-us/office/view-usage-data-for-your-sharepoint-site-2fa8ddc2-c4b3-4268-8d26-a772dc55779e
    quotes:
      - "To view usage data for your site, select the settings gear"
      - "Site admins, owners, members, and visitors can view site usage data."
      - "Guest users with Site Owner permissions will not have access to site analytics or site usage data."
      - "You can review daily unique viewer trends on your site for the last 7 days, last 30 days, and last 90 days."
      - "For popular content on the site (news posts, documents and pages), the report is for the last 7 days."
      - "User activity reflected in the report will not include usage data collected in the last 60 minutes."
  - url: https://techcommunity.microsoft.com/blog/spblog/whats-new-for-sharepoint-server---march-2024/4082490
    quotes:
      - "On July 14, 2026, both of these products will reach end of support."
      - "no longer be eligible to receive support of any kind, including security updates"
  - url: https://learn.microsoft.com/en-us/lifecycle/products/sharepoint-server-subscription-edition
    quotes:
      - "SharePoint Server Subscription Edition follows the Modern Lifecycle Policy."
      - "11/2/2021 8:00:00 AM In Support"
  - url: https://www.theregister.com/2026/02/03/microsoft_retires_sharepoint_onedrive_standalone/
    quotes:
      - "is retiring the standalone SharePoint Online (SPO) plan 1 and plan 2"
      - "service will continue until December 2029. Sales will cease on May 31st, 2026, and Microsoft won’t renew contracts for the services as of January 2027."
  - url: https://learn.microsoft.com/en-us/lifecycle/products/sharepoint-server-2016
    quotes:
      - "SharePoint Server 2016 5/1/2016 8:00:00 AM 7/14/2021 6:59:59 AM 7/15/2026 6:59:59 AM"
  - url: https://learn.microsoft.com/en-us/lifecycle/products/sharepoint-server-2019
    quotes:
      - "SharePoint Server 2019 10/22/2018 8:00:00 AM 1/10/2024 6:59:59 AM 7/15/2026 6:59:59 AM"
recheck: 2027-01-31
---

SharePoint is Microsoft's platform for intranets, team sites and document libraries. **SharePoint Online** is the cloud service in Microsoft 365, and **SharePoint Server** is the version you run yourself.[^1] The product dates from March 2001.[^2]

## When not to use it

Do not choose it for a public website. Microsoft stopped offering public sites to new customers in March 2015 and set 31 March 2018 for deleting the last ones.[^3] Today a file or folder can be opened to anyone with a link, but a site cannot.[^4] Use an ordinary content management system for marketing pages.

## Kinds of site

| Site | Use | Access comes from |
|---|---|---|
| Team site | A group working together | Its Microsoft 365 group, by default |
| Communication site | News and pages for many readers | SharePoint's own Owners, Members and Visitors groups |
| Hub site | Joins related sites under shared navigation | Whichever of the two kinds it is |

The kind of site decides [how you add people](doc:sharepoint/admin/add-users).[^5]

## Modern and classic pages

Most limits on tracking and customization depend on the kind of page.

- **Classic pages** are built from master pages, which hold the frame shared by every page. A developer can edit them. That method does not exist for modern pages.[^6]
- **Modern pages** have no template you can edit. Code reaches every page through an application customizer, a type of SharePoint Framework (SPFx) extension.[^7]

[Adding a script](doc:sharepoint/setup/add-scripts) to modern pages therefore takes a developer and an administrator.

## Built-in statistics

Look here before you add an analytics tool. Open the settings gear and choose **Site usage**. It shows unique viewers and visits over 7, 30 and 90 days. Popular content covers only the last 7 days, and the last hour of activity is missing. Everyone with ordinary access to the site can see it, but guests cannot, even as owners.[^8]

## Versions and plans that are ending

Support for SharePoint Server 2016 and 2019 ended on 14 July 2026, security updates included.[^9][^12][^13] Subscription Edition is the server version still in support.[^10]

The standalone SharePoint Online plans 1 and 2 are also being retired. The Register, quoting Microsoft's notice to partners, reported that sales would stop on 31 May 2026, renewals in January 2027 and the service in December 2029.[^11] That leaves the Microsoft 365 suites for new customers.
