---
title: Webflow
summary: Hosted visual website builder with a CMS and optional ecommerce, which publishes pages to Webflow's own hosting.
status: imported
---

Webflow is a visual editor that produces HTML, CSS and JavaScript, with a CMS and hosting attached. Designers work on the page structure itself, not on fixed templates, so the output is closer to a hand-built site than most builders allow.

## How it works

- **Designer.** The canvas where pages, classes and interactions are built.
- **CMS.** Content lives in Collections. Each Collection has one template page that renders every item.
- **Hosting.** Publishing pushes the site to a `webflow.io` address, a custom domain, or both. Nothing changes on the live site until you publish.
- **Ecommerce.** Optional. Adds products, a cart, and checkout and order confirmation pages that you style in the Designer.

Navigation is a normal page load, so each page view starts fresh and tags run again. There is no server-side code: forms, search and checkout use Webflow's services, and anything else has to be client-side or run elsewhere.

## Who it suits

Marketing sites where design matters and a developer is not always available. Agencies that hand a finished site to a client who edits content only.

## When to choose something else

- You need server-side logic, custom checkout rules or a large catalog. A dedicated ecommerce platform fits better.
- You need to own the hosting. Exported code loses the features that depend on Webflow's servers, including the CMS.
- You need a Content-Security-Policy or other custom headers below the Enterprise plan.

## Reading CMS values from a script

Webflow has no data layer. On a Collection template, bind fields to custom attributes on an element (for example `data-category`) in the element's settings, then read them in the page's script. Multi-reference fields cannot be bound to one attribute; render them with a nested Collection List instead.
