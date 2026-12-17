---
title: Remove a user
summary: In the dashboard's access settings click the trash icon next to the member; remove them from any team too, and delete access links they might hold, because links work without a login.
status: reviewed
checked: 2026-12-16
sources:
  - https://docs.pirsch.io/advanced/access
  - https://docs.pirsch.io/advanced/teams
  - https://docs.pirsch.io/get-started/backend-integration
order: 4
---

1. Open the dashboard's settings and go to the access section.
2. Click the trash icon next to the member.

Access is per dashboard and team, so check each place the person could reach your data:

| Where | What to do |
|---|---|
| Every dashboard they were invited to | Remove them in each one's access settings |
| A team (Plus) | Remove them from the team's members. If the team uses an auto-join domain, a departing colleague with a company address could rejoin until their email account is closed |
| Access links | Delete any link they were given; a link works for anyone who has it |
| API clients | If they created an access key or client for your server integration, create a new one and delete the old one in **Settings → Integration → Clients** |

Removing a member does not delete their Pirsch account, and dashboards they own stay theirs. Only the team Owner's subscription pays for team dashboards, so if an Owner leaves, move the dashboards to a team or account that will keep paying, or they stop being tracked.
