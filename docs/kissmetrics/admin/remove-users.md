---
title: Remove a user
summary: An owner removes the person from the team sharing page; because every member can read the API key, consider what they could still send afterwards.
status: reviewed
checked: 2026-12-16
sources:
  - https://support.kissmetrics.io/docs/team-permissions
  - https://support.kissmetrics.io/docs/removing-a-site-or-product-from-your-account
order: 4
---

Only an **Owner** can remove people, from the team sharing page at [[fact:kissmetrics#sharing_path]]. Kissmetrics' help center does not describe the removal screen, so check there for the person's entry and its remove or permissions control.

Before or after removing someone:

- **Make sure another owner exists.** Owners receive the billing email and are the only ones who can manage the team.
- **Remember the API key.** Every level, View Only included, can read it. Kissmetrics documents no way to change a site's key. If a departing person might misuse it, the only documented route is a new site with a new key, which starts with no history.
- **Check integrations** they connected with their own logins, such as Salesforce or HubSpot, and reconnect them under an account you control.

Removing a person does not remove anything they built: reports, metrics and Event Manager rules stay.
