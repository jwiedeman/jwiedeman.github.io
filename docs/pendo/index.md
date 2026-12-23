---
title: Pendo
summary: Product analytics and in-app guides for software teams; it records page loads and clicks from the day it is installed, so Pages and Features can be tagged later, and shows guides to targeted visitors and accounts.
status: proven
checked: 2026-12-22
sources:
  - url: https://support.pendo.io/hc/en-us/articles/23335876011803-Events-overview
    quotes:
      - "we start collecting event data from the moment Pendo is installed on your application"
      - "Page rules can consist of an individual URL or a group of URLs"
      - "Feature rules are created with specific CSS selectors"
      - "must be configured by a developer, and aren't captured retroactively"
  - url: https://www.pendo.io/pricing/
    quotes:
      - "Sentiment (NPS, PMF, CSAT surveys)"
      - "Pendo pricing is based on Monthly Active Users (MAUs)"
      - "supports unlimited web and mobile app keys for up to 500 monthly active users (MAUs)"
  - url: https://support.pendo.io/hc/en-us/articles/21326198721563-Choose-IDs-and-metadata
    quotes:
      - "Pendo displays information at the individual level (visitors) and the organization level (accounts)"
      - "a new record is created for that visitor or account with new product usage history and no guide view history"
  - url: https://support.pendo.io/hc/en-us/articles/360035077512-Multi-app-subscriptions
    quotes:
      - "Every Pendo subscription has a default application and can contain additional applications"
      - "Each application has its own Public App ID in the install script"
  - url: https://support.pendo.io/hc/en-us/articles/10508118459035-Pendo-data-processing-and-visibility
    quotes:
      - "Pendo processes Page, Feature, and Track Event data in real time, so new usage data typically appears in Pendo within 1 minute"
  - url: https://support.pendo.io/hc/en-us/articles/21163862516507
    quotes:
      - "Your IT team deploys the browser extension to your end-users and configures it with the extension API key, Visitor IDs, and metadata"
  - url: https://support.pendo.io/hc/en-us/articles/360032294291-Configure-Track-Events
    quotes:
      - "its quotes, the JSON object, and its brackets and values can't exceed 512 bytes"
  - url: https://support.pendo.io/hc/en-us/articles/21202637874587-Identity-mapping-overview
    quotes:
      - "Identity mapping is part of Pendo's anonymous visitor tracking add-on"
      - "Without identity mapping, Pendo maintains two separate Visitor IDs for the same user"
  - url: https://support.pendo.io/hc/en-us/articles/360051268732-Subscription-data-retention
    quotes:
      - "Pendo retains subscription raw event data for a period of 7 years (84 months)"
      - "access to the data within the Pendo UI is limited to 1 year (12 months) for Pendo Free"
  - url: https://www.pendo.io/pendo-free/
    quotes:
      - "Existing Pendo Free customers can continue using it as-is"
      - "Novus is a different product built for a different way of working"
  - url: https://support.pendo.io/hc/en-us/articles/15968607780123-MAU-limits
    quotes:
      - "based on generalized trends obtained from a daily random sampling equal to your MAU threshold"
---

Pendo is for teams that run a software product with logged-in users, want to know how it is used, and want to guide people inside it. One script does both jobs: it records behavior and it draws the guides. Paid plans can add session replay, more survey types, email journeys (Orchestrate), feedback (Listen) and warehouse export (Data Sync).[^2]

## How it works

1. A **subscription** holds one or more **applications**, and each has its own Public App ID in its install script.[^4]
2. The script passes a **visitor ID** (the person) and an **account ID** (the customer company). Pendo reports at both levels.[^3]
3. Pendo stores page loads and clicks from the moment it is installed. You later label them: **Pages** by URL rule, **Features** by CSS selector.[^1]
4. Developers send **Track Events** for anything else. These are not retroactive.[^1]
5. Guides are aimed at segments built from the same data.

New usage normally shows within a minute.[^5]

## Who it suits

- B2B software companies that need usage by customer account, not only by user.
- Product teams that want to define reports without asking for a release.
- IT departments measuring tools they did not build, by deploying Pendo's browser extension to staff.[^6]

## When to use something else

- **A marketing site or shop.** The product is built around identified users and accounts, and the price follows monthly active users.[^2] High anonymous traffic is the expensive case.
- **A public price list.** Only Free, up to [[fact:pendo#free_mau]], has one.[^2] See [plans](doc:pendo/admin/plans).
- **Rich event payloads.** The properties of one Track Event must fit in [[fact:pendo#track_properties_limit]].[^7]

## What surprises people

- **IDs are permanent.** Change one and Pendo starts a new record with no usage history and no memory of guides seen.[^3]
- **Logging in splits a person in two** unless you have the anonymous visitor tracking add-on, which includes identity mapping.[^8]
- **Going over the MAU limit samples your reports**, on paid plans too: figures then come from a random group of visitors the size of your limit, redrawn daily.[^11]
- **Free shows 12 months** although Pendo keeps raw data for [[fact:pendo#raw_retention]].[^9]
- **Novus is not free Pendo.** Pendo's free-plan page now steers newcomers to this separate product; existing Pendo Free accounts continue.[^10]

Start with [IDs](doc:pendo/setup/user-id), because they are the one choice you cannot undo, then [install](doc:pendo/setup/install).
