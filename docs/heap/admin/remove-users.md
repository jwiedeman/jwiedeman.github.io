---
title: Remove a user
summary: Deleting a Heap teammate removes personal charts and definitions. Request a transfer first, or remove only the team membership if the person still needs Heap.
status: proven
checked: 2026-12-30
sources:
  - url: https://help.heap.io/hc/en-us/articles/37271998011665-Teammates-Permissions
    quotes:
      - "delete teammates or change their role"
      - "Account > Manage > Teammates"
      - "If you have SSO with SCIM enabled"
      - "directly manage teammates in your account from your IDP/SSO provider"
  - url: https://help.heap.io/hc/en-us/articles/37271968881297-When-I-delete-a-team-member-in-Heap-what-happens-to-the-charts-and-definitions-they-created
    quotes:
      - "all charts, events, properties, and segments all created in the shared space will remain"
      - "personal charts, events, properties, and segments, will be deleted along with their account"
      - "transfer their personal data to you as an Admin"
      - "Visit our Get support page to request this transfer."
  - url: https://help.heap.io/hc/en-us/articles/37271982769425-Teams-Overview
    quotes:
      - "navigate to Account > Manage > Teams, click on the team you'd like to remove someone from, then click the X next to that person's name"
order: 5
---

If someone changes projects, remove their team membership first. If they are leaving the account entirely, check for personal work before deleting them.

## What happens to their work

Heap treats charts, events, properties and segments differently depending on where the teammate created them.[^2]

| Location | After account deletion |
|---|---|
| Shared space | The team keeps the work. |
| Personal space | Heap deletes the work with the account. |

An Admin can ask Heap support to transfer personal data as a courtesy.[^2] Wait for confirmation and check that the recipient can open the items before proceeding.

## Remove from one team only

Open **Account → Manage → Teams**, select the team and click the **X** beside the person's name.[^3] Check other memberships separately.

## Remove from the account

An Admin can delete teammates. Start in [[fact:heap#teammates_path]] and select the person. Heap names the permission but does not describe the delete button. For accounts managed through SSO with SCIM, make the change in the identity provider.[^1]
