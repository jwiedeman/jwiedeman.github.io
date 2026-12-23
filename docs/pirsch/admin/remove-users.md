---
title: Remove a user
summary: "Click the trash icon next to the member in the dashboard's access settings. Then check teams, auto-join domains, access links and API clients, which can each keep a way in."
status: proven
checked: 2026-12-22
sources:
  - url: https://docs.pirsch.io/advanced/access
    quotes:
      - "To remove a member, just click on the trash icon."
      - "They always refer to the currently active domain."
      - "allows anyone who has it to read your dashboard"
      - "you can delete links to deny access without disrupting anyone who has another link"
  - url: https://docs.pirsch.io/advanced/embedding
    quotes:
      - "create an access link on the Access settings page"
  - url: https://docs.pirsch.io/advanced/teams
    quotes:
      - "Viewers have read access to all sites belonging to the team"
      - "are automatically added to your team when they sign up"
      - "Only sites that belong to an account with an active subscription will be tracked"
  - url: https://docs.pirsch.io/api-sdks/api-guide-v1
    quotes:
      - "A client created on the Account Settings page can access everything and has essentially the same permissions as your account."
      - "navigate to the Integration Settings or Account Settings page and click Add Client"
  - url: https://docs.pirsch.io/api-sdks/api-v1
    quotes:
      - "the Owner role requires a domain transfer"
      - "This endpoint removes a member from a domain or an organization."
      - "This endpoint will remove a hostname from the auto-join list."
      - "This endpoint deletes the entire user account after a one week grace time, including all dashboards belonging to it."
order: 4
---

1. Open the dashboard's **Access** settings page.[^2]
2. Click the trash icon next to the member.[^1]

That removes the person from one dashboard.[^1] Check the other ways in:

| Where | What to do |
|---|---|
| Other dashboards | Remove the member on each one |
| Teams | Remove the member from the team too: it gives access to all its dashboards at once[^3] |
| Auto-join domain | New accounts with a matching email address join the team.[^3] Close the person's mailbox first, or take the domain off the list[^5] |
| Access links | A link works for anyone who has it. Delete the ones the person knew; other links keep working[^1] |
| API clients | Replace any client whose secret the person knew. Clients are listed on the **Integration** settings page and, for the whole account, under **Account Settings**. One made in Account Settings can do nearly everything the account can[^4] |

## If the person owns the dashboard

You cannot hand over ownership by changing a role; the dashboard has to be transferred.[^5] Do it before the owner leaves. Sites are tracked only while they belong to an account with an active subscription,[^3] and deleting an account also deletes its dashboards after one week.[^5]
