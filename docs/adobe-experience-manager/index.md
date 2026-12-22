---
title: Adobe Experience Manager
summary: Adobe's enterprise content management system. Four products share the name, and instructions for one often do not work on another.
status: proven
checked: 2026-12-22
sources:
  - url: https://experienceleague.adobe.com/en/docs/experience-manager-release-information/aem-release-updates/update-releases-roadmap
    quotes:
      - 'new features are delivered through a monthly feature activation, while enhancements and bug fixes are delivered twice a month through maintenance releases'
      - 'Adobe Managed Services customers: ends by August 31, 2026.'
      - 'On Prem customers: core support currently planned to end by February 2027.'
      - '6.5.26.0 is the last supported service pack release for AEM 6.5.'
      - 'If you have approved extended support for 6.5 until February 2028, security fixes will only be available on the last released Service Pack 26.'
  - url: https://experienceleague.adobe.com/en/docs/experience-manager-65-lts/content/release-notes/faq
    quotes:
      - 'AEM 6.5 LTS includes support for Oracle Java 17 and Java 21, and is the AEM branch that receives new AEM features and innovations.'
      - 'some legacy features and artifacts have been removed'
  - url: https://experienceleague.adobe.com/en/docs/experience-manager-cloud-service/content/edge-delivery/overview
    quotes:
      - 'It replaces AEM Publish / Dispatcher and the traditional way of building experiences with AEM Core Components'
      - 'Edge Delivery Services uses GitHub so you can manage and deploy code directly from your GitHub repository.'
  - url: https://experienceleague.adobe.com/en/docs/experience-manager-cloud-service/content/sites/sites-and-edge
    quotes:
      - 'Adobe recommends leveraging Edge Delivery Services as the starting point for any new project.'
      - 'It is also possible to deploy a subset of sites or pages on Edge Delivery while keeping the rest on the current stack.'
  - url: https://experienceleague.adobe.com/en/docs/experience-manager-cloud-service/content/overview/architecture
    quotes:
      - 'Each publisher is coupled to a single Apache instance equipped with the AEM dispatcher module for a materialized view of the content, serving as the origin for the Adobe-managed CDN.'
      - 'the changes to code and configuration can only be made globally by running a Cloud Manager pipeline'
      - 'providing the published content to the publish tiers'
      - 'Allows content authors to preview content in-context before publish operations.'
  - url: https://www.sec.gov/Archives/edgar/data/0000796343/000079634313000008/adbe10kfy12.htm
    quotes:
      - 'On October 28, 2010, we completed our acquisition of Day Software Holding AG'
      - 'Day was based in Basel, Switzerland and Boston, Massachusetts.'
      - 'Adobe CQ5 Web Experience Management ("WEM") solution now known as Experience Manager'
---

Adobe Experience Manager (AEM) is for organizations with many sites, languages and authors, and with developers on staff or on contract. A company with one or two sites is usually better served by something simpler.

It used to be called CQ5. Adobe's annual report for 2012 already gives the new name, but old guides and code still use the old one. Adobe got into this business by buying Day Software of Basel in October 2010.[^6]

## Which AEM do you have?

Find this out before you follow any instructions.

| Product | Who runs it | State in December 2026 |
|---|---|---|
| **AEM as a Cloud Service** | Adobe | New features monthly, fixes twice a month[^1] |
| **AEM 6.5 LTS** | You, or Adobe Managed Services | Gets the new features on the 6.5 line. Runs on Java 17 or 21[^2] |
| **AEM 6.5** | You | Core support is planned to end by February 2027. Support for Adobe Managed Services customers was due to end by August 31, 2026[^1] |
| **Edge Delivery Services** | Adobe, with your front-end code in GitHub[^3] | Adobe's recommendation for any new project[^4] |

If you are still on 6.5, Service Pack 26 is the last one. Customers with approved extended support get security fixes until February 2028, and only on that service pack.[^1] Moving to 6.5 LTS is an upgrade project, not a patch, because some old features have been removed.[^2]

Edge Delivery Services is a different system under the same name. It replaces the publishing servers, the Dispatcher and the Core Components described below.[^3] One company can run both, with some pages on each,[^4] so check page by page.

## How an AEM Sites page reaches a visitor

Authors work on an **author** server. Publishing copies the content to separate **publish** servers.[^5] On the Cloud Service, a visitor's request passes through these layers:[^5]

1. Adobe's CDN
2. The Dispatcher, a cache that runs inside an Apache web server
3. AEM Publish, which builds the HTML from components

There is also a preview server, where authors can check content before it is published.[^5]

Three things follow from this:

- **Most pages come from a cache.** Anything written into the HTML for one visitor can be shown to the next one. Fetch personal data with JavaScript instead.
- **The author server is a poor place to test tags.** It adds editing tools, and [tags are normally switched off there](doc:adobe-experience-manager/setup/add-scripts).
- **On the Cloud Service, nobody can fix code on the live server.** Code and configuration change only through a Cloud Manager pipeline.[^5] Plan time for a deployment even for a one-line change.
