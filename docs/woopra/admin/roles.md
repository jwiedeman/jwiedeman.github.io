---
title: Roles
summary: Each project has one owner, any number of admins, and regular users. Groups decide which reports, automations and sensitive fields people can reach.
status: proven
checked: 2026-12-22
sources:
  - url: https://docs.airis.appier.com/docs/users-and-group
    quotes:
      - "Each project can have multiple Admin, but only one Owner."
      - "An Owner is an Admin."
      - "The Owner will have a lock key next to their name in the user list."
      - "They can also update the global project settings like the timezone and schema."
      - "see the website’s settings view"
      - "Users can set up their own configuration but they cannot add or remove other users or change global website settings."
  - url: https://docs.woopra.com/docs/users-and-group
    quotes:
      - "you can select whether they are an Admin or Regular User"
      - "you can select what reports they have access to. You can also limit the group's access to Automations."
      - "you can navigate to 'Configure' tab and click on 'Groups' on the left"
  - url: https://docs.woopra.com/docs/configuring-your-schema
    quotes:
      - "To access the Schema editor, you must be an Administrator."
  - url: https://docs.woopra.com/docs/global-filters
    quotes:
      - "Global filters are only accessible by admins"
  - url: https://docs.woopra.com/docs/quota-history
    quotes:
      - "To see your quota history, you must be logged in as the owner of the account."
  - url: https://docs.woopra.com/docs/hide-sensitive-data
    quotes:
      - "toggle the 'Sensitive Information' switch"
      - "you can select to hide the 'sensitive information' as one of the permission options"
  - url: https://www.woopra.com/pricing
    quotes:
      - "Single Sign-On (SSO)"
order: 2
---

| Type | Can do |
|---|---|
| **Owner** | Everything an admin can. One per project, marked with a lock key in the user list.[^1] The only one who sees the [quota history](doc:woopra/reference/limits)[^5] |
| **Admin** | Add and remove people, edit groups, change project settings such as the time zone,[^1] and edit the schema[^3] and global filters[^4] |
| **Regular user** | Build their own reports and setup. Cannot add or remove people or change project settings[^1] |

The owner and admin details come from the help for AIRIS, Appier's name for the Enterprise version of Woopra. Woopra's own help names only Admin and Regular User and does not list their rights.[^2]

## Groups

A group sets which reports its members can open and whether they can use automations.[^2] Create groups under [[fact:woopra#groups_path]] and pick one when you [add a person](doc:woopra/admin/add-users).

A group can also hide personal data, which takes two steps. Turn on **Sensitive Information** for the property in the user schema, then tell the group to hide sensitive information.[^6] Marking the property alone changes nothing for anyone.

## Single sign-on

Single sign-on is listed under Enterprise, not Pro.[^7]
