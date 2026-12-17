---
title: Roles
summary: Kissmetrics has three levels per site, View Only, View and Edit, and Owner, plus a Campaign Delivery flag; even View Only can see the API key.
status: reviewed
checked: 2026-12-16
sources:
  - https://support.kissmetrics.io/docs/team-permissions
  - https://support.kissmetrics.io/docs/how-we-secure-your-data
order: 2
---

Access is given per site (product). A person can have different levels on different sites.

| Level | Can do | Give it to |
|---|---|---|
| **View Only** | See metrics, reports, People search and Live; change a report without saving; export reports to CSV; see the API key and snippet | Most people |
| **View and Edit** | Also create and save metrics and reports, create events in the Event Library, rename the site, events and properties, and **delete the site** | Whoever implements tracking |
| **Owner** | Also add sites, add people and change their access, change account details and billing; receives all account and billing email | Two trusted people |

**Campaign Delivery** is a separate flag that lets someone send emails from Kissmetrics Campaigns. It works only together with View and Edit.

## Things to know

- **View and Edit can delete the site**, and with it all its data. Give it sparingly.
- **Everyone can read the API key.** The key lets anyone send data into the site, so a departing viewer could still pollute it.
- A site can have several owners. Keep at least two so access can be managed if one leaves.
- New people get the most restricted access by default, according to Kissmetrics' security page.

Kissmetrics' help center does not describe single sign-on or groups.

To add people, see [Add and change users](doc:kissmetrics/admin/add-users).
