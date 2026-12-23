---
title: Bloomreach Experience Manager
summary: Java content management system, formerly Hippo CMS, that prints sites itself or serves content by API. What it is made of and which versions are supported.
status: proven
checked: 2026-12-22
sources:
  - url: https://docs.content.bloomreach.com/about/architecture/brxm-architecture
    quotes:
      - 'Bloomreach Content is a Java-based digital experience platform.'
      - 'The repository stores all content, metadata, and configuration.'
      - 'A tag library and expression language for JSP or Freemarker-based view layers'
      - 'A REST API for building Single-Page Applications'
      - 'The authoring webapp provides a web-based interface for teams to create and manage content and delivery channels.'
  - url: https://www.prnewswire.com/news-releases/bloomreach-acquires-hippo-to-build-first-open-and-intelligent-digital-experience-platform-300351386.html
    quotes:
      - 'MOUNTAIN VIEW, Calif. and AMSTERDAM, Oct. 26, 2016'
      - 'today announced a strategic acquisition of leading web content management company Hippo, B.V.'
  - url: https://docs.content.bloomreach.com/getting-started/what-is-bloomreach-experience-manager
    quotes:
      - 'The delivery framework (HST) provides tools for rapid development of delivery channels'
      - 'Developer Edition: Distributed under the Apache 2 open source license.'
      - 'Requires an enterprise license and includes additional modules such as Relevance and Projects.'
  - url: https://documentation.bloomreach.com/content/docs/introduction-to-content-saas
    quotes:
      - 'Content SaaS (or Headless Experience Manager) is a headless experience management platform'
      - 'enterprise-level Content product (PaaS on-premise)'
  - url: https://docs.content.bloomreach.com/about/release-notes/eol-policy
    quotes:
      - 'Planned end date of Standard Support'
      - 'Latest 15.x No Support December 2026'
      - 'Latest 16.x December 2026 December 2027'
      - 'Latest 17.x December 2027 December 2028'
      - 'Supported versions may vary depending on your contract.'
  - url: https://docs.content.bloomreach.com/about/platform-overview/system-requirements
    quotes:
      - 'For Bloomreach Cloud deployments, refer to the standard stack below.'
      - 'brXM 17: Java 21 brXM 16: Java 17 brXM 15: Java 11'
  - url: https://docs.content.bloomreach.com/about/release-notes/release-notes-overview
    quotes:
      - '17.3.0 (details) (EOM) October 1, 2026'
      - '17.4.3 December 10, 2026'
      - 'EOM: End of Maintenance. Bloomreach no longer maintains the code or documentation for these versions.'
  - url: https://docs.content.bloomreach.com/frontend/spa-integration/page-model-api-introduction
    quotes:
      - 'The Delivery API (formerly known as the Page Model API) is a REST API endpoint designed for single-page applications (SPAs).'
  - url: https://docs.content.bloomreach.com/frontend/spa-integration/troubleshooting
    quotes:
      - 'for SPAs are only available in the enterprise edition'
  - url: https://documentation.bloomreach.com/content/docs/identity-and-access-management
    quotes:
      - 'Click on the Add New User button'
      - 'The Content project admin role grants the following privileges:'
  - url: https://docs.content.bloomreach.com/about/platform-overview/platform-implementation-project-and-production-instance
    quotes:
      - 'A content model and document types, defined within the CMS and Repository configuration'
      - 'including page templates and components'
      - 'is developed, maintained, and supported by the Bloomreach customer or an approved partner'
  - url: https://github.com/onehippo
    quotes:
      - 'Bloomreach (formerly Hippo CMS)'
  - url: https://docs.content.bloomreach.com/about/upgrade-guides/v15-v16/adjust-for-removed-deprecations
    quotes:
      - 'org.onehippo.cms7:hippo-cms-google-analytics-frontend'
      - '/hippo:configuration/hippo:modules/googleAnalyticsConfiguration'
  - url: https://docs.content.bloomreach.com/build/experience-pages-channels/channel-manager
    quotes:
      - 'A channel represents any HST site, such as a website, mobile site, or REST API.'
recheck: 2027-01-01
---

Bloomreach Experience Manager (brXM) is a Java content management system.[^1] It suits a company with several sites and its own Java developers. Without developers, choose something else: document types, page templates and components live in a software project that the customer or a partner builds and maintains.[^11]

It began as Hippo CMS.[^12] Bloomreach announced that it was buying the company behind it, Hippo B.V. of Amsterdam, on October 26, 2016.[^2] The old name survives in the code, where you still meet `hippo:` and `org.onehippo`.[^13]

## Which Bloomreach product do you have?

Bloomreach's documentation now calls brXM "Bloomreach Content",[^1] a name it shares with a separate hosted product. Check which one a guide is about:

| Product | What it is |
|---|---|
| Bloomreach Content, on your servers or in Bloomreach Cloud | brXM, the subject of these pages[^6] |
| Content SaaS | A separate, headless service run by Bloomreach.[^4] Its user screens and roles are different[^10] |
| Developer Edition | brXM under the Apache 2 license, without the Relevance (personalization) and Projects modules[^3] |

## How it fits together

- The **repository** holds content and also configuration.[^1] A change to a page layout is a change to data, not only to files.
- The **authoring application** is where people write and manage channels.[^1] A channel is one site, such as a website, a mobile site or a REST API.[^14]
- The **delivery tier**, or HST,[^3] builds pages from components, using Freemarker or JSP templates.[^1]
- The **Delivery API**, formerly the Page Model API, gives the same page tree as JSON to a separate front end.[^8] Editing such a front end visually needs the enterprise edition.[^9]

Find out early whether your site is rendered by HST or by a separate front end. Advice about templates, caching and [scripts](doc:bloomreach/setup/add-scripts) differs between the two.

## Which versions are supported

Bloomreach's planned dates, which a contract can change:[^5]

| Version | Java[^6] | Standard support ends | Premium support ends |
|---|---|---|---|
| 17 | 21 | December 2027 | December 2028 |
| 16 | 17 | December 2026 | December 2027 |
| 15 | 11 | Ended | December 2026 |

Being on version 17 is not enough. The release list marks older minor versions as "End of Maintenance", which means that Bloomreach no longer maintains their code. Version 17.3 came out on October 1, 2026, and carries that mark already. The newest release when we looked, on December 22, 2026, was 17.4.3.[^7]
