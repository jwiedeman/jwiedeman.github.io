---
title: Storyblok
summary: Headless CMS with a visual editor; it stores content and serves it by API, and your own front end prints the pages.
status: proven
checked: 2026-12-22
sources:
  - url: https://www.storyblok.com/docs/concepts/technical-requirements
    quotes:
      - "It doesn’t render or host your website."
      - "The frontend that turns that content into pages is your own application, deployed to a hosting provider of your choice."
      - "The domain your visitors use."
      - "The preview deployment that the Visual Editor loads."
  - url: https://www.storyblok.com/about
    quotes:
      - "When we started Storyblok in 2017"
  - url: https://techcrunch.com/2022/05/17/storyblok-raises-47m-to-build-out-its-headless-cms-aimed-at-non-technical-users-like-marketers
    quotes:
      - "Angerer and his co-founder Alexander Feiglstorfer came up with the idea in 2017"
      - "CEO and co-founder Dominik Angerer"
  - url: https://www.evi.gv.at/f/479743f
    quotes:
      - "Storyblok GmbH 4020 Linz"
  - url: https://www.storyblok.com/docs/concepts/blocks
    quotes:
      - "A block can be an entire entry (a story) or one piece of an entry."
      - "Nestable blocks are children of other blocks."
  - url: https://www.storyblok.com/docs/api/content-delivery/v2/stories/the-story-object
    quotes:
      - "The content version to retrieve: draft or published. Default is published. Retrieving draft requires a preview access token."
  - url: https://www.storyblok.com/docs/concepts/access-tokens
    quotes:
      - "Use the Management API’s personal access tokens to perform create, read, update, delete (CRUD) operations across spaces."
  - url: https://www.storyblok.com/docs/concepts/visual-editor
    quotes:
      - "The Visual Editor loads your webpage in an iframe."
      - "The @storyblok/preview-bridge handles most of the heavy lifting required for live editing."
  - url: https://www.storyblok.com/docs/manuals/spaces
    quotes:
      - "Each space stores distinct stories, blocks, assets, datasources, and configurations (for example, workflows, users, roles, access tokens)"
      - "A space's server location is permanent. To use a different server location, create a new space and migrate your content with the Storyblok CLI."
      - "Duplicating a space doesn’t copy its assets."
  - url: https://www.storyblok.com/pricing
    quotes:
      - "Starter Free Get Started for Free Growth $99.00 Try for Free Growth Plus $349.00 Try for Free Premium Custom Contact Sales Elite Custom Contact Sales"
      - "Users/Seats included 1 5 15 Custom Custom"
      - "API Requests per month 100,000 1,000,000 4,000,000 Custom Custom"
      - "Monthly Traffic included 100GB 400GB 1TB Custom Custom"
      - "Custom Roles --- Not available --- Not available --- Not available 10 Unlimited"
      - "Releases --- Not available --- Not available --- Not available 20 Unlimited"
      - "GraphQL Content Delivery API --- Not available --- Not available --- Not available Yes Yes"
      - "Single Sign-On --- Not available --- Not available --- Not available Yes Yes"
  - url: https://www.storyblok.com/docs/concepts/traffic
    quotes:
      - "Requests that the CDN cache serves count toward neither traffic nor the API request quota."
---

Storyblok is a headless CMS. Editors build pages from reusable blocks in a visual editor, and an API delivers the result to a website or app that you build and host.[^1] Dominik Angerer and Alexander Feiglstorfer started it in 2017,[^2][^3] and the company is registered in Linz, Austria.[^4]

It suits a team with front-end developers whose editors still want to see the page while they work. Without developers it is the wrong choice, because Storyblok does not render or host your site.[^1]

## How the pieces fit

- A **space** holds one project: its stories, blocks, assets, users, roles and tokens.[^9]
- A **story** is one entry, often a page. It is itself a block, and other blocks nest inside it.[^5]
- The **Content Delivery API** returns stories. It serves the published version by default, and the draft version only to a preview token.[^6]
- The **Management API** creates and changes content, using a personal token.[^7]
- The **Visual Editor** opens your real site in an iframe. A script, the preview bridge, connects the two.[^8]

You own the code, the domain and the preview deployment that the Visual Editor loads.[^1] So page speed, tags and consent are mostly decided in your front end. [Add scripts and tags](doc:storyblok/setup/add-scripts) and [Slow loading](doc:storyblok/troubleshoot/slow-loading) cover the parts Storyblok does affect.

## What each plan gives you

List prices in US dollars, billed monthly:[^10]

| | Starter | Growth | Growth Plus | Premium, Elite |
|---|---|---|---|---|
| Price | Free | $99 | $349 | Custom |
| Seats included | 1 | 5 | 15 | Custom |
| API requests a month | 100,000 | 1,000,000 | 4,000,000 | Custom |
| Traffic a month | 100 GB | 400 GB | 1 TB | Custom |

API requests answered by Storyblok's cache do not count toward either allowance,[^11] so a site that caches well can stay on a smaller plan.

Custom roles, releases, the GraphQL API and single sign-on exist only on Premium and Elite.[^10] If you need any of them, budget for a sales contract from the start. No self-service plan has them as an add-on.[^10]

## Decide before you start

The server location of a space is permanent. Moving means creating a new space and migrating the content with the command-line tool.[^9] Duplicating a space does not copy its assets either.[^9] Pick the region before anyone enters content.
