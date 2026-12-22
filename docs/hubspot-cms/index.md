---
title: HubSpot CMS
summary: HubSpot's hosted website builder, sold as Content Hub, where pages, blogs, forms and the CRM share one account.
status: proven
checked: 2026-12-22
sources:
  - url: https://www.techtarget.com/searchCustomerExperience/news/366581939/HubSpot-embraces-GenAI-with-Service-Hub-updates-and-more
    quotes:
      - "Published April 24, 2024"
      - "released a revamped Content Hub, formerly named CMS Hub"
  - url: https://www.hubspot.com/company-news/hubspot-launches-cms-hub-to-take-the-pain-out-of-website-management
    quotes:
      - "April 15, 2020"
      - "HubSpot, a leading growth platform, today launched CMS Hub"
  - url: https://developers.hubspot.com/docs/cms/start-building/introduction/overview
    quotes:
      - "HubSpot takes care of hosting and maintaining your pages"
      - "you can't alter or extend system fundamentals manually or via plugins, manipulate low-level rendering, or access and alter database content directly"
      - "HubL is HubSpot's extension of Jinjava, a templating engine based on Jinja"
      - "It's executed completely on the server-side when a page is rendered."
      - "content, lead collection, and analytics are integrated with the HubSpot CRM"
      - "Serverless Functions are a Content Hub Enterprise feature."
      - "either in the left panel of the design manager or in folders synchronized locally using the local development tools"
      - "access to the developer file system is through the HubSpot CLI tools rather than direct SSH or FTP access"
  - url: https://developers.hubspot.com/docs/cms/best-practices/testing-staging-performance/prerendering
    quotes:
      - "HubSpot automatically creates static versions of pages, blog posts, and knowledge base articles when possible"
      - "When a page contains certain HubL functions or variables, or uses certain page features, it will prevent the page from being prerendered."
  - url: https://legal.hubspot.com/hubspot-product-and-services-catalog/products
    quotes:
      - "Dynamic pages don't count against your website page limit"
      - "30 website pages"
      - "10K website pages"
  - url: https://legal.hubspot.com/hubspot-product-and-services-catalog/free-tools
    quotes:
      - "30 total website pages. Includes HubSpot branding."
  - url: https://knowledge.hubspot.com/website-and-landing-pages/export-web-content-and-data
    quotes:
      - "Export HTML files for your pages, blog posts, and templates. Use these files to import content to another platform."
      - "select Export all pages and blog posts (HTML)"
      - "Super Admin or Publish permission is required to export HTML files"
  - url: https://knowledge.hubspot.com/account-management/export-your-content-and-data
    quotes:
      - "all HubSpot forms will lose their paid features once your account is deactivated"
      - "all HubSpot CTAs (legacy) will stop functioning once your account is deactivated. If you are canceling your HubSpot account, remove them from any external pages."
  - url: https://knowledge.hubspot.com/reports/install-the-hubspot-tracking-code
    quotes:
      - "The tracking code is automatically included on HubSpot blog pages, landing pages, and website pages."
  - url: https://developers.hubspot.com/docs/cms/best-practices/testing-staging-performance/speed
    quotes:
      - "Make your CMS Hub theme or site fast"
---

HubSpot CMS is the website side of HubSpot. It launched as CMS Hub in April 2020[^2] and was relaunched as Content Hub in April 2024.[^1] The old name still appears in HubSpot's developer documentation.[^10]

HubSpot hosts and maintains the pages.[^3] Developers build themes, templates and modules in HubL, HubSpot's version of the Jinja template language, which runs on the server when a page is rendered.[^3] Marketers then fill those in with a visual editor.

## Why people choose it

Pages, forms, analytics and contact records share one CRM.[^3] A form on a page writes straight to a contact, with no connector to maintain. HubSpot's tracking code is already on every page it hosts,[^9] so do not add it again.

## What you give up

- **Low-level control.** There are no plugins that extend the system and no access to the database.[^3] Theme files are edited in the design manager or through HubSpot's command-line tools, not over SSH or FTP.[^3]
- **Server code, below Enterprise.** Serverless functions need Content Hub Enterprise.[^3]
- **An easy exit.** You can export pages, posts and templates as HTML files: open **Actions > Export all pages and blog posts (HTML)** on the page or blog list.[^7] That preserves the words and markup. HubL templates and modules have to be rebuilt elsewhere. If you close the account, embedded HubSpot forms lose their paid features and legacy CTAs stop working, including those on other sites.[^8]

It makes sense for a company that already runs its marketing in HubSpot. If you do not need the CRM, you would be accepting the lock-in without getting the benefit.

## Page limits

| Plan | Website pages |
|---|---|
| Free tools | 30, with HubSpot branding[^6] |
| Content Hub Starter | 30[^5] |
| Content Hub Professional and Enterprise | 10,000[^5] |

Dynamic pages, generated from a HubDB table or CRM records, do not count.[^5]

## The idea that explains most behavior

HubSpot renders a page ahead of time and serves the stored copy when it can. Certain HubL variables and page features prevent that.[^4] It affects speed, and it means that anything that differs per visitor is usually better done in the browser. [Slow loading](doc:hubspot-cms/troubleshoot/slow-loading#check-that-the-page-is-prerendered) shows how to check a page.
