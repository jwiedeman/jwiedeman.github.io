---
title: Roles
summary: Fullstory has five roles, Guest, Explorer, Standard, Architect and Admin; Explorer and Architect depend on the plan, and Guests do not take a seat.
status: proven
checked: 2026-12-22
sources:
  - url: https://help.fullstory.com/hc/en-us/articles/360020624774
    quotes:
      - "Your Fullstory plan determines which user roles are available for your teammates."
      - "without taking up a seat on the Fullstory account"
      - "They cannot access the main Fullstory UI"
      - "they cannot save their analyses or add them to the account's library"
      - "view all settings but cannot modify settings or use Data Export if enabled"
      - "standard users can create new events and modify events they've created"
      - "Architects have admin-like access to"
      - "Admins have full access to view and modify all settings in Fullstory"
      - "The Umbrella Manager role can't be assigned through SAML role mapping or SCIM."
      - "For Enterprise Plans, you can also add on an Umbrella Account"
  - url: https://help.fullstory.com/hc/en-us/articles/360052021773
    quotes:
      - "Administrators may delete keys for all users. Standard and Architect users may only delete their own keys."
      - "Architect — View, export, and delete user data."
      - "changing the permission level of a user does not affect any API keys"
      - "Architect role is only available on Enterprise plans."
order: 2
---

| Role | Can do | Plans |
|---|---|---|
| **Guest** | Watch sessions sent to them by share link, with user details and notes. No access to the main app. Takes no seat | Free, Business, Advanced, Enterprise |
| **Explorer** | Search, watch sessions and build analyses, but not save them | Enterprise |
| **Standard** | Also save segments, metrics and other analyses, and create events. Sees all settings but cannot change them. No Data Export | Free, Business, Advanced, Enterprise |
| **Architect** | Standard, plus Data Export, integrations, webhooks and data management (elements, pages, events, properties) | Enterprise, Anywhere |
| **Admin** | Everything, including inviting people and changing privacy and data capture settings | All |

The table follows Fullstory's own role comparison.[^1] On Free, Business and Advanced there is nothing between Standard and Admin, so anyone who manages integrations or data definitions there has to be an Admin.[^1]

Keep that group small. Admins control the [privacy rules](doc:fullstory/setup/masking), and a wrong one can expose data.

## API keys have their own levels

A key is Standard, Architect or Admin, and a person can create keys up to their own role.[^2] Three consequences are easy to miss:

- An Architect key can view, export **and delete** users' data.[^2] Give an integration that only sends events a Standard key.
- Changing a person's role does not change the keys they already made.[^2]
- Only Admins can see and delete other people's keys.[^2]

## Umbrella managers

Enterprise customers with several accounts can add an umbrella account. Its managers are Admins everywhere, and also create accounts and allocate sessions between them. The role cannot be assigned through SAML or SCIM.[^1]
