---
title: Directus
summary: A self-hosted or cloud backend that puts an API and an editing app on top of a SQL database. Read the license terms before you build on the free tier.
status: proven
checked: 2026-12-22
sources:
  - url: https://directus.com/docs/getting-started/overview
    quotes:
      - "Connect it to your database, asset storage, and external services, and immediately get a REST and GraphQL API, an SDK, realtime, auth, file management, automations, and a web application"
      - "You can use Directus Cloud for a fully managed project or self-host with Docker on your own infrastructure."
      - "Directus is a backend for building your projects."
      - "The free core tier does not require a license."
  - url: https://directus.com/docs/guides/data-model/collections
    quotes:
      - "Collections are database tables with additional metadata and configuration used by Directus."
      - "you can remove these collections with no proprietary data left behind"
  - url: https://directus.com/docs/self-hosting/requirements
    quotes:
      - "Directus supports the Long-Term Support (LTS) versions of PostgreSQL, MySQL, SQLite, MS SQL Server, MariaDB, CockroachDB, and OracleDB."
      - "Directus does not currently support using one database with multiple schemas."
  - url: https://directus.com/docs/licensing/overview
    quotes:
      - "Self-hosted instances without a license run on the core tier"
      - "with less than $5M in annual revenue and fewer than 50 employees"
      - "each one counts as a collection"
      - "any user whose policy grants app access consumes a seat, whether or not they ever log in"
      - "API-only users do not count toward your seat limit."
      - "The core tier has no license to validate and can be run air-gapped without a token"
      - "Offline mode is only available on Enterprise plans."
  - url: https://raw.githubusercontent.com/directus/directus/main/license
    quotes:
      - "competes with the Licensor's commercial offerings of the Software itself"
      - "effective on the fourth anniversary of the date we make the Software available"
      - "You must not move, change, disable or circumvent the license key functionality"
  - url: https://directus.com/pricing
    quotes:
      - "Core includes 25 collections, Team includes 50 (expandable to 100), and Enterprise starts at 200+."
      - "Core includes 3 seats (hard limit). Team includes 10 SSO seats"
      - "Team is $499/mo with an annual commitment ($5,988/year) or $599/mo on a rolling monthly basis."
      - "Directus Cloud adds $89/mo billed yearly, or $99 monthly, on Core and Team."
      - "25 Collections 5 Flows"
      - "SSO is not available on Core and cannot be added as an add-on."
      - "Enterprise pricing is custom."
      - "or at $99/mo on cloud (hosting only)"
  - url: https://directus.com/docs/releases/breaking-changes/version-12
    quotes:
      - "custom rules on access policies will be ignored"
      - "SSO login will no longer work"
  - url: https://directus.com/docs/licensing/open-innovation-grant
    quotes:
      - "Government organizations are not eligible."
      - "Unlimited seats, collections, and flows."
      - "Individuals qualify based on their own finances, not their employer's."
      - "cannot reach the licensing service for more than 7 days, it downgrades to the core tier"
      - "the client must meet the same revenue and headcount thresholds for that project"
  - url: https://directus.com/docs/licensing/telemetry
    quotes:
      - "require telemetry to remain enabled, in which case the TELEMETRY setting is ignored"
      - "Two fields identify your instance: your public URL"
  - url: https://directus.com/docs/self-hosting/upgrading
    quotes:
      - "Each release, we update the list of breaking changes with any changes that could affect you if upgrading."
      - "We release a new version of Directus approximately once a month"
      - "It is critically important that you review this list before upgrading"
---

Directus connects to a SQL database and gives you REST and GraphQL APIs, permissions, file storage, automations and a web app, the Data Studio, for editing the data.[^1] Your tables stay ordinary tables. Directus keeps its own settings in tables that start with `directus_`, and you can drop those and keep the rest.[^2]

It is a backend and does not render a website.[^1] The public site is a separate application that reads from the API, which is why [scripts and tags](doc:directus/setup/add-scripts) are added there.

You can self-host it with Docker or use Directus Cloud.[^1] It works with PostgreSQL, MySQL, MariaDB, SQLite, MS SQL Server, CockroachDB and Oracle, but one project cannot span several schemas in a database.[^3]

## What the free tier leaves out

Directus is source-available, not open source. The license forbids offering it as a competing product and forbids working around the license key. Each version becomes GPL-3.0 four years after its release.[^5]

From version 12, a self-hosted instance without a key runs on the Core tier.[^4] Core allows [[fact:directus#core_limits]].[^6] Two things are easy to miss:

- **Core has no single sign-on and ignores custom permission rules.**[^6][^7] "The public may read published posts only" is a custom rule. See [roles and permissions](doc:directus/admin/roles#custom-rules-need-a-license) before you design around it.
- **Collections run out quickly.** Every junction table and every translations table counts as one.[^4]

Seats count people who can open the Data Studio, even if they never log in. Users who only call the API are free.[^4]

| Option | Software cost | Who it suits |
|---|---|---|
| Core | Free to self-host[^1] | Prototypes and small projects with simple permissions |
| Open Innovation Grant | Free to self-host, with a key | Individuals, and organizations under $5M in yearly revenue with fewer than 50 employees[^4] |
| Team | $499 a month billed yearly, $599 monthly[^6] | Companies above those limits |
| Enterprise | Quoted[^6] | Larger limits, or licensed features on a server without internet access[^4] |

Cloud hosting adds $89 a month billed yearly, or $99 monthly, to Core and Team. Under the grant it costs $99 a month.[^6]

The grant removes the caps on seats, collections and flows. Government bodies cannot have it. If you build for a client who will log in to the Studio, the client must meet the thresholds too. A grant instance that cannot reach the licensing service for more than seven days drops to Core.[^8]

Core and grant instances cannot turn off usage reporting, which includes the project's public URL.[^9]

## When to choose something else

Directus suits a team that wants an editing app over a database it controls. Choose a CMS that renders pages if nobody will build a front end. Look elsewhere if you need an open source license, or if you are too large for the grant and too small for Team.

Self-hosting also means regular upgrades. A new version arrives about once a month, and minor versions can contain breaking changes, so read that list each time.[^10]
