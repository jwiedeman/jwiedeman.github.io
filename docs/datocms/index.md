---
title: DatoCMS
summary: "DatoCMS is a hosted headless CMS with a GraphQL API. What it does, what the free and €149 plans include, and how it compares with Sanity and Hygraph."
status: proven
checked: 2026-12-30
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
      - "For each project you'll be given an administrative area at a specific domain"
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
      - "Free plan: 3 Professional plan: 1 · €39/mo per extra project"
      - "Free plan: 1 Professional plan: 10 · €9/mo per extra collaborator"
      - "Free plan: 5 Professional plan: 5 · €19/mo per extra locale"
      - "Free plan: 300 Professional plan: 100k · €9/mo every 10k extra records"
      - "Free plan: 200MB Professional plan: 500GB"
      - "Free plan: 3 days Professional plan: 60 days"
      - "€39/mo per extra project, up to 10"
      - "€9/mo per extra collaborator, up to 100"
      - "€19/mo per extra locale, up to 10"
      - "€9/mo every 10k extra records, up to 200k"
      - "Non-extendable limits"
      - "SSO, audit logs, and static webhook IPs"
  - url: https://www.datocms.com/docs/plans-pricing-and-billing/free-developer-plan-limits-and-deactivations
    quotes:
      - "all of its projects will be suspended for the remainder of the calendar month"
      - "Suspension means that all admin UI, API, and asset CDN access will be disabled."
      - "The account and all of its projects are deleted."
      - "Free accounts that have not logged in to their project or dashboard within the most recent 12 months (365 days) are subject to automatic deletion"
      - "The login must be from the account owner, not any of the collaborators inside a project."
      - "email warnings are sent only to the project/account owner"
  - url: https://www.datocms.com/docs/content-delivery-api/technical-limits
    quotes:
      - "1 request = 1 API call billed against your quota, regardless of whether it's cached or cacheable."
  - url: https://www.datocms.com/docs/general-concepts/project-account-usages
    quotes:
      - "Each account has quotas that are shared among all projects"
  - url: https://www.sanity.io/pricing
    quotes:
      - "$15per seat / month"
      - "Up to 50 user seats"
      - "Up to 20 user seats"
      - "Documents 10k 25k Custom"
  - url: https://hygraph.com/pricing
    quotes:
      - "From $ 199 per month"
      - "# of Entries 1,000 10,000 1,000,000+"
      - "Seats 3 10 200"
  - url: https://www.sanity.io/docs/content-lake/graphql
    quotes:
      - "Sanity supports generating and deploying a GraphQL API from your schema, but we really recommend trying GROQ."
  - url: https://hygraph.com/docs/getting-started
    quotes:
      - "Hygraph exposes your content through a globally distributed GraphQL API. You query your own content and federated remote sources in a single request."
  - url: https://www.sanity.io/docs/studio/deployment
    quotes:
      - "is an open-source React-based single-page application (SPA) that runs entirely in the browser and connects with Sanity's hosted APIs and Content Lake."
---

DatoCMS (also written Dato CMS) is a hosted, cloud-based headless CMS:[^3] editors manage content in its admin area, and developers fetch that content through a GraphQL API[^4] to build the site in their own framework. It is made by Dato srl of Milan.[^1] DatoCMS does not host your website or hold its code.[^2]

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

DatoCMS has a free plan. The Professional plan starts at €149 a month billed yearly, or €199 billed monthly. These are the included amounts on December 30, 2026:[^11]

| | Free | Professional | Extra on Professional |
|---|---|---|---|
| Projects | 3 | 1 | €39 a month each, up to 10 |
| Collaborators per project | 1 | 10 | €9 a month each, up to 100 |
| Records | 300 | 100,000 | €9 a month per 10,000, up to 200,000 |
| Languages | 5 | 5 | €19 a month each, up to 10 |
| Delivery API calls a month | 100,000 | 1 million | €9 per million |
| Traffic a month | 10 GB | 1 TB | €29 per 150 GB |
| File storage | 200 MB | 500 GB | Cannot be extended |
| Edit history | 3 days | 60 days | Cannot be extended |

Enterprise has custom prices, and is the plan with single sign-on and audit logs.[^11] Cached responses count as calls too, so caching on DatoCMS's side does not lower the bill.[^13] Caching on your own side does.

Do not run a business site on the free plan. When one monthly limit is reached, every project in the account is suspended until the next month: admin, API and image addresses all stop.[^12] A free account is also deleted, with its projects, about three months after its owner has gone a year without logging in. A collaborator's login does not count, and only the owner gets the warnings.[^12]

## DatoCMS, Sanity or Hygraph

All three are hosted headless CMSs that need a developer for the front end. Price, plan limits and query language set them apart. Prices are the vendors' list prices.

| | DatoCMS[^11] | [Sanity](doc:sanity)[^15] | [Hygraph](doc:hygraph)[^16] |
|---|---|---|---|
| First paid plan | From €149 a month | $15 per seat a month | From $199 a month |
| People on that plan | 10 per project | Up to 50 | 10 |
| Content items on that plan | 100,000 records | 25,000 documents | 10,000 entries |
| Free plan | 1 collaborator, 300 records | 20 seats, 10,000 documents | 3 seats, 1,000 entries |
| Query language | GraphQL[^4] | GROQ, with GraphQL as an option[^17] | GraphQL[^18] |

- **Sanity** is cheapest for a small team. Its editing app is an open-source React app[^19] that your developers set up.
- **Hygraph** can [pull in data from other systems](doc:hygraph#how-it-works) through the same API.[^18]
- **DatoCMS** allows the most content on its first paid plan, and gives each project a hosted admin area for editors.[^3]

## When to choose something else

- You want to host the CMS yourself, or own the database.
- There is no developer to build the front end.
- Traffic is high and the budget is fixed.
