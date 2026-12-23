---
title: Prismic
summary: A headless CMS for marketing sites. Developers build page sections called slices, and editors assemble pages from them.
status: proven
checked: 2026-12-22
sources:
  - url: https://prismic.io/docs/unsupported-integration
    quotes:
      - "Prismic has first-class integrations for the following frameworks"
      - "Prismic no longer officially supports the following integrations"
      - "Until then, the Prismic API will continue to work in your project."
  - url: https://prismic.io/docs/overview
    quotes:
      - "It shows all the content repositories you have access to, one for each website."
      - "Slices are reusable sections like banners, galleries, or testimonials."
      - "Pages in your repository are created and edited using the Page Builder."
  - url: https://prismic.io/docs/slice-machine
    quotes:
      - "Slice Machine is deprecated. It is replaced by the Type Builder and the Prismic CLI. Existing projects still work. New projects must use the Type Builder."
  - url: https://prismic.io/docs/type-builder
    quotes:
      - "The Type Builder is a cloud-based interface for content modeling directly in the Prismic web UI."
      - "The CLI syncs content models, generates TypeScript types, and integrates Prismic into your website."
  - url: https://prismic.io/pricing
    quotes:
      - "A repository is an independent working space with its own set of content, users, endpoint, and subscription."
      - "Paid overages allowed up to 500 GB at $0.30/GB"
      - "$150/month Per repository paid annually"
      - "$10/month Per repository paid annually"
      - "$25/month Per repository paid annually"
      - "API calls/month 4 million 4 million 4 million 5 million 10 million"
      - "$675/month Per repository paid annually"
      - "25 users 5 million API calls a month"
      - "Unlimited users 10 million API calls a month"
      - "7 users 4 locales"
      - "1 user 4 million API calls a month"
      - "3 users 100 GB of built-in CDN bandwidth a month"
  - url: https://prismic.io/docs/billing
    quotes:
      - "Free plans don't allow overages. If usage exceeds the plan's limits, the repository will be locked until usage is reduced or a paid plan is selected."
      - "When a repository reaches its plan limits (API Call or Bandwidth), it automatically upgrades to the next plan tier that supports its current usage."
      - "Paid overages are allowed up to the plan's limit."
      - "Keep automatic upgrades enabled (default)."
  - url: https://www.cmswire.com/digital-experience/from-syria-to-silicon-valley-entrepreneur-spotlight-on-sadek-drobi
    quotes:
      - "You co-founded Prismic.io in 2013"
  - url: https://prismic.io/about
    quotes:
      - "Prismic was created by a team of 7 building sites for a living in an agency."
  - url: https://prismic.io/docs/fetch-content
    quotes:
      - "Content is served as JSON and works directly with Prismic's SDKs."
      - "All published content is publicly accessible through the API by default."
---

Prismic stores content and serves it as JSON over an API.[^9] The site itself is a separate project, hosted wherever you like. Prismic supports three frameworks for it: Next.js, Nuxt and SvelteKit.[^1]

Its main idea is the **slice**: a page section, such as a banner or a gallery, that editors reuse on any page.[^2] A developer builds each one once. This suits marketing teams that publish many landing pages and have a developer to build the sections. It is the wrong tool without one, and for content that is mostly data rather than pages.

## How it is put together

- A **repository** holds one website.[^2] It has its own content, users, API endpoint and subscription, so each site is paid for separately.[^5]
- The **Page Builder** is where editors create and edit pages.[^2]
- The **Type Builder**, in the browser, is where developers define page types, slices and fields.[^4] The Prismic CLI copies those models into the project.[^4]
- **Slice Machine**, the older local tool, is deprecated. Existing projects still work, but new ones must use the Type Builder.[^3] Many tutorials still describe Slice Machine.

## Know before choosing it

- **The framework list is short.** Gatsby, Express, Laravel, PHP, plain React and plain Vue are among the integrations no longer officially supported. Sites built with them keep working, because the API does.[^1]
- **Published content is public.** Anyone can read it through the API unless you [make the API private](doc:prismic/admin/access-overview#who-can-read-the-content).[^9]
- **Slices tie you in.** Content can be read out through the API, but your components and queries are written for Prismic's format.
- **Traffic changes the bill.** By default, a paid repository that reaches its API limit moves to the next plan automatically. Extra bandwidth is first billed per GB, then moves it up too once a cap is passed. A free repository is locked.[^6]
- **Previews run on your real site**, so [scripts need a check](doc:prismic/setup/add-scripts) to keep editors out of your data.

## Plans

Prices are per repository, per month, when paid yearly.[^5]

| Plan | Price | Users | API calls a month |
|---|---|---|---|
| Free | $0 | 1 | 4 million |
| Starter | $10 | 3 | 4 million |
| Small | $25 | 7 | 4 million |
| Medium | $150 | 25 | 5 million |
| Platinum | $675 | Unlimited | 10 million |
| Enterprise | Custom | Unlimited | Custom |

The step to watch is Small to Medium. It is six times the price, and it is where [roles below Administrator](doc:prismic/admin/roles) begin.

## Origin

Prismic was co-founded by Sadek Drobi in 2013.[^7] It came out of an agency, where a team of seven built sites for a living.[^8]
