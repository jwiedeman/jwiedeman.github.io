---
title: Data retention and deletion
summary: Plausible Cloud keeps stats for as long as you subscribe and deletes them some time after you stop; you can reset or delete a whole site, but not one page, goal or property value.
status: proven
checked: 2026-12-22
sources:
  - url: https://plausible.io/data-policy
    quotes:
      - "There’s no retention limit on your site stats. They’re kept for as long as your subscription is active."
      - "We store individual event and session records to calculate your website statistics."
      - "We do not store raw User-Agent strings or IP addresses."
      - "It does not let us recognize the same visitor across days"
  - url: https://plausible.io/terms
    quotes:
      - "eventually permanently delete the affected team’s dashboards and all their stats unless you subscribe or resubscribe"
      - "We will notify you before deletion"
      - "copies in our encrypted backups are removed automatically within 30 days"
  - url: https://plausible.io/docs/delete-site-data
    quotes:
      - "Within the Danger zone section of your website settings you can delete your site"
      - "Deleting a site is permanent and its stats can't be recovered."
      - "it's created as a new site without the old stats"
  - url: https://plausible.io/docs/reset-site-data
    quotes:
      - "find Reset stats and click Reset [your domain] stats"
      - "Resetting isn't a permanent deletion of your site's data."
      - "Stats for a single page, a single goal or specific custom property values can't be deleted on their own"
  - url: https://plausible.io/docs/custom-props/introduction
    quotes:
      - "To permanently delete them, you can delete the site, which deletes all its stats, and then add it again."
  - url: https://plausible.io/docs/export-stats
    quotes:
      - "Dashboard exports and the Stats API are unavailable without an active trial or subscription."
      - "you can still export your stats from Site Settings → Imports & exports before your dashboards and stats are deleted"
      - "each of these files has the top 300 entries, and the pages and exit pages files have the top 100"
      - "It also doesn't include any data that you imported from external sources."
      - "find the Export data panel and click Prepare download"
      - "Visitors are counted per day, so adding them up across days gives a higher number than your dashboard shows"
      - "The files use the same format as our CSV import, so you can import them into another Plausible site."
      - "Plausible offers scheduled raw event data exports as part of our Enterprise plans"
  - url: https://plausible.io/docs/delete-account
    quotes:
      - "Deleting your account removes all the sites and stats you've collected."
      - "If you have an active subscription, you'll need to cancel it first."
      - "either add another owner to your team or delete the team altogether"
order: 5
---

## How long stats are kept

On Cloud there is no retention limit while the subscription is active.[^1] When a trial ends unpaid or a [subscription is cancelled](doc:plausible/admin/billing#cancel) or lapses, the team's stats are "eventually" deleted. The terms give no number of days, only a promise of notice first. Backup copies go within 30 days of a deletion.[^2]

What is kept is a record of each event and visit, without the raw IP address or user agent.[^1]

## Reset or delete a site

Both are in the site's settings under **Danger zone**.

| Action | What happens |
|---|---|
| **Reset stats** | Clears the dashboard and keeps the site and its settings. Plausible notes this is not a permanent deletion[^4] |
| **Delete site** | Removes the site and all its stats permanently. Adding the domain again creates a new, empty site[^3] |

Deleting your account removes all its sites and stats. You have to cancel the subscription first, and if you are a team's only Owner, add another or delete the team.[^7]

## What you cannot delete

Stats for a single page, goal or property value cannot be removed once recorded.[^4] If personal data reached Plausible in a property, the only fix it documents is deleting the site and adding it again,[^5] which loses the history. Prevent it instead: see [keeping personal data out](doc:plausible/setup/consent#keep-personal-data-out).

This also decides what you can do with an access or erasure request. The stored records have no IP address and no identifier that lasts past a day,[^1] so there is normally nothing to look a person up by. If you put an email address or customer ID in a URL or property, there is, and you cannot erase it selectively.

## Export before you leave

Do it before the subscription ends if you can. Afterwards only one route still works, and only until the deletion.[^6]

| Export[^6] | Contains | After the subscription ends |
|---|---|---|
| Dashboard → options menu → **Export stats** | The date range and filters on screen, with imported data if you include it. Top 300 rows per report, top 100 for pages | Not available |
| **Site settings → Imports & exports → Prepare download** | Everything Plausible collected, one row per item per day. No imported data | Available |
| Stats API | Aggregates you query for | Not available |
| Scheduled raw exports (Enterprise) | Individual events, daily | An Enterprise feature |

In the full export, visitors are counted per day, so adding the days together gives more than the dashboard shows. The files can be imported into another Plausible site.[^6]
