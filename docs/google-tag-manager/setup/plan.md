---
title: "Plan a setup"
summary: "Decide on accounts, containers, names, ownership and event design before adding the first tag."
status: reviewed
checked: 2026-12-16
sources:
  - https://support.google.com/tagmanager/answer/6102821
  - https://support.google.com/tagmanager/answer/6261285
  - https://support.google.com/tagmanager/answer/6107011
  - https://support.google.com/tagmanager/answer/2772488
  - https://support.google.com/tagmanager/answer/4620708
order: 1
---

Decide these before you add a tag. They are tedious to change afterwards.

## Who owns the account

The business should own it, not an agency or a contractor. Use company-managed Google Accounts, give at least two people the Administrator role, and invite agencies as users. Google will not hand over an account when its only administrator leaves; see [roles](doc:google-tag-manager/admin/roles).

## How many containers

| Situation | Use |
|---|---|
| One website, including its subdomains | One web container |
| Marketing site and shop that share visitors and reports | One web container, with hostname conditions in triggers |
| Unrelated sites, or sites with different owners | One container each |
| Native apps | One iOS and one Android container each |
| Processing data on your own server | A server container as well as the web container |

Do not create a container per page or per campaign. Several containers on one page work, but they share a data layer, do not know about each other's tags, and each adds its own download.

## What to send

1. List the questions the business wants answered.
2. Turn each into an event with parameters. For GA4, use [Google's event names](doc:google-analytics/reference/events) where one exists.
3. Write down, for every event, when it fires, which values it carries, and who supplies them.
4. Give the list to the developers as a [data layer](doc:google-tag-manager/setup/data-layer) specification.

The last step matters most. Reading values off the page with CSS selectors needs no developer and can break whenever someone changes the design.

## Names

Pick one pattern and keep it, because lists sort by name. For example:

| Item | Pattern | Example |
|---|---|---|
| Tag | Tool - type - detail | `GA4 - Event - purchase` |
| Trigger | Type - detail | `CE - purchase`, `Click - header phone link` |
| Variable | Type - detail | `DLV - ecommerce.value`, `Const - GA4 ID` |
| Workspace, version | What and why | `Add LinkedIn conversion for Q1 campaign` |

Use folders to group by tool, team or project. A tag, trigger or variable can also carry a note (More actions → Show Notes), which is the right place for "requested by" and "safe to delete after".

## Consent

Find out which visitors must be asked before tags run, and which tool asks them, before you add marketing tags. Adding [consent](doc:google-tag-manager/setup/consent) to a finished container means revisiting every tag.
