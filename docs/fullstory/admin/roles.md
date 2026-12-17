---
title: Roles
summary: Fullstory has five roles, Guest, Explorer, Standard, Architect and Admin; which you can use depends on the plan, and only Guests do not take a paid seat.
status: reviewed
checked: 2026-12-16
sources:
  - https://help.fullstory.com/hc/en-us/articles/360020624774
  - https://help.fullstory.com/hc/en-us/articles/4420350193687
  - https://help.fullstory.com/hc/en-us/articles/360044349073
order: 2
---

| Role | Can do | Plans |
|---|---|---|
| **Guest** | Watch sessions sent to them by share link, with user details and notes. No access to the main app. No seat used | Advanced, Business, Free, Enterprise |
| **Explorer** | Search, watch sessions, view and build analyses, but not save them | Enterprise |
| **Standard** | Also save segments, metrics and other analyses, and create events; view but not change settings; no Data Export | Advanced, Business, Free, Enterprise |
| **Architect** | Standard, plus Data Export, data management (elements, pages, events, properties), integrations, webhooks and API keys | Enterprise, Anywhere |
| **Admin** | Everything, including users, privacy rules, data capture settings and deleting users' data | All |

Give most people Standard, or Explorer on Enterprise if they only watch. Keep Admin small, because Admins control [privacy rules](doc:fullstory/setup/masking) and can delete data.

## Things to know

- **API keys follow roles.** Architects can create Architect and Standard keys and see only their own. Deleting a user's data through the API needs an Admin key.
- **Objects outlive people.** Dashboards, segments and metrics made by someone who leaves stay in the account. Only Admins, Architects and umbrella managers can change or delete them.
- **Single sign-on** with just-in-time or SCIM provisioning is available on Enterprise and Anywhere plans. With SCIM, your identity provider can set roles.

How to [add someone](doc:fullstory/admin/add-users) and [remove someone](doc:fullstory/admin/remove-users).
