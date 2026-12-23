---
title: ButterCMS
summary: Hosted headless CMS with a ready-made blog engine, marketing pages and collections, delivered through a REST API.
status: proven
checked: 2026-12-22
sources:
  - url: https://martechseries.com/content/tiugo-technologies-expands-portfolio-of-developer-platforms-with-buttercms-acquisition/
    quotes:
      - "December 15, 2022"
      - "announced the acquisition of ButterCMS (Butter), a provider of headless CMS software tools and solutions for developers"
  - url: https://uploadcare.com/blog/uploadcare-joins-forces-with-tiugo-technologies/
    quotes:
      - "Being a part of the Tiugo Technologies family, alongside platforms such as TinyMCE, CKEditor, and ButterCMS"
  - url: https://buttercms.com/docs/api/concepts/blog-posts-key-concepts
    quotes:
      - "Unlike Pages and Collections, the Blog Post schema cannot be modified through the dashboard or API."
      - "Unlike Pages, Blog Posts do not support creating draft versions over existing published content"
  - url: https://buttercms.com/docs/api/concepts/pages-key-concepts
    quotes:
      - "A one-off page with a unique schema"
      - "A template shared across multiple pages"
  - url: https://buttercms.com/docs/api/concepts/collections-key-concepts
    quotes:
      - "tables of organized content designed for reference by Pages or direct API queries"
      - "Categories and tags, team member directories, product catalogs, location data"
  - url: https://buttercms.com/docs/api/overview
    quotes:
      - "ButterCMS provides a Read API for reading content and a Write API for writing content."
  - url: https://buttercms.com/pricing/
    quotes:
      - "Every plan includes unlimited users and components"
      - "50K API calls/month"
      - "100K API calls/month"
      - "500K API calls/month"
      - "1M API calls/month"
      - "Write API (Write limit up to 2K calls/month)"
      - "Webhooks Video uploads"
      - "Custom write limit Custom webhooks"
      - "Multi environment"
  - url: https://buttercms.com/docs/build-your-app/performance/usage-limits.md
    quotes:
      - "Paid plans are billed for API calls and bandwidth used above the plan"
      - "API requests are blocked until the start of the next UTC calendar month"
      - "| **Bandwidth/month** | 100 GB | 250 GB | 500 GB | 1 TB | Custom |"
      - "| **Collection Items** | 50 | 100 | 500 | 1,000 | Custom |"
      - "| **Locales** | ❌ | ❌ | ❌ | 3 | Custom |"
  - url: https://buttercms.com/docs/api/concepts/webhooks-overview
    quotes:
      - "Webhooks require account-level enablement, and availability varies by plan."
  - url: https://buttercms.com/docs/api/concepts/rest-endpoints-urls
    quotes:
      - "All ButterCMS REST endpoints for Pages, Collections, Blog Posts"
---

ButterCMS adds a blog and landing pages to an application you already have. Developers connect it once, and marketing staff can then publish without a deployment. It renders no pages: your application asks its REST API for content and prints the HTML.[^10]

Tiugo Technologies announced that it had bought ButterCMS in December 2022.[^1] Tiugo also owns TinyMCE, CKEditor and Uploadcare.[^2]

## Three kinds of content

- **Blog posts** have a fixed set of fields that you cannot change.[^3] You supply only the templates.
- **Pages** have the fields you define. A page is either a single one-off or belongs to a page type that many pages share.[^4]
- **Collections** are tables of reusable items, such as team members or locations, which pages can refer to.[^5]

If your articles need extra fields, build them as a page type, not as blog posts. That also gives you drafts of articles that are already live, which the blog engine does not support.[^3]

There are two APIs, one to read and one to write.[^6]

## What the plan decides

Every plan has unlimited users. The limits are on content, API calls and bandwidth, among others:[^7][^8]

| | Free | Basic | Advanced | Professional |
|---|---|---|---|---|
| API calls a month | 50,000 | 100,000 | 500,000 | 1 million |
| Bandwidth a month | 100 GB | 250 GB | 500 GB | 1 TB |
| Pages | 5 | 20 | 50 | 100 |
| Blog posts | 50 | 100 | 500 | Unlimited |
| Collection items | 50 | 100 | 500 | 1,000 |
| Locales | None | None | None | 3 |
| Webhooks and Write API | No | No | Add-on | Add-on |

Enterprise limits are negotiated, and webhooks and the Write API are included.[^7] Over the API limit, a free account is blocked until the next month and a paid one is billed.[^8]

Look at webhooks before you choose. They tell your site that content has changed, and without them it has to poll or rebuild on a timer. They have to be enabled on your account.[^9]

## Who it suits

Companies with an existing web application that need a blog or landing pages inside it, and would otherwise run WordPress on the side.

Choose something else if you want GraphQL, software you can host yourself, or many locales without an Enterprise contract, or if you have no developer to connect it.
