---
title: Remove a user
summary: An Owner or Admin can remove a member. If they belong to no other team their account is deleted too, and their API keys stop working for your websites.
status: proven
checked: 2026-12-22
sources:
  - url: https://docs.simpleanalytics.com/explained/team-roles
    quotes:
      - "Admins can manage team members"
      - "When you remove a member who isn’t part of any other team, their Simple Analytics account is deleted as well."
      - "Members of more than one team can leave a team in their account settings. An owner needs to make another member the owner first. You also can’t leave a team when no other owner or admin would remain."
  - url: https://docs.simpleanalytics.com/api/authenticate
    quotes:
      - "API keys belong to your user, not to a team. If you are removed from a team, your keys stop working for the websites of that team."
  - url: https://docs.simpleanalytics.com/delete-account
    quotes:
      - "Go to your account settings and click “Delete account” at the bottom of the page."
      - "Teams are kept by default."
      - "We pick an owner first, then an admin, then any other active member, and you can choose a different active member on the deletion page."
      - "Members who haven’t accepted their invitation don’t count."
      - "A team must be deleted when you are its only member or when you are the departing owner and no other active member remains."
order: 4
---

Only an Owner or Admin can manage members.[^1] The docs describe the team page for adding people and give no steps for removing them. What happens next depends on the person:

| Situation | Result |
|---|---|
| They belong to no other team | Their Simple Analytics account is deleted too[^1] |
| They created API keys | The keys stop working for your team's websites[^2] |
| They are the Owner | Another member has to be made Owner before they can leave[^1] |

## Move integrations first

API keys belong to the person who made them, not to the team.[^2] A report or dashboard that runs on a former colleague's key stops the moment you remove them. Before you do, have someone who is staying create a key and put it in every script and connector that reads your data.

## Leave a team yourself

If you belong to more than one team, you can leave one in your account settings, provided another Owner or Admin remains.[^1]

## Delete your own account

Go to your account settings and click **Delete account** at the bottom. Your teams are kept by default. If you own one, ownership moves to another Owner or Admin, then to any other active member, and you can choose who. People who have not accepted their invitation do not count. If you are the only active member, the team is deleted with you,[^3] and [its websites and data go too](doc:simple-analytics/admin/data-retention#delete-data).
