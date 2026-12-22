---
title: HCL Web Content Manager (formerly IBM)
summary: The content management part of HCL Digital Experience, a Java portal platform that IBM sold to HCL in 2019.
status: proven
checked: 2026-12-22
sources:
  - url: https://securitybrief.co.uk/story/hcl-technologies-closes-acquisition-of-ibm-products
    quotes:
      - "As of the end of June 2019, HCL Technologies (HCL) has officially closed the previously announced acquisition of select IBM products"
      - "HCL takes full ownership of the research and development, sales, marketing, delivery, and support for AppScan, BigFix, Commerce, Connections, Digital Experience (Portal and Content Manager)"
  - url: https://help.hcl-software.com/digital-experience/9.5/CF240/whatsnew/cf20/newcf240/
    quotes:
      - "HCLSoftware announced End of Support for HCL Digital Experience versions 8.5 and 9, effective June 30, 2025."
      - "HCL Digital Experience version 9.5, released in a continuous delivery model"
      - "customers can sign up for Extended Support"
      - "The Enhanced rich text editor (TinyMCE) component in the HCL DX software was deprecated on December 08, 2026 and will reach End of Support (EOS) on October 01, 2027."
      - "was deprecated on August 05, 2025 and reached End of Support (EOS) on August 04, 2026"
      - "WebSphere Application Server (WAS) 9.0.5.29"
  - url: https://help.hcl-software.com/digital-experience/9.5/CF236/whatsnew/cf20/newcf236/
    quotes:
      - "Extended support will be offered from June 30, 2025 until June 30, 2026."
  - url: https://help.hcl-software.com/digital-experience/9.5/CF240/get_started/product_overview/
    quotes:
      - "Many HCL DX customers are in regulated industries such as government, banking, financial services, insurance and healthcare."
      - "customer self-service sites, citizen portals, city and state websites"
  - url: https://help.hcl-software.com/digital-experience/9.5/CF240/get_started/product_overview/offerings/
    quotes:
      - "HCL Digital Experience (DX) Cloud Native is a powerful digital experience platform optimized for deployment to Kubernetes container environments and supported on-premises platforms."
      - "HCL Digital Experience (DX) Cloud is the SLA-based cloud service platform"
      - "including HCL Portal Server, Web Content Manager, Digital Asset Management"
      - "is a lightweight, fast performing, cloud–only digital experience platform"
      - "WebEngine that is built on the Open Liberty platform"
  - url: https://help.hcl-software.com/digital-experience/9.5/CF240/get_started/product_overview/content_management/
    quotes:
      - "Content authors enter information in authoring templates."
      - "The presentation template defines how the content is rendered and presented to site visitors."
      - "The team can access content headlessly by using the WCM REST APIs."
  - url: https://help.hcl-software.com/digital-experience/9.5/CF240/get_started/plan_deployment/traditional_deployment/wcm_env/wcm_cms_server_delivery/
    quotes:
      - "A Web Content Viewer is a portlet that displays content from a web content library as part of a portal page."
      - "The HCL Web Content Manager servlet displays the content."
      - "your complete website is converted to static HTML files"
      - "content is syndicated from the authoring server to the delivery server"
  - url: https://help.hcl-software.com/digital-experience/9.5/CF240/build_sites/themes_skins/customizing_theme/theme_templates/
    quotes:
      - "The theme.html includes the full HTML structure of the page, including <html>, <head>, and <body> sections."
  - url: https://help.hcl-software.com/digital-experience/9.5/CF240/build_sites/themes_skins/the_module_framework/
    quotes:
      - "The features of a theme can be enabled and disabled by using a profile to configure them."
  - url: https://help.hcl-software.com/digital-experience/9.5/CF240/build_sites/virtual_portal/vp_planning/advppln_scope/
    quotes:
      - "The following list shows portal resources that you cannot separate for virtual portals: Themes and skins"
      - "HCL Web Content Manager web content libraries are scoped to virtual portals if Managed Pages are enabled as by the default HCL DX installation."
  - url: https://help.hcl-software.com/digital-experience/9.5/CF240/deployment/manage/monitoring/analyze_portal_usage/user_behavior_by_asa/collecting_analytics_data/how_asa_data_is_represented_in_portal/sa_asa_aggr_tags/
    quotes:
      - "Visitor ID is the object ID of the user who currently logged in."
  - url: https://help.hcl-software.com/digital-experience/9.5/CF240/whatsnew/deprecated_features/
    quotes:
      - "Starting from CF238, customers can use Core Editor as an alternative rich text editor option."
---

HCL took over IBM's portal and content manager at the end of June 2019, including development and support.[^1] They are now sold as **HCL Digital Experience** (HCL DX), and Web Content Manager (WCM) is the part that stores and publishes content.[^5]

## Versions and support

Version 9.5 is the current one. HCL adds features to it in numbered updates instead of new major versions. This book was checked against CF240.[^2]

Support for 8.5 and 9.0 ended on June 30, 2025.[^2] HCL sold Extended Support after that. Its CF236 notes gave June 30, 2026 as the last day,[^3] while the CF240 notes still invite customers to sign up without naming an end date.[^2] If you run 8.5 or 9.0, get the date for your contract in writing.

Editors face a change as well. The CKEditor-based rich text editor lost support on August 4, 2026, and the TinyMCE-based one follows on October 1, 2027.[^2] HCL offers its own Core Editor as the alternative from CF238.[^12]

| Offering | How it runs |
|---|---|
| Cloud Native | Your own Kubernetes or supported on-premises servers |
| Cloud | Hosted by HCL |
| Compose | Kubernetes only, built on Open Liberty |

Those are HCL's three 9.5 offerings.[^5] This book covers the full platform. Administration steps that use the WebSphere console may not apply to Compose.

## When it fits

HCL names citizen portals and customer self-service sites as typical uses, often in government, banking, insurance and healthcare.[^4] The product earns its cost when pages mix content with applications and what a person sees depends on who they are. For a public marketing site with a small team it is too much. The full platform runs on WebSphere Application Server,[^2] so you need people who can administer that.

## How a page is built

| Part | What it does |
|---|---|
| Theme | Supplies the whole HTML frame, including `head` and `body`[^8] |
| Module profile | Switches the theme's features on and off[^9] |
| Web Content Viewer | A portlet that shows content from a WCM library on a portal page[^7] |
| Authoring template | The form in which an author enters content[^6] |
| Presentation template | Decides how that content is displayed[^6] |

So content does not control the page, and a site-wide script [belongs in the theme](doc:ibm-web-content-manager/setup/add-scripts).

Portal pages are not the only way out, though. WCM can also serve content through its own servlet or export the site as static HTML files,[^7] and other applications can read it through a REST API.[^6] Find out which of these your site uses before you change a theme.

## Things to plan for

- **Two environments.** Content is written on an authoring server and copied to the delivery server by syndication.[^7] A change can be right on one and [missing on the other](doc:ibm-web-content-manager/troubleshoot/common-problems#the-change-is-on-the-authoring-server-but-not-on-the-live-site).
- **Virtual portals.** One installation can hold several sites. Content libraries are separate for each by default, but themes are shared by all of them.[^10] An edit to a shared theme therefore changes every site that uses it.
- **Logged-in pages.** The platform's analytics markup has a field for the ID of the logged-in user.[^11] Check what a tag collects before it goes into an account area.
