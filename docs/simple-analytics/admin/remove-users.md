---
title: Remove a user
summary: Remove the member on the team page; if they belong to no other team their Simple Analytics account is deleted too, and their API keys stop working.
status: reviewed
checked: 2026-12-16
sources:
  - https://docs.simpleanalytics.com/explained/team-roles
  - https://docs.simpleanalytics.com/api/authenticate
  - https://docs.simpleanalytics.com/delete-account
order: 4
---

Owners and Admins remove members on the team page.

What happens next depends on the person:

| Situation | Result |
|---|---|
| They belong to no other team | Their Simple Analytics account is deleted |
| They belong to another team | They keep their account and lose access to yours |
| They created API keys | The keys stop working, because keys belong to the user |
| They were the Owner | Make someone else Owner first; an Owner cannot leave until then |

Before removing someone who set up integrations, create new API keys under a person who is staying and switch the integrations over.

## Leaving yourself

Members of more than one team can leave a team in their account settings. You cannot leave if no other Owner or Admin would remain.

## Deleting your own account

**Account settings → Delete account.** The deletion page lists your teams. Teams are kept by default and ownership passes to another active member; you can choose to delete a team you own or are the only member of, which deletes its websites and data. Payment history stays with Stripe for tax reasons.
