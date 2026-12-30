---
title: Data retention and deletion
summary: "History is 30 days on the free plan and three years on Simple. Deleting a team deletes its websites and data, backups keep it for 90 days, and unused teams without a running subscription are removed."
status: proven
checked: 2026-12-30
sources:
  - url: https://www.simpleanalytics.com/pricing.md
    quotes:
      - "Data kept: the last 30 days"
      - "Data retention: 3 years (1,096 days)"
  - url: https://www.simpleanalytics.com/pricing
    quotes:
      - "Any traffic data older than 30 days will be automatically deleted from our servers."
  - url: https://docs.simpleanalytics.com/delete-account
    quotes:
      - "If you can delete a team (you are its owner or its only member), you can check that team to delete it together with your account."
      - "Deleting a team also deletes its websites and analytics data."
      - "We keep database backups for 90 days in case something went wrong"
      - "If your data is part of our log files (in case of an error) it will be kept for 90 days"
      - "we keep a hash of their domain names"
      - "Your payment history in Stripe (this is needed for taxes)"
      - "This applies to free teams and to teams whose paid subscription has ended."
      - "A team becomes a candidate when it is at least 7 days old and none of its websites has received a single visitor."
      - "If nobody uses that link, we delete the team 3 days later, including its websites. Members who have no other team lose their accounts as well."
      - "keeps the team for at least another 90 days"
  - url: https://docs.simpleanalytics.com/data-security-and-ownership
    quotes:
      - "Simple Analytics will retain your data in line with your subscription plan and only when your account is active"
      - "are deleted immediately (but will only be permanently deleted after 90 days)"
  - url: https://docs.simpleanalytics.com/export-data
    quotes:
      - "You can export pageviews, events, or both, and pick the fields you need."
      - "Excel CSV TSV JSON NDJSON Avro Parquet"
      - "You need a plan that includes the export API."
  - url: https://docs.simpleanalytics.com/explained/team-roles
    quotes:
      - "developers have the authority to reset website data"
      - "They have comprehensive access to all features and functionalities"
      - "export raw data if it is included in the plan"
  - url: https://docs.simpleanalytics.com/install.md
    quotes:
      - "never put email addresses, names, user IDs or other personal data in paths, query parameters"
      - "It's not allowed, and the account might be suspended."
order: 5
---

| Plan | History[^1] |
|---|---|
| Free | The last 30 days. Older data is deleted from the servers[^2] |
| Simple | 3 years (1,096 days) |

Both windows roll, so year-over-year reports further back than your plan allows need an export you made in time. Simple Analytics keeps data in line with your plan and only while the account is active.[^4]

## Export first

The export page in the dashboard downloads raw page views, events or both, as CSV, Excel CSV, TSV, JSON, NDJSON, Avro or Parquet. Repeating the same export through the API needs a plan that includes the Export API.[^5] The roles page says that raw export as such depends on the plan too,[^6] so try it before you rely on it. Export before you move to the free plan or delete a team.

## Delete data

- **One website's data.** A Developer or Admin can reset it.[^6]
- **A team.** Its Owner, or its only member, can tick it while deleting their account. The websites and data go with it.[^3]

The data of a deleted team disappears from the product at once and is permanently gone after 90 days.[^4] The docs do not say whether that also holds for a reset. Backups and error logs are kept for 90 days. The payment history stays in Stripe for tax reasons, and a hash of each deleted domain is kept so that nobody else can claim it.[^3]

## Unused teams are removed

A free team, or one whose subscription has ended, is at risk if it is at least 7 days old and no website in it has ever had a visitor. All active members get an email with a link to keep it. If nobody clicks, the team is deleted 3 days later, along with the account of any member who has no other team; a click keeps it for at least 90 more days.[^3] This matters if you create the account weeks before launch.

## Requests from visitors

Nothing stored identifies a visitor, so an access or erasure request normally has nothing to match. The exception is personal data your own site put into a path, a URL parameter, an event or metadata. That is against the rules and can get the account suspended.[^7]
