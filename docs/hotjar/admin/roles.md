---
title: Roles and account structure
summary: Access is granted per organization with three levels, Read Only, Read & Write and Admin, plus one Account Owner who alone handles billing and organizations.
status: reviewed
checked: 2026-12-16
sources:
  - https://help.hotjar.com/hc/en-us/articles/36820004959889
  - https://help.hotjar.com/hc/en-us/articles/36820034051601
  - https://help.hotjar.com/hc/en-us/articles/36819972987153
order: 1
---

An **account** has one Account Owner and one or more **organizations**. An organization stands for a legal entity and holds **sites**, each with its own tracking code. People are added to an organization and see every site in it; you cannot give someone just one site. To keep a client's sites apart, put them in their own organization.

| Level | Can do | Give it to |
|---|---|---|
| **Read Only** | View all data, filter, create highlights, share and export, invite team members | Most people |
| **Read & Write** | Also create, edit and delete surveys, remove saved heatmaps, edit dashboards, delete user attributes | People who run surveys |
| **Admin** | Also change site settings (session capture, masking, IP blocking, user attributes, integrations), add and delete sites, change permissions, remove people | One or two who own the setup |
| **Account Owner** | Everything, plus plans, billing, invoices, organizations, SSO requests, transfers and deleting the account. One per account | The business owner |

Read Only can invite new team members, and Read Only can export and share recordings, including by public link. Factor that in before granting access to a site that records sensitive pages.

Adding people and changing levels costs nothing. The Account Owner can hand billing to others without making them owner. To change the owner, Hotjar has a separate procedure; the old owner can only be removed after it.

How to [add someone](doc:hotjar/admin/add-users) and [remove someone](doc:hotjar/admin/remove-users).
