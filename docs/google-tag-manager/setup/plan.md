---
title: "Plan a setup"
summary: "Decide on accounts, containers, names, ownership and event design before adding the first tag."
status: proven
checked: 2026-12-23
sources:
  - url: https://support.google.com/tagmanager/answer/6107011
    quotes:
      - "make sure your account is managed by someone in your organization, not an external agency"
      - "Make sure that there are at least 2 active administrator accounts."
      - "you can't send a request to Google's support team to add users"
  - url: https://support.google.com/tagmanager/answer/6102821
    quotes:
      - "you'll typically only need one Tag Manager account per company or organization"
  - url: https://support.google.com/tagmanager/answer/6261285
    quotes:
      - "the most common practice is to use a unique container for each website or mobile app"
      - "Container 3: Android container for a mobile app that tracks bike workouts."
      - "Container 4: iOS container for a mobile app that tracks bike workouts."
      - "<item type> - <name of app> - <detail>"
      - "Folders can be used to organize your content in several ways"
      - "Organize by project"
      - "Organize tag by team"
      - "Create a folder for Google Analytics tags"
  - url: https://support.google.com/tagmanager/answer/14842164
    quotes:
      - "You don't need a container for each page of your website."
  - url: https://www.simoahava.com/analytics/100-google-tag-manager-learnings/
    quotes:
      - "they all need to use the same dataLayer name"
  - url: https://web.dev/articles/tag-best-practices
    quotes:
      - "it duplicates the core tag code itself"
  - url: https://support.google.com/tagmanager/answer/7059647
    quotes:
      - "The workspace name and description may later become the version name and version description"
  - url: https://support.google.com/tagmanager/answer/4620708
    quotes:
      - "Notes now available for tags, triggers, and variables. Click the more actions menu and select Show Notes to access."
  - url: https://support.google.com/tagmanager/answer/10718549
    quotes:
      - "Each tag can have customized consent settings."
      - "From the Consent Overview screen, you can edit consent settings for multiple tags at the same time"
order: 1
---

Decide these before you add a tag. Names are easy to change later. Ownership, the number of containers and the event list are not.

## Who owns the account

The business should own it, not an agency or a contractor. Use Google Accounts that the company manages, give at least two people the Administrator role, and invite agencies as users. If the only administrator leaves, Google's support will not add another for you.[^1] See [roles](doc:google-tag-manager/admin/roles).

## How many containers

Google's advice is one Tag Manager account per company[^2] and one container for each website or app.[^3] For the cases in between, we suggest:

| Situation | Use |
|---|---|
| One website, including its subdomains | One web container |
| Marketing site and shop that share visitors and reports | One web container, with hostname conditions in triggers |
| Unrelated sites, or sites with different owners | One container each |
| Native apps | One iOS and one Android container each[^3] |
| Processing data on your own server | A [server container](doc:google-tag-manager/setup/server-side) as well as the web container |

Do not create a container per page[^4] or per campaign. Several containers on one page work, but they must share one data layer,[^5] and each brings its own copy of GTM's code.[^6]

## What to send

1. List the questions the business wants answered.
2. Turn each into an event with parameters. For GA4, use [Google's event names](doc:google-analytics/reference/events) where one exists.
3. Write down, for every event, when it fires, which values it carries, and who supplies them.
4. Give the list to the developers as a [data layer](doc:google-tag-manager/setup/data-layer) specification.

The last step matters most. Reading values off the page with CSS selectors needs no developer and can break whenever someone changes the design.

### Give one team responsibility for each signal

Suppose a shop has a theme integration and a GTM container. Write down the handoff before adding a purchase tag. This example uses the shop as the source of the order and GTM as the sender.

| Responsibility | Owner | Acceptance check |
|---|---|---|
| Confirm the order | Checkout developer | Exactly one accepted order in the shop |
| Publish the order data | Checkout developer | One [purchase push](doc:google-tag-manager/setup/ecommerce#push-the-data) with the shop's order ID |
| Route the event | Analytics implementer | The intended tag runs once per order |
| Reconcile revenue | Reporting owner | Compare the order ID and merchandise subtotal in both systems |

If a platform integration already sends the order directly to GA4, record that route instead. Leave the equivalent GTM tag out unless it replaces the integration.

## Names

Pick one pattern and keep it. Google suggests item type, then website or app, then detail.[^3] In a container for a single site the middle part says nothing, so we use:

| Item | Pattern | Example |
|---|---|---|
| Tag | Tool - type - detail | `GA4 - Event - purchase` |
| Trigger | Type - detail | `CE - purchase`, `Click - header phone link` |
| Variable | Type - detail | `DLV - ecommerce.value`, `Const - GA4 ID` |
| Workspace, version | What and why | `Add LinkedIn conversion for Q1 campaign` |

Workspace names matter because they can become the version name when you publish.[^7]

Use folders to group by tool, team or project.[^3] A tag, trigger or variable can also carry a note (More actions → **Show Notes**),[^8] which is the right place for "requested by" and "safe to delete after".

## Consent

Find out which visitors must be asked before tags run, and which tool asks them, before you add marketing tags. Each tag has its own consent settings,[^9] so adding [consent](doc:google-tag-manager/setup/consent) to a finished container means reviewing every tag, even though the consent overview can edit several at once.[^9]
