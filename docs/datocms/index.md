---
title: DatoCMS
summary: Hosted headless CMS that delivers content through a GraphQL API, with visual editing on top of your own site.
status: proven
checked: 2026-12-22
sources:
  - url: https://www.datocms.com/legal/terms
    quotes:
      - "provided by DATO SRL, Via U. Visconti di Modrone 2"
  - url: https://www.datocms.com/docs/general-concepts/how-your-website-and-datocms-work-together
    quotes:
      - "DatoCMS is NOT a webhost, and we do not hold any of your frontend or backend code."
  - url: https://www.datocms.com/docs/general-concepts
    quotes:
      - "DatoCMS is a cloud-based headless CMS"
      - "All the projects you create will be completely isolated from each other."
  - url: https://www.datocms.com/docs/content-delivery-api/your-first-request
    quotes:
      - "The DatoCMS Content Delivery API is a single GraphQL endpoint"
      - "it's read-only"
  - url: https://www.datocms.com/docs/general-concepts/draft-published
    quotes:
      - "You can decide to activate the draft/published system on a per-model basis"
      - "the default is to return only the published record"
  - url: https://www.datocms.com/docs/content-management-api
    quotes:
      - "This includes creating, updating, deleting, and fetching content of your projects."
  - url: https://www.datocms.com/docs/content-delivery-api/structured-text-fields
    quotes:
      - "you can use GraphQL fragments to fetch the different blocks"
      - "use the result of this query with one of the following libraries to render the result as HTML"
  - url: https://www.datocms.com/docs/general-concepts/primary-and-sandbox-environments
    quotes:
      - "Sandbox environments start out as exact copies of one of the existing environments"
      - "promote a sandbox environment to become the new primary environment"
  - url: https://www.datocms.com/docs/visual-editing
    quotes:
      - "click directly on any element of your website"
      - "Visual Editing is included in every current DatoCMS plan"
  - url: https://www.datocms.com/docs/asset-api/images
    quotes:
      - "by adding some parameters to your images URL, you can enhance, resize, crop, compress"
  - url: https://www.datocms.com/pricing
    quotes:
      - "From €149/month billed yearly, or €199/month billed monthly"
      - "Professional: 1M/mo included €9/mo every 1M extra CDA API calls"
      - "Professional: 1TB/mo included €29/mo every 150GB of extra traffic"
      - "Free plan: 300"
      - "Free plan: 100k/mo"
      - "Free plan: 10GB/mo"
  - url: https://www.datocms.com/docs/plans-pricing-and-billing/free-developer-plan-limits-and-deactivations
    quotes:
      - "all of its projects will be suspended for the remainder of the calendar month"
      - "Suspension means that all admin UI, API, and asset CDN access will be disabled."
  - url: https://www.datocms.com/docs/content-delivery-api/technical-limits
    quotes:
      - "1 request = 1 API call billed against your quota, regardless of whether it's cached or cacheable."
  - url: https://www.datocms.com/docs/general-concepts/project-account-usages
    quotes:
      - "Each account has quotas that are shared among all projects"
---

DatoCMS is made by Dato srl of Milan.[^1] Editors work in a hosted admin area. Developers fetch the content and build the site in their own framework. DatoCMS does not host your website or hold its code.[^2]

## How it works

- **Projects.** Each site or app is a separate project with its own admin address. Content is not shared between projects,[^3] but the quota for records, storage, calls and traffic is.[^14]
- **Content Delivery API.** A single, read-only GraphQL endpoint for websites.[^4] On models that use drafts, it returns published content unless a request asks for drafts.[^5]
- **Content Management API.** For creating and changing content from code.[^6]
- **Structured Text.** Rich text stored as data, which can hold blocks and links to other records. You render it to HTML yourself, usually with one of DatoCMS's libraries.[^7]
- **Environments.** A sandbox starts as an exact copy of an existing environment. You change the models there, then promote it to primary.[^8]
- **Visual editing.** Editors click text on the real site to open the matching field. It is included in every current plan, but your front end has to be set up for it.[^9]
- **Images** are resized, cropped and converted through address parameters.[^10]

## Who it suits

Agencies and product teams with a developer who builds the site in Next.js, Nuxt, Astro or similar, and editors who should not have to touch code.

## What it costs

The Professional plan starts at €149 a month billed yearly, or €199 billed monthly. It includes one million delivery API calls and 1 TB of traffic a month, with extra use charged in packets. The free plan has 300 records, 100,000 calls and 10 GB.[^11] Cached responses count as calls too, so caching on DatoCMS's side does not lower the bill.[^13] Caching on your own side does.

Do not run a business site on the free plan. When one monthly limit is reached, every project in the account is suspended until the next month: admin, API and image addresses all stop.[^12]

## When to choose something else

- You want to host the CMS yourself, or own the database.
- There is no developer to build the front end.
- Traffic is high and the budget is fixed.
