---
title: Add and remove users
summary: Open Configure, then Users, click New User, choose a user type and a group. Only admins can add or remove people. Before you remove someone, check their public report links and API keys.
status: proven
checked: 2026-12-22
sources:
  - url: https://docs.woopra.com/docs/users-and-group
    quotes:
      - "you can navigate to the 'Configure' tab and click on 'Users' on the left. Then you can click on the 'New User' button on the top right"
      - "you can select whether they are an Admin or Regular User. You can also select which group they belong to"
      - "You can also edit an existing member by clicking on their name when viewing the Users list"
      - "After creating a Group, you can select what reports they have access to"
  - url: https://docs.airis.appier.com/docs/users-and-group
    quotes:
      - "Under Email address, enter the user's email address. The project invitation will be sent to this email address."
      - "If the user already has an AIRIS account, the project will be automatically shared with their account."
      - "Multiple groups can be selected"
      - "Admins can add, remove, or update other users"
      - "they cannot add or remove other users or change global website settings"
  - url: https://www.woopra.com/pricing
    quotes:
      - "We currently offer 50 seats by default, but we can provide additional seats upon request."
  - url: https://docs.woopra.com/docs/trends
    quotes:
      - "This is a public link, so anyone with the link will have access to that snapshot."
      - "reports are not shared with your team by default"
  - url: https://docs.woopra.com/reference/intro-http-apis
    quotes:
      - "Generate API keys on a per-user basis"
  - url: https://docs.woopra.com/docs/hide-sensitive-data
    quotes:
      - "Now, all reports, exports, and API calls will hide sensitive data for that user."
order: 3
---

You must be an admin; regular users cannot add or remove people.[^2]

1. Open [[fact:woopra#users_path]]. The button is at the top right.[^1]
2. Enter the person's email address. Woopra sends the invitation there. Someone who already has an account gets the project added to it.[^2]
3. Choose **Admin** or **Regular User**.[^1] See [Roles](doc:woopra/admin/roles).
4. Choose a group, which decides the reports they can open.[^1] More than one can be selected.[^2]

Some of these details come from Appier's AIRIS help. AIRIS is Appier's name for the Enterprise version of Woopra, and its screens may differ slightly from yours.

Pro includes [[fact:woopra#pro_seats]] seats, and Woopra adds more on request.[^3]

## Change access

Click the person's name in the Users list.[^1] To change what a whole team sees, edit the group under [[fact:woopra#groups_path]].

A new person may find an empty report list even with the right group: reports are not shared with the team until their owner shares them.[^4]

## Remove someone

An admin removes people from the same list.[^2] Neither Woopra's nor Appier's help shows the removal screen or says what happens to the person's reports, so have them share or copy anything you need first. Then check what removal may not cover, since the help does not say:

- **Snapshots.** A snapshot of a report is a public link that anyone holding it can open, with or without a Woopra account.[^4]
- **API keys.** Keys belong to individual users.[^5] If a script uses the leaver's key, give it a new one before you remove them.
- **Triggers and webhooks** that notify them or their systems.

## Agencies

Give each agency person a login as a regular user in a group limited to the reports they need. If that group also hides sensitive information, the fields you marked disappear from their reports, exports and API calls.[^6]
