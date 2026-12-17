---
title: Pendo
summary: Product analytics and in-app guides for software teams; it records every page load and click from the moment it is installed, so Pages and Features can be tagged later, and shows guides to targeted visitors and accounts.
status: reviewed
checked: 2026-12-16
sources:
  - https://support.pendo.io/hc/en-us/articles/23335876011803-Events-overview
  - https://support.pendo.io/hc/en-us/articles/21326198721563-Choose-IDs-and-metadata
  - https://support.pendo.io/hc/en-us/articles/6069107464091-Pendo-Free
  - https://www.pendo.io/pricing/
  - https://www.pendo.io/pendo-free/
  - https://support.pendo.io/hc/en-us/articles/6837988357659-Monthly-active-users-MAU
  - https://support.pendo.io/hc/en-us/articles/22832528657179-Global-data-hosting
  - https://support.pendo.io/hc/en-us/articles/21202637874587-Identity-mapping-overview
---

Pendo is for teams that run a software product and want to know how it is used and to guide users inside it. It combines product analytics with in-app guides (tooltips, walkthroughs, announcements), NPS surveys, a resource center, session replay, feedback and roadmaps (Listen), email (Orchestrate), and AI agent analytics. It is also sold for internal employee software, where it measures adoption of tools such as Salesforce. Pendo.io, Inc. hosts it in the US, EU, Japan or Australia.

## How it works

1. Your **subscription** contains one or more **applications** (a web app, an iOS app). Each has an API key in its install script.
2. You add the install script to your app and call `pendo.initialize()` with a **visitor ID** and, ideally, an **account ID** and metadata.
3. From then on Pendo records every page load, click, focus and form event, plus frustration signals such as rage clicks.
4. You **tag** Pages (URL rules) and Features (CSS selector rules) in Pendo. Tags apply to all data since installation.
5. Your developers add **Track Events** for actions that are not clicks or page loads. These are not retroactive.
6. Guides target visitors by segment, using the same data.

Data usually appears within a minute; some processing takes up to two hours.

## Who it suits

- B2B software companies that want analytics and in-app guidance from one tool, reported by user and by customer account.
- Product teams without much engineering time; tagging is done in the browser by non-developers.
- IT teams measuring use of internal software (through the browser extension).

## When to use something else

- **A marketing website or shop.** Pendo is built around logged-in users and accounts; billing is by monthly active users.
- **You need cheap scale.** Paid plans are quoted per MAU; only Free (up to [[fact:pendo#free_mau]]) has a public price.
- **Event-level detail from servers.** Track Event properties are limited to [[fact:pendo#track_properties_limit]] per event.

## What surprises people

- Visitor and account IDs must never change. A new ID is a new person, with no history and no record of guides already seen.
- Anonymous visitors who later log in stay separate from their identified record unless you have the anonymous visitor tracking add-on with identity mapping.
- Free Pendo shows only the last 12 months in the interface, though data is stored for [[fact:pendo#raw_retention]].
- Pendo's free-plan page now promotes Novus, a separate AI-native product in free beta; Pendo says existing Pendo Free customers can keep using their accounts.

Start with [plans](doc:pendo/admin/plans), then [install](doc:pendo/setup/install).
