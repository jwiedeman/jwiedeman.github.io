---
title: Hygraph
summary: "Hygraph, called GraphCMS until 2022, is a hosted headless CMS with one GraphQL API. How it works, what Hobby and Growth cost, and where the limits are."
status: proven
checked: 2026-12-30
sources:
  - url: https://hygraph.com/about
    quotes:
      - "Hygraph was founded in 2017 as GraphCMS and renamed to Hygraph in 2022."
      - "The product, team, and customers stayed the same."
      - "Hygraph is headquartered in Berlin, Germany and was founded in Gießen, Germany."
  - url: https://prnewswire.co.uk/news-releases/hygraph-launches-new-federated-content-platform-for-the-era-of-composable-architectures-848410861.html
    quotes:
      - "BERLIN, July 12, 2022"
      - "rebranding from GraphCMS to Hygraph"
  - url: https://hygraph.com/faq
    quotes:
      - "We provide the API for the content but not a full-stack solution to manage your frontend deployments."
  - url: https://hygraph.com/docs/getting-started
    quotes:
      - "Hygraph exposes your content through a globally distributed GraphQL API. You query your own content and federated remote sources in a single request."
      - "You define your content structure by creating models"
  - url: https://hygraph.com/docs/api-reference/content-api/content-stages
    quotes:
      - "Each project comes with stages DRAFT, and PUBLISHED."
      - "Every mutation besides publish and unpublish, will only update the DRAFT version."
  - url: https://hygraph.com/docs/developer-guides/remote-data/overview
    quotes:
      - "which can be queried through a RESTful or GraphQL API"
      - "without having to migrate the content itself"
  - url: https://hygraph.com/docs/api-reference/basics/environments
    quotes:
      - "Safely work on isolated instances of your project with environments."
      - "not to be used for editorial workflows"
  - url: https://hygraph.com/docs/developer-guides/visual-editing/visual-editing-overview
    quotes:
      - "Click to Edit requires additional SDK setup."
  - url: https://hygraph.com/pricing
    quotes:
      - "From $ 199 per month"
      - "# of Entries 1,000 10,000 1,000,000+"
      - "Seats 3 10 200"
      - "# of Models 20 40 Up to 500"
      - "# of Locales 2 3 Up to 80"
      - "# of Environments 1 2 Up to 10"
      - "Version retention period - 14 days Up to 365 days"
      - "Custom Roles & Permissions 0 0 Up to 30"
      - "Scheduled Publishing - -"
      - "SSO - - Multi tenancy"
      - "Remote Sources 0 1 Up to 10"
      - "500,000 (Hard limit)"
      - "1,000,000 (With overages)"
      - "500 GB (With overages)"
      - "100 GB (Hard limit)"
      - "Overages: 0.20$ per 10,000 api calls"
      - "Overages: 0.20$ per 1GB of asset traffic"
      - "Assets also count against your content entry limit."
  - url: https://hygraph.com/docs/api-reference/limits/plan-limits
    quotes:
      - "Assets and other environments don't count."
      - "On the Hobby plan, a project over its API operations gets 402 on every Content API request until the next billing period starts or the project is upgraded."
      - "On the Hobby plan, a project over its asset traffic gets 402 on asset URLs"
      - "When a trial expires, the Content API returns 402"
  - url: https://hygraph.com/product
    quotes:
      - "Hygraph does not offer a self-hosted or on-premise deployment"
  - url: https://raw.githubusercontent.com/hygraph/rich-text/main/packages/react-renderer/package.json
    quotes:
      - "@graphcms/rich-text-react-renderer"
      - "Hygraph Rich Text React renderer"
---

Hygraph is a hosted headless CMS that delivers content through a single GraphQL API, and can include data from other systems in the same query.[^4] It was called GraphCMS until 2022.[^1] You build and host the website yourself.[^3]

The company began in Gießen, Germany, in 2017.[^1] The present name was announced on July 12, 2022.[^2] The product stayed the same, and the company is now based in Berlin.[^1] Some of its packages, such as `@graphcms/rich-text-react-renderer`, still carry the first name.[^12]

## How it works

- **Models** describe your content. The content comes out of a single GraphQL API.[^4]
- **Stages.** Every project has `DRAFT` and `PUBLISHED`. Saving changes only the draft, and publishing copies it to the other stage.[^5] Which one a website receives depends on [the stage it asks for](doc:hygraph/troubleshoot/common-problems#drafts-on-the-live-site-or-missing-changes).
- **Remote sources.** A field can be filled from another REST or GraphQL service without moving the data into Hygraph.[^6] One query can then return a description from Hygraph and a price from the shop.
- **Environments** are separate copies for changing and testing models. Hygraph says not to use them for editorial work.[^7]
- **Live preview and Click to Edit** show your own site beside the entry. The second needs an extra package in your front end.[^8]

## What it costs

The two plans you can buy without talking to sales:[^9]

| | Hobby | Growth |
|---|---|---|
| Price a month | $0 | from $199 |
| API calls a month | 500,000 | 1,000,000 |
| Asset traffic | 100 GB | 500 GB |
| Entries | 1,000 | 10,000 |
| Seats | 3 | 10 |
| Remote sources | None | 1 |
| Models | 20 | 40 |
| Languages | 2 | 3 |
| Environments | 1 | 2 |
| Older versions kept | None | 14 days |

Neither plan has custom roles, single sign-on or scheduled publishing.[^9] Those need Enterprise, whose prices are not published. On Growth, extra use costs $0.20 per 10,000 calls and $0.20 per GB.[^9]

Do not run a business site on Hobby. Over the monthly call limit, every content request from your site fails with error 402 until the next billing period or an upgrade. Over the traffic limit, images and other files fail in the same way. An expired trial also stops the API.[^10]

Hygraph contradicts itself on whether images use up the entry limit. The pricing page says they do.[^9] The documentation says they do not.[^10] Ask before you plan a large image library around it.

## When to choose something else

A table sets [DatoCMS, Sanity and Hygraph](doc:datocms#datocms-sanity-or-hygraph) side by side. Hygraph is the wrong choice in these cases:

- You must host the CMS yourself. Hygraph has no such option.[^11]
- Your developers do not want to work with GraphQL.
- You want a finished website without building a front end.
- Combining data from several systems is the reason you want it, and the budget is small. Hobby has no remote sources and Growth has one.[^9]
