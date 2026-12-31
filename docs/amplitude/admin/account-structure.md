---
title: "Organizations and projects"
summary: "An organization holds people, billing and the data region; each project has its own keys and data. Use one project where people cross platforms, with a test project beside it."
status: proven
checked: 2026-12-22
sources:
  - url: https://amplitude.com/docs/get-started/create-a-new-account
    quotes:
      - "This setting affects how your organization sends data to Amplitude, and where Amplitude stores that data. You can't change this setting after you create your org."
  - url: https://amplitude.com/docs/get-started/create-project
    quotes:
      - "Each project in Amplitude has its own separate API key for sending data."
      - "Always create a test project or a dev environment for each production project to test your instrumentation."
      - "you can't modify or delete it"
      - "Click Create Project."
  - url: https://amplitude.com/docs/admin/account-management/about-data-views
    quotes:
      - "Data views are available on Growth and Enterprise plans."
      - "A portfolio combines several projects into one view. A data view divides one project into several views."
      - "Filters apply at query time."
      - "View access doesn't give access to the source project."
      - "A data view can't be added to a portfolio"
  - url: https://amplitude.com/docs/admin/account-management/portfolio
    quotes:
      - "Portfolio (cross-project views) is available on the Growth and Enterprise plans."
      - "Amplitude assumes that the same user ID or device ID in different projects belongs to the same user."
      - "Amplitude stores user properties on a per-project basis"
  - url: https://amplitude.com/docs/data/cross-project-analysis
    quotes:
      - "On the Growth plan, each portfolio can include up to two projects. On the Enterprise plan, portfolios support up to five projects."
  - url: https://amplitude.com/docs/get-started/cross-platform-vs-separate-platform
    quotes:
      - "You expect frequent user crossover between platforms."
      - "This requires you to collect user IDs."
      - "Your app acts as a standalone on each platform, and user crossover analysis isn't important."
  - url: https://amplitude.com/docs/data/sources/instrument-track-unique-users
    quotes:
      - "Amplitude assumes the device ID is tied to that user ID in all projects, even if you don't have the Portfolio add-on"
      - "all projects must use the same variable as the user ID"
  - url: https://amplitude.com/docs/admin/account-management/manage-orgs-projects
    quotes:
      - "The default time zone is UTC. This setting affects all Amplitude users and queries, including the Dashboard Rest API."
      - "It doesn't affect the HTTP API or your raw data, because event ingestion continues in UTC."
      - "The default setting is Session ID, but you can group sessions by an event or user property instead."
      - "restricting analyses to a 10% sample of your users. Amplitude disables query time sampling by default."
      - "Only admins and managers can edit project settings."
      - "The Amplitude Support team responds to these requests the first Monday of each month"
      - "If you're a Growth or Enterprise customer, contact your CSM to change your organization's name or URL, or to delete your organization."
      - "From the list, select the project you want to delete."
      - "Shows your project's current distinct count of event types sent to Amplitude."
  - url: https://amplitude.com/docs/admin/account-management/manage-your-api-keys-and-secret-keys
    quotes:
      - "Select API Keys in the side navigation."
      - "View (read-only)"
      - "Amplitude doesn't store secret keys, and there's no way to retrieve a secret key."
      - "a revoked key can take up to 6 hours to stop working in rare cases"
  - url: https://amplitude.com/docs/admin/account-management/user-roles-permissions
    quotes:
      - "Create new projects"
  - url: https://amplitude.com/docs/admin/billing-use/plans-and-billing
    quotes:
      - "Portfolio cross-project analysis, with up to two projects per portfolio."
      - "Enterprise adds unlimited Portfolio projects"
  - url: https://amplitude.com/docs/data/data-mutability
    quotes:
      - "Data mutability applies INSERT, UPDATE, and DELETE operations from your warehouse to event data already in Amplitude"
      - "Event mutability is available on the Growth and Enterprise plans."
order: 2
---

In Amplitude, an organization holds your people, billing and data region, and each project inside it holds one set of data with its own API key.[^1][^2]

| Level | What it is |
|---|---|
| **Organization** | People, billing and the data region. The region (US or EU) is fixed when you create it[^1] |
| **Project** | One set of data with its own API key[^2] |
| **Data view** (Growth, Enterprise) | A filtered slice of one project, for people who should not see all of it[^3] |
| **Portfolio** (Growth, Enterprise) | Several projects read as one[^4] |

A data view cannot go into a portfolio.[^3] On Growth a portfolio holds two projects.[^11] For Enterprise, Amplitude contradicts itself: the billing docs say unlimited,[^11] the guide to portfolios in Amplitude Data says five.[^5] Ask before you design around it.

## How many projects

Use one project for web, iOS and Android if people move between them and you want to follow them across. That needs user IDs. Use separate projects if each app stands alone.[^6]

Make a test project for every production project, because data that has arrived cannot be modified,[^2] except by a warehouse sync on Growth and Enterprise.[^12] What you can delete is in [data retention and deletion](doc:amplitude/admin/data-retention).

Identity crosses project borders even when you keep the projects apart. A device ID tied to a user ID in one project is treated as that user in all of them, so every project must use the same kind of user ID.[^7] User properties do not cross: each project keeps its own values.[^4]

## Settings worth checking

Open [[fact:amplitude#projects_path]] and click the project. Only Managers and Admins can change these:[^8]

- **Time Zone** starts as UTC. A change shifts every chart and every Dashboard REST API query for everyone, while raw data stays in UTC.[^8] Exports and charts then disagree about which day an event belongs to.
- **Session Definition** starts as the session ID from the SDK. You can group by a property instead.[^8]
- **Query Time Sampling** is off by default. When it is on, charts read 10% of users.[^8]

The same page counts the event types and properties you have used,[^8] which matters because of the [limits](doc:amplitude/reference/limits).

## Keys

Keys are under Organization settings → **API Keys**. Viewers and Members can read the API key but not the secret key.[^9] That is safe for the API key, which every visitor to your site can read too. Copy a secret key when you create it, because Amplitude cannot show it again. A revoked API key can keep working for up to six hours in rare cases.[^9]

## Create, delete, rename

Managers and Admins can create projects,[^10] with **Create Project** on the Projects page.[^2] To delete one, select it in the same list.[^8]

You cannot rename or delete the organization yourself. Growth and Enterprise customers ask their Customer Success Manager. Everyone else sends a request to support, which handles them on the first Monday of each month.[^8]
