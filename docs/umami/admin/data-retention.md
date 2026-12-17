---
title: Data retention and deletion
summary: Self-hosted Umami keeps data until you delete it; Cloud keeps it for 6 months, 2 years or 5 years by plan; Reset website clears a site's statistics and Delete website removes the site and its data.
status: reviewed
checked: 2026-12-16
sources:
  - https://umami.is/docs/faq
  - https://umami.is/pricing
  - https://umami.is/docs/distinct-ids
  - https://github.com/umami-software/umami/blob/master/public/intl/messages/en-US.json
order: 5
---

| Where | How long |
|---|---|
| Self-hosted | Indefinitely, until you delete it |
| Cloud Hobby | 6 months |
| Cloud Pro | 2 years |
| Cloud Business | 5 years |
| Cloud Enterprise | By agreement |

Self-hosted Umami has no built-in expiry setting in its documented environment variables. If your policy sets a period, you have to delete old rows from PostgreSQL yourself, on a schedule, and test that reports still work afterwards.

## Reset or delete a website

In the website's settings, the **Data** section has two actions:

| Action | Effect |
|---|---|
| **Reset website** | Deletes all statistics; the website, its ID and settings stay, so the tracking code keeps working |
| **Delete website** | Deletes the website and all its data |

Both ask you to type a confirmation and cannot be undone. Deleting a team deletes all of the team's websites too.

## One person's data

Without Distinct IDs, Umami stores a hashed session ID per month (or per your rotation period), not a name or account, so there is usually nothing to look up for one visitor. If you send [Distinct IDs](doc:umami/setup/consent#distinct-ids) or session data, those records are tied to your users, and requests to access or erase them have to be answered from the database, by your own queries. We found no per-person deletion tool in Umami's documentation.
