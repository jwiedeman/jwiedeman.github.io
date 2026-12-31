---
title: Data retention and deletion
summary: Self-hosted Umami keeps data until you delete it; Cloud keeps it for 6 months, 2 years or 5 years by plan. You can reset a website, delete it, or on a self-hosted server delete one visitor's session.
status: proven
checked: 2026-12-22
sources:
  - url: https://umami.is/docs/faq
    quotes:
      - "For self-hosted installations, data is retained indefinitely unless you manually delete it."
  - url: https://umami.is/docs/cloud/faq
    quotes:
      - "Hobby 6 months Pro 2 years Business 5 years Enterprise Custom, as agreed for your account"
      - "These periods describe production analytics retention, not backup retention."
      - "Residual copies of deleted data may remain in backups under ordinary retention and backup cycles."
  - url: https://umami.is/docs/replays
    quotes:
      - "On Umami Cloud, session replays are stored for 30 days. Saved replays are kept."
      - "On self-hosted installs, session replays are not deleted automatically."
  - url: https://github.com/umami-software/umami/blob/v3.5.1/public/intl/messages/en-US.json
    quotes:
      - "All statistics for this website will be deleted, but your settings will remain intact."
      - "All website data will be deleted."
      - "Deleting a team will also delete all team websites."
  - url: https://github.com/umami-software/umami/blob/v3.5.1/src/app/(main)/websites/%5BwebsiteId%5D/settings/WebsiteResetForm.tsx
    quotes:
      - "const CONFIRM_VALUE = 'RESET';"
  - url: https://github.com/umami-software/umami/blob/v3.5.1/src/queries/prisma/session.ts
    quotes:
      - "await tx.sessionReplay.deleteMany({ where: { websiteId, sessionId, }, });"
      - "await tx.sessionData.deleteMany({ where: { websiteId, sessionId, }, });"
      - "await tx.websiteEvent.deleteMany({ where: { websiteId, sessionId, }, });"
  - url: https://github.com/umami-software/umami/blob/v3.5.1/src/app/api/websites/%5BwebsiteId%5D/sessions/%5BsessionId%5D/route.ts
    quotes:
      - "Session deletion is only available with relational storage."
      - "if (!(await canDeleteWebsite(auth, websiteId))) {"
  - url: https://umami.is/docs/distinct-ids
    quotes:
      - "Search for a specific Distinct ID to view all connected sessions for that time range."
      - "each device/browser still gets its own session"
  - url: https://umami.is/docs/cloud/export-data
    quotes:
      - "Navigate to Data and click on the Export button."
      - "Exports are processed one website at a time."
      - "When the export is complete, you will be emailed a link to download your data."
  - url: https://umami.is/docs/metric-definitions
    quotes:
      - "rotation does not delete them"
  - url: https://umami.is/docs/cloud
    quotes:
      - "Session replays Business and Enterprise Included (v3.1 or later)"
  - url: https://github.com/umami-software/umami/blob/v3.5.1/prisma/schema.prisma
    quotes:
      - "@@map(\"event_data\")"
      - "@@map(\"session_data\")"
      - "@@map(\"website_event\")"
      - "@@map(\"revenue\")"
      - "@@map(\"error_event\")"
      - "issueId String @map(\"issue_id\") @db.Uuid sessionId String @map(\"session_id\") @db.Uuid"
      - "@@map(\"session_replay\")"
      - "@@map(\"heatmap_event\")"
  - url: https://github.com/umami-software/umami/releases/tag/v3.3.0
    quotes:
      - "Session delete feature for relational databases"
order: 5
---

Self-hosted Umami keeps data indefinitely, until you delete it.[^1] Umami Cloud keeps it for 6 months on Hobby, 2 years on Pro and 5 years on Business.[^2]

| Where | Analytics data | Session replays |
|---|---|---|
| Self-hosted | Until you delete it[^1] | Until you delete them[^3] |
| Cloud Hobby | 6 months[^2] | Not in the plan[^11] |
| Cloud Pro | 2 years[^2] | Not in the plan[^11] |
| Cloud Business | 5 years[^2] | 30 days, unless saved[^3] |
| Cloud Enterprise | By agreement[^2] | 30 days, unless saved[^3] |

Rotating the salt changes the ID that new visits get. It does not delete anything already stored.[^10]

On Cloud, the periods cover live data. Copies can remain in backups for longer.[^2] Umami does not say when older data goes after a downgrade, so export first: **Settings → Data → Export** sends one website at a time as a download link by email.[^9]

## Set a limit on your own server

Umami's settings reference has nothing for this. If your policy says 14 months, you have to delete old rows from PostgreSQL yourself, on a schedule. Event data, session data, revenue, replays, heatmaps and errors each have their own table besides events and sessions,[^12] so test the script on a copy and check that reports still open. If you record replays, start with those.

## Reset or delete a website

Click **Edit** on the website. Its settings have two buttons:

| Action | Effect |
|---|---|
| **Reset website** | Deletes all statistics. The settings stay,[^4] so the installed tracking code keeps working. You type `RESET` to confirm.[^5] |
| **Delete website** | Deletes the website and all its data[^4] |

Deleting a team deletes its websites as well.[^4] So does [deleting the account](doc:umami/admin/remove-users) of the user who owns a website.

## Delete one person's data

You can only find a person if you gave Umami something to find them by. With a [Distinct ID](doc:umami/setup/consent#distinct-ids), open **Sessions** and search for it. Each device has its own session, so expect several.[^8]

Since v3.3, a self-hosted server can delete a single session from its profile.[^13] This removes the session with its events, properties and replays.[^6] You need permission to delete the website, and it works only with relational storage, which PostgreSQL is.[^7] Repeat it for every session with that ID, over the full date range. If you use error tracking, also clear that session's rows from `error_event`:[^12] the v3.5.1 delete code does not touch that table.

Umami's Cloud documentation describes no such option. Ask support. Without a Distinct ID or session data there is normally only a hash, and nothing to search for.
