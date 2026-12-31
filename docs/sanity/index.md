---
title: Sanity
summary: "Sanity is a hosted headless CMS: content lives in its cloud and your own front end displays it. The parts, the free and $15-a-seat plans, and the limits."
status: proven
checked: 2026-12-30
sources:
  - url: https://www.sanity.io/docs/studio/deployment
    quotes:
      - "is an open-source React-based single-page application (SPA) that runs entirely in the browser and connects with Sanity's hosted APIs and Content Lake."
      - "Self-hosting: you deploy the studio to any hosting platform that supports single-page application (SPA) routing."
      - "Sanity serves the studio for you at a my-company.sanity.studio URL."
  - url: https://www.sanity.io/docs/platform-management/platform-terminology
    quotes:
      - "Your various frontends and the Sanity Studio can be configured to query from or write data to multiple projects."
      - "A project is a self-contained collection of datasets, members, and configuration options such as webhooks and tokens."
  - url: https://www.sanity.io/docs/content-lake/graphql
    quotes:
      - "Sanity supports generating and deploying a GraphQL API from your schema, but we really recommend trying GROQ."
  - url: https://www.sanity.io/pricing
    quotes:
      - "Up to 20 user seats"
      - "2 datasets (public only)"
      - "$15per seat / month"
      - "Up to 50 user seats"
      - "2 datasets (private or public)"
      - "Custom roles and access control"
      - "Single sign-on with SAML"
      - "API requests (per month) 250k 250k Custom"
      - "API CDN requests (per month) 1m 1m Custom"
      - "Documents 10k 25k Custom"
  - url: https://www.sanity.io/docs/platform-management/plans-and-payments
    quotes:
      - "Free projects can't incur overage: when a Free project reaches a quota, the affected functionality is blocked."
      - "Usage beyond the included quota is automatically billed as overage."
      - "If a project reaches its quota for Documents, Assets, API, APICDN, or Bandwidth, specific functionality will be blocked"
      - "The Free, Growth Trial, and Growth plans do not allow overages above the included document quota."
      - "A document with unpublished changes counts as two documents: the draft and the published version."
  - url: https://www.heavybit.com/press/heavybit-welcomes-new-member-sanity
    quotes:
      - "Launched in 2017 in Oslo, Norway"
  - url: https://techcrunch.com/2020/10/14/sanity-a-platform-to-build-and-manage-content-flows-on-sites-raises-9-3m-from-ev-williams-threshold-and-more
    quotes:
      - "It was built originally by an agency in Oslo, Norway, as part of a remit to rethink and recast how to present works for a new website for OMA"
  - url: https://www.sanity.io/docs/content-lake/keeping-your-data-safe
    quotes:
      - "everyone can query for content in the dataset without being authorized"
      - "Assets stored in a dataset are public on the asset CDN, even when the dataset is private."
---

Sanity is a headless CMS that stores your content in a hosted database, the Content Lake. Editors work in Sanity Studio, an open-source React app that your developers configure.[^1] Your own site or app fetches the content through an API and displays it.[^2]

It suits teams with front-end developers, above all when several sites or apps share content. Choose something else if you want a finished website without building one. To weigh it against similar products, see [DatoCMS, Sanity or Hygraph](doc:datocms#datocms-sanity-or-hygraph).

## The parts

| Part | What it does |
|---|---|
| Studio | The editing app. Sanity can host it at a `sanity.studio` address, or you host it yourself[^1] |
| Project | Holds datasets, members, webhooks and tokens[^2] |
| Dataset | One body of content, such as `production` |
| GROQ | Sanity's query language. GraphQL is available, but you have to deploy it, and Sanity recommends GROQ[^3] |

Because the Studio is code in your repository, a new content type is a developer's job, not a setting.

## What the plans change

| | Free | Growth | Enterprise |
|---|---|---|---|
| Price | $0 | $15 per seat a month | Custom |
| Seats | 20 | 50 | Custom |
| Datasets | 2, public only | 2, private or public | Custom |
| Documents | 10,000 | 25,000 | Custom |
| API requests a month | 250,000 | 250,000 | Custom |
| API CDN requests a month | 1 million | 1 million | Custom |
| Custom roles, SAML sign-in | No | No | Yes |

These are the list prices and included amounts on December 30, 2026.[^4]

Two limits catch people out:

- A Free project that uses up its requests or bandwidth stops serving content, while a Growth project is billed for the extra.[^5] See [content disappears from the whole site](doc:sanity/troubleshoot/common-problems#content-disappears-from-the-whole-site).
- The document limit is hard on Growth too, and a published document with unpublished edits counts twice.[^5]

On Free, anyone can query your published content without signing in. Uploaded images and files stay public at their URL even in a private dataset.[^8]

## What it means for tracking

There is no Sanity page to paste a tag into. [Add scripts](doc:sanity/setup/add-scripts) in the front end, and keep them out of the Studio and out of previews.

## Where it came from

An agency in Oslo built it for the website of OMA, the architecture firm, and later spun it out.[^7] It launched as a company in 2017.[^6]
