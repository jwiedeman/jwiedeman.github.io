---
title: Cosmic
summary: "Cosmic (formerly Cosmic JS) is a hosted headless CMS with a REST API and a JavaScript SDK. How content is organized, and what the free and paid plans allow."
status: proven
checked: 2026-12-30
sources:
  - url: https://www.cosmicjs.com/docs
    quotes:
      - "Cosmic is a headless CMS. Content is read and written over a REST API at https://api.cosmicjs.com/v3"
      - "The JavaScript SDK is @cosmicjs/sdk."
  - url: https://www.cosmicjs.com/docs/dashboard/buckets
    quotes:
      - "Object types are how you organize your content into specific content models."
      - "Use Metafields to create your Object type content model."
      - "Objects are the building blocks of your content in Cosmic."
      - "Promote content moves selected Objects from one Bucket to another Bucket in the same Project."
      - "does not include team members, Object revisions, or backups"
      - "All Buckets include the ability to import or export all of the content in the Bucket at any time. This export is a JSON file"
  - url: https://www.cosmicjs.com/pricing.md
    quotes:
      - "A Project is your workspace for one product or site, and it is what a plan applies to."
      - "Buckets are separate content environments, commonly one each for development, staging and production."
      - "| Buckets | 1 | 2, then $29 each | 3, then $29 each | 5, then $29 each | Custom |"
      - "| Objects | 1,000 | 5,000 | 20,000 | 50,000 | Custom |"
      - "| API requests, uncached | 10k / mo | 15k / mo, then $0.23 per 10k"
      - "$99/mo, or $1,069/yr billed yearly. For small teams and growing projects."
      - "$299/mo, or $3,229/yr billed yearly. For teams collaborating on content."
      - "$499/mo, or $5,389/yr billed yearly. For companies running on Cosmic."
      - "| Team members | 2 | 3, then $29 each | 5, then $29 each | 10, then $29 each | Custom |"
      - "Objects and object types stop at the allowance on every plan, including paid plans."
      - "All locale versions of an Object count as one, so translations do not consume extra capacity."
      - "No. Cosmic is a hosted platform"
      - "| Revision history | Add-on, $99/mo | Add-on, $99/mo | Add-on, $99/mo | Add-on, $99/mo | Custom |"
      - "| Automatic Backups | Add-on, $99/mo | Add-on, $99/mo | Add-on, $99/mo | Add-on, $99/mo | Custom |"
      - "A new Project gets 14 days of the Team plan, with no card required, starting when you add its first Object or media file."
      - "When the 14 days end, the Project moves to Free unless you choose a paid plan."
      - "$999/mo, or $10,789/yr billed yearly. Several projects, one team, one bill."
      - "$2,999/mo, or $32,389/yr billed yearly. For larger teams running many projects."
  - url: https://www.cosmicjs.com/docs/insights
    quotes:
      - "Cosmic Insights is the analytics layer of the Cosmic platform."
      - "Insights is included in every Cosmic plan."
      - "If your app is built or deployed via Cosmic AI Build"
  - url: https://www.cosmicjs.com/docs/dashboard/application-workflows
    quotes:
      - "Vercel integration with automatic deployments"
      - "Connect existing GitHub repositories or create new ones"
  - url: https://sia.hackernoon.com/evolution-of-the-content-management-system-and-the-cms-api-bfdfff86fc5b
    quotes:
      - "Today we’re going to catch up with Cosmic JS CEO Tony Spiro"
      - "Since launching in 2016, we’ve seen thousands of developers from 120+ countries use Cosmic JS"
  - url: https://www.cosmicjs.com/docs/dashboard/cosmic-pages.md
    quotes:
      - "Convert any Object in your Cosmic Project into a page with a single click, no coding required."
---

Cosmic, formerly Cosmic JS, is a hosted headless CMS: it stores your content and media and returns them over a REST API.[^1] It launched in 2016 as Cosmic JS.[^6] The official JavaScript SDK is `@cosmicjs/sdk`.[^1] The pages visitors see come from a separate site, which you build in any framework or have Cosmic's AI builder make for you.[^4]

It suits a small team that has a developer and wants a plain API with little setup. It is a poor fit if nobody on the team can look after the site's code. It is also ruled out if you must run the CMS on your own servers, because Cosmic is hosted only.[^3]

## How content is organized

- A **project** holds one site or product. The plan is bought per project.[^3]
- A **bucket** is a separate content environment inside a project, commonly one each for development, staging and production.[^3] Selected content can be promoted from one bucket to another in the same project.[^2]
- An **object type** is a content model, made of fields called **metafields**.[^2]
- An **object** is one piece of content.[^2] All its translations together count as one object.[^3]

## What it costs

These are monthly prices per project.[^3]

| Plan | Price | Buckets | Objects | Team members |
|---|---|---|---|---|
| Free | $0 | 1 | 1,000 | 2 |
| Builder | $99 | 2 | 5,000 | 3 |
| Team | $299 | 3 | 20,000 | 5 |
| Business | $499 | 5 | 50,000 | 10 |
| Enterprise | Custom | Custom | Custom | Custom |

Workspaces, which pool several projects under one bill, cost $999 or $2,999 a month.[^3]

Check these before you commit:

- **The free plan can look bigger than it is.** A new project gets 14 days of the Team plan, then drops to Free unless you pay.[^3] Test against the Free limits, not the trial ones.
- **Objects stop at the limit, even on paid plans.** You cannot create more until you upgrade, delete some or buy a pack.[^3]
- **Going back to an old version costs extra.** Revision history and automatic backups are add-ons at $99 a month each on the plans from Free to Business.[^3] Without them, export the bucket yourself on a schedule.
- **Uncached API requests are counted separately.** Free includes 10,000 a month.[^3] [Slow loading](doc:cosmic/troubleshoot/slow-loading) explains what counts as uncached.

## What else is in the box

Cosmic has its own web analytics, Cosmic Insights, on every plan.[^4] It can also connect a GitHub repository and deploy it through Vercel.[^5] A single object can be published at a public address of its own, called a Cosmic Page, which helps when someone without a login has to review it.[^7] You can ignore all of these and use Cosmic only as an API.

## Leaving

Every bucket can be exported as a JSON file at any time. The export leaves out team members, revisions and backups.[^2]
