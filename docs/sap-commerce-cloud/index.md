---
title: SAP Commerce Cloud
summary: Enterprise ecommerce platform, formerly Hybris. What you can change on a site depends mostly on which of its two storefronts it runs.
status: proven
checked: 2026-12-22
recheck: 2027-04-01
sources:
  - url: https://www.sec.gov/Archives/edgar/data/1000184/000119312514109290/d679397d20f.htm
    quotes:
      - "In August, SAP acquired hybris, one of the leading commerce technology companies."
  - url: https://en.wikipedia.org/wiki/Hybris_(company)
    quotes:
      - "Hybris was founded in Zug, Switzerland, in 1997"
      - "In 2018, the Hybris platform was integrated into SAP's Customer Experience division and rebranded as SAP Commerce Cloud."
  - url: https://learning.sap.com/courses/setting-up-and-deploying-sap-commerce-cloud/introducing-composable-storefront_c24f4de9-e4f7-4473-bb3a-ac437a33c0b4
    quotes:
      - "Composable Storefront is the JavaScript, Angular-based storefront for SAP Commerce Cloud."
      - "Uses a decoupled architecture, communicating with SAP Commerce Cloud via Omni Commerce Connect (OCC) REST APIs."
      - "Integrates with SmartEdit, allowing you to manage storefront content"
      - "It reduces initial page load times by rendering the first view on the server."
  - url: https://help.sap.com/http.svc/pagecontent?deliverable_id=33812505&buildNo=2118&file_path=36e63775a06d460c8f7ceb2368e96a13.html
    quotes:
      - "not easily upgradable, they were JSP-based"
      - "is the strategic way forward"
      - "there is no direct way to"
      - "cannot be copied; any custom CMS components require new custom Angular components"
  - url: https://help.sap.com/http.svc/pagecontent?deliverable_id=27809061&buildNo=4353&file_path=2313d62178494d4aa0d26c2183a9bc26.html
    quotes:
      - "Accelerator UI templates are deprecated"
      - "We revised this page to reflect that there is no longer a date of removal"
  - url: https://learning.sap.com/courses/sap-commerce-cloud-developer/recognizing-deprecations-and-removals_fac2d978-e9af-44b7-8691-24be86efdfa1
    quotes:
      - "Mainstream maintenance ends in Q3 2027, with a final adoption period ending in September 2028."
      - "Begin migration planning for any Accelerator-based storefronts."
      - "No new feature investment will be made in Accelerator UIs."
      - "The deprecated event-tracking extensions are planned for removal in Q4 2028."
  - url: https://github.com/SAP/spartacus/blob/2db8cb96f5361cb59c2d95ef80438df4630344f9/README.md
    quotes:
      - "Composable storefront is based off the Spartacus open source code, and is included in the SAP Commerce Cloud license at no extra cost."
      - "On-premise customers may still use Spartacus open source."
  - url: https://help.sap.com/http.svc/pagecontent?deliverable_id=33812502&buildNo=2105&file_path=5fea969613a341308e2519c5f2827331.html
    quotes:
      - "A new release is planned for every month"
      - "will take place once a year, in February"
  - url: https://help.sap.com/http.svc/pagecontent?deliverable_id=33812502&buildNo=2105&file_path=8ab47651d4e2446f9d0950866cd983ec.html
    quotes:
      - "initially delivered in a deactivated state"
      - "the breaking change is activated by default, but remains configurable"
  - url: https://help.sap.com/http.svc/pagecontent?deliverable_id=28123410&buildNo=4392&file_path=93245570b6a844f684c4cedc2084181d.html
    quotes:
      - "restricted availability feature"
  - url: https://help.sap.com/http.svc/pagecontent?deliverable_id=28123410&buildNo=4392&file_path=37dcb0cbcfe64e9a85dfd1cffae52252.html
    quotes:
      - "replaces the previous storefront/jsApps deployment model"
      - "independently of the SAP Commerce Cloud back end"
  - url: https://help.sap.com/http.svc/pagecontent?deliverable_id=33812507&buildNo=2098&file_path=c48860c28fbf443d906c682a2aed23b2.html
    quotes:
      - "This should return an HTML markup response that contains rendered elements"
      - "cx-storefront _ngcontent"
---

SAP Commerce Cloud is an ecommerce platform for large companies with many catalogs, countries or business customers. SAP bought its maker, Hybris, in August 2013.[^1] According to Wikipedia the company dates from 1997 and the product took its present name in 2018.[^2]

It suits a company that already runs SAP and has a development team or a partner. For one shop with a simple catalog the cost and the release process are hard to justify.

## Find out which storefront the site runs

| | Composable Storefront | Accelerator |
|---|---|---|
| Built with | Angular, as a [single-page app](doc:concepts/tracking/spa-tracking)[^3] | JSP templates, tightly tied to the platform[^4] |
| Gets its data | Over the OCC REST API[^3] | From the platform it is part of[^4] |
| Status | SAP's way forward[^4] | Deprecated, with no removal date[^5] and no new features[^6] |

Composable Storefront is SAP's supported release of the open-source project **Spartacus**, and the license includes it. Customers who run the platform on their own servers can use the open-source code instead.[^7] In the browser's element inspector, tags that begin with `cx-`, such as `<cx-storefront>`, point to it.[^12] `<app-root>` alone proves nothing, because any Angular app can have it.

Content editors work in **SmartEdit**, which opens the storefront itself.[^3] They can therefore count as visitors in your analytics, so [exclude them](doc:sap-commerce-cloud/setup/add-scripts#smartedit).

## How changes reach the site

SAP plans a Composable Storefront release every month and moves it to a new Angular version each February.[^8] A change that could break a site arrives switched off behind a feature toggle, is switched on by default some months later, and finally loses its toggle.[^9] An upgrade can therefore change behavior that nobody on your side touched. The [layout shift page](doc:sap-commerce-cloud/troubleshoot/layout-shift) has examples.

SAP is also introducing a Frontend Hosting Portal, which replaces the older way of hosting JavaScript storefronts and lets you release the storefront without the backend.[^11] It is a restricted feature, so not every customer has it.[^10] Find out which hosting you are on before following a guide: caching and security headers are set in different places.

## Dates to plan for

- **Accelerator storefronts.** SAP withdrew the removal date in June 2026.[^5] It still tells customers to plan a move.[^6] There is no direct way to migrate: styling cannot be copied, and custom components have to be built again in Angular.[^4]
- **Older API add-ons.** Regular maintenance for add-on based OCC extensions ends in the third quarter of 2027, with a last deadline in September 2028.[^6]
- **Event tracking.** The backend's own event-tracking extensions are to be removed in the fourth quarter of 2028.[^6]

## Where to look

- To add a tag, start with [scripts and tags](doc:sap-commerce-cloud/setup/add-scripts). For Google Tag Manager use the [built-in module](doc:sap-commerce-cloud/with/google-tag-manager).
- To give someone access, first decide [which login they need](doc:sap-commerce-cloud/admin/access-overview).
