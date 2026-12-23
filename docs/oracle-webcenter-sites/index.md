---
title: Oracle WebCenter Sites
summary: Oracle WebCenter Sites is a Java web content management system for large organizations, formerly FatWire Content Server. Premier Support for version 12c ends in December 2026.
status: proven
checked: 2026-12-22
recheck: 2027-01-01
sources:
  - url: https://docs.oracle.com/cd/E29495_01/doc.1111/webcenter_sites_release_notes.html
    quotes:
      - 'Oracle WebCenter Sites (earlier known as FatWire Content Server)'
  - url: https://phys.org/news/2011-06-oracle-web-firm-fatwire.html
    quotes:
      - 'Oracle buys Web management firm FatWire (2011, June 21)'
      - 'Fatwire was founded in 1996'
  - url: https://www.oracle.com/us/assets/lifetime-support-middleware-069163.pdf
    quotes:
      - 'Dec 2024 Dec 2030 Dec 2033 Indefinite'
      - 'Oct 2015 – Apr 2016 Dec 2026 2,6 Dec 2027 6 Indefinite'
      - 'Support dates for Release 12c of these products will follow those listed for Fusion Middleware 12c'
      - 'an extra three years of support for specific Oracle releases for an additional fee'
      - 'New updates, fixes, security alerts, data fixes, and critical patch updates'
      - 'User Messaging Service, WebCenter Suite, HTTP Server'
      - 'each stage of support is provided through the last day of the month'
  - url: https://docs.oracle.com/en/middleware/webcenter/sites/14.1.2/whats-new/index.html
    quotes:
      - '14c (14.1.2.0.0) - April 2026'
      - '14c (14.1.2.0.0) - January 2026'
      - '14c (14.1.2.0.0) - October 2025 Feature Description Introducing the Redwood Contributor User Interface'
      - 'As an optional alternative to the legacy contributor interface'
      - 'This release marks the first iteration of the Redwood Contributor UI'
      - 'The WebLogic Kubernetes Operator supports deployment of Oracle WebCenter Sites.'
  - url: https://www.oracle.com/security-alerts/cspujun2026.html
    quotes:
      - 'Oracle WebCenter Sites, versions 12.2.1.4.0, 14.1.2.0.0'
      - 'CVE-2026-46798 Oracle WebCenter Sites WebCenter Sites HTTP Yes 10.0'
      - 'CVE-2026-46800 Oracle WebCenter Sites WebCenter Sites HTTP Yes 10.0'
      - 'may be exploited over a network without requiring user credentials'
  - url: https://www.oracle.com/security-alerts/cspunov2026.html
    quotes:
      - 'Oracle WebCenter Sites, version 12.2.1.4.0'
      - 'CVE-2026-114825 Oracle WebCenter Sites WebCenter Sites HTTP Yes 8.1'
  - url: https://docs.oracle.com/en/middleware/webcenter/sites/14.1.2/develop/introduction-developing-webcenter-sites.html
    quotes:
      - 'you and the others on your team work with up to four different systems'
      - 'Here the content you are making available or the products that you are selling are served to your visitors or customers.'
      - 'they are published from the management system to the delivery system'
      - 'Assets linked to an approved asset must also be approved before the asset can be published.'
      - 'It renders your approved assets into static HTML files'
      - 'WebCenter Sites looks up the pagename in the SiteCatalog table, determines its root element, locates that element in the ElementCatalog table, and then invokes that element.'
      - 'By default, co-resident Satellite Server is installed on the same computer where WebCenter Sites is installed.'
  - url: https://docs.oracle.com/en/middleware/webcenter/sites/14.1.2/admin/system-defaults1.html
    quotes:
      - 'Stores code (XML or JSP and Java) that renders other assets into WebCenter Sites pages and pagelets.'
      - 'Typically, you use CSElements for common code to call from multiple templates'
      - 'Represents a WebCenter Sites page or pagelet and has a CSElement assigned as the root element that generates the page.'
      - 'Stores references to other assets.'
  - url: https://docs.oracle.com/en/cloud/paas/webcenter-sites/webcenter-sites-marketplace/index.html
    quotes:
      - 'Oracle WebCenter Sites on Marketplace is provided as a VM-based solution on Oracle Cloud Infrastructure.'
      - 'Oracle WebCenter Sites on Marketplace is based on Oracle WebCenter Sites 12c (12.2.1.4).'
  - url: https://docs.oracle.com/cd/G29095_01/webcenter/sites/14.1.2/wbcsi/installing-product-software.html
    quotes:
      - 'You must have installed the Oracle Fusion Middleware Infrastructure 14c (14.1.2.0.0).'
      - 'Host name for Oracle WebLogic Server and Oracle WebCenter Sites consoles.'
  - url: https://docs.oracle.com/en/middleware/webcenter/sites/14.1.2/admin/using-incache-framework.html
    quotes:
      - 'com.fatwire.realtime.regen.ParallelRegeneratorEh'
---

Oracle WebCenter Sites is for organizations that run many sites, have Java developers, and want to operate the software themselves. For a new project, compare other systems first: this one needs an application server, a database, several environments and developers who know its own tag libraries.

It was called FatWire Content Server before.[^1] Oracle announced that it was buying the company, FatWire Software, in June 2011.[^2] The old name survives in the code of version 14c, in class names such as `com.fatwire.realtime.regen.ParallelRegeneratorEh`.[^11]

## Check your version now

| Version | Released | Premier Support ends | Extended Support ends |
|---|---|---|---|
| 14c (14.1.2) | December 2024 | December 2030 | December 2033 |
| 12c (12.2.x) | From October 2015 | **December 2026** | December 2027 |

These are Oracle's dates for Fusion Middleware. WebCenter Sites 12c follows them, and the 14c line covers the WebCenter Suite.[^3] Each stage runs to the last day of the month. Extended Support costs extra. After that comes Sustaining Support, which does not include new security fixes.[^3]

Security fixes matter here. In June 2026 Oracle patched two flaws in 12.2.1.4 and 14.1.2 with the highest possible score, 10.0, that could be used over the network without logging in.[^5] Another one that needs no login, scored 8.1, was patched for 12.2.1.4 in November.[^6] Ask whoever runs the servers which security patch was applied last, and when.

Version 14c is still being developed. An optional new editing interface, Redwood, arrived in October 2025, and features were added to it in January and April 2026.[^4]

## Where it runs

It is installed on top of Oracle's Fusion Middleware Infrastructure and WebLogic Server.[^10] Kubernetes is supported as well.[^4] Oracle also offers it as virtual machines on its own cloud. The Marketplace guide we read covers 12.2.1.4,[^9] so check which version you would get.

There are up to four separate systems:[^7]

| System | Used for |
|---|---|
| Development | Developers write code |
| Management | Editors write and approve content |
| Delivery | Visitors are served from here |
| Testing | Performance tests |

Code and content move from one to the next by publishing.[^7] A change made on the management system is therefore not live until it has been approved and published, and an asset is held back until the assets it links to are approved too.[^7] Some installations publish static HTML files instead of a live delivery system.[^7]

## How a page is built

Everything is an asset: articles and images, but also the code. Four kinds matter when you want to change a page:[^8]

| Asset | What it is |
|---|---|
| **Template** | Code that displays another asset |
| **CSElement** | Shared code that templates call, such as a banner |
| **SiteEntry** | A page name that points to a CSElement |
| **Page** | A place in the site structure that refers to other assets |

A request carries a page name. The system finds the code registered for that name and runs it, along with any code it calls.[^7] In front of that sits Satellite Server, a cache that is installed on the same machine by default and can also run on machines of its own.[^7]

The pieces of a page, called pagelets, are cached separately. That is why one part of a page can be new while another is old. [Common problems](doc:oracle-webcenter-sites/troubleshoot/common-problems) covers how to find and clear the old part.
