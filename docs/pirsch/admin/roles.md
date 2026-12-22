---
title: Roles
summary: "A dashboard has viewers and admins. A Plus team adds the roles Owner, Administrator and Viewer across many dashboards. Public access and access links let people read without a login."
status: proven
checked: 2026-12-22
sources:
  - url: https://docs.pirsch.io/advanced/access
    quotes:
      - "They always refer to the currently active domain."
      - "they will be able to view all statistics without modifing settings"
      - "Making a member admin privileged will give them access to all features."
      - "Public Access makes your dashboard available to anyone on the subdomain you chose when creating the website."
      - "you can delete links to deny access without disrupting anyone who has another link"
  - url: https://docs.pirsch.io/api-sdks/api-v1
    quotes:
      - "New members have the Viewer role."
      - "Valid roles are Viewer and Admin (the Owner role requires a domain transfer)."
  - url: https://docs.pirsch.io/advanced/teams
    quotes:
      - "Teams (previously called Organizations) are a Pirsch Plus feature."
      - "The Owner requires an active subscription."
      - "Administrators can add sites and manage settings on your behalf."
      - "Viewers have read access to all sites belonging to the team"
      - "members must have an account on Pirsch"
      - "the dashboard permissions will override the team settings"
      - "your team members don't need individual subscriptions"
  - url: https://docs.pirsch.io/changelog
    quotes:
      - "added expiration time to access links"
      - "Release: 2025-04-12 renamed organizations to teams"
order: 2
---

## One dashboard

Access always applies to a single dashboard.[^1]

| Role | Can |
|---|---|
| **Viewer** (new members) | See all statistics, change nothing[^1] |
| **Admin** | Use every feature, including destructive ones[^1] |
| **Owner** | Owns the dashboard. Ownership changes only by transferring the dashboard[^2] |

There is no role in between. Someone who only needs to edit goals gets the same rights as someone who may delete data.

## Teams

Teams, called Organizations until April 2025,[^4] need the Plus plan. Everyone in a team must have a Pirsch account, but only the Owner needs a subscription.[^3]

| Role | Can |
|---|---|
| **Owner** | Runs the team; must have an active subscription |
| **Administrator** | Add sites and manage settings for the Owner |
| **Viewer** | Read all of the team's sites |

If someone is in the team and also a direct member of one of its dashboards, the dashboard role wins.[^3] That works in both directions, so an old direct invitation as admin survives a change to Viewer in the team.

## Without a login

| Option | Effect |
|---|---|
| **Public Access** | Anyone can open the dashboard at its Pirsch subdomain[^1] |
| **Access Links** | Anyone with the link can read the dashboard. Each link can be deleted without affecting the others,[^1] and can be given an expiry date[^4] |

For clients, make one access link each. You can then withdraw one without breaking the rest.
