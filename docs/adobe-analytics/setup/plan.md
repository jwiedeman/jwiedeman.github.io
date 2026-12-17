---
title: Plan the implementation
summary: Write a solution design document that maps each business question to a prop, eVar or event, and decide on one global report suite before any code is written.
status: reviewed
checked: 2026-12-16
sources:
  - https://github.com/AdobeDocs/analytics.en/blob/main/help/implement/prepare/solution-design.md
  - https://github.com/AdobeDocs/analytics.en/blob/main/help/implement/prepare/global-rs.md
  - https://github.com/AdobeDocs/analytics.en/blob/main/help/admin/tools/manage-rs/rollup-report-suite.md
  - https://github.com/AdobeDocs/analytics.en/blob/main/help/components/vrs/vrs-about.md
  - https://github.com/AdobeDocs/analytics.en/blob/main/help/admin/tools/manage-rs/edit-settings/conversion-var-admin/conversion-var-admin.md
order: 1
---

Adobe Analytics does nothing useful until someone decides what each variable means. That decision lives in a **solution design document** (also called a solution design reference or SDR). Write it first; every later step reads from it.

## Write the solution design document

Keep it as a shared spreadsheet that analysts can read and one owner can edit. One row per variable:

| Column | Example |
|---|---|
| Name shown in reports | Internal search term |
| Variable | `eVar5` |
| Status | Planned, live, broken, retired |
| How it is set | "On search results pages only, from the `q` query parameter" |
| Allocation and expiration | Most recent, expires at visit end |
| Report suites | `examplersid` |

Start from the outcomes you want (orders, sign-ups, leads), then list the questions that would help increase them, then turn each answer into a dimension (an eVar or prop) or a metric (an event). Collecting "everything" produces variables nobody can explain a year later.

The document matters more in Adobe than in most tools because variables are numbered, not named. `eVar5` means whatever your organization decided; if two sites use it for different things, both reports are wrong. Adobe's guidance is explicit: never use the same eVar or event for different purposes across sites.

## Choose the report suite layout

| Layout | How it works | Use it when |
|---|---|---|
| **One global report suite** | Every site and app sends to one suite. Teams get filtered views through virtual report suites | Almost always. Adobe recommends it |
| **Multi-suite tagging** | Each hit goes to a global suite and a site suite at the same time | A team needs real-time reports, its own data feed or different variable settings. Each extra suite is a paid secondary server call |
| **Separate suites, no global** | Each site has its own suite | Sites truly unrelated. Cross-site journeys and attribution are lost |
| **Rollup** | Adobe adds child suites into a total each night | Avoid. Rollups do not deduplicate visitors, have no breakdowns or segments, and only Reports & Analytics, now retired, could show them |

A **virtual report suite** is a saved segment on a report suite with its own name and permissions. It applies to past data, costs no server calls and can hide components a team does not need. It cannot have its own variable settings, real-time reports or data feed.

Create a separate development suite, such as `examplersid-dev`, and point non-production sites at it. Test changes to processing rules there too; they apply the moment you save them.

## Decide settings that are hard to change

- **eVar allocation and expiration.** They decide which value takes credit for an order. They are applied at processing time, so changing them later does not fix old data. See [props and eVars](doc:adobe-analytics/setup/props-and-evars).
- **Report suite currency and time zone.** Set them when you [create the suite](doc:adobe-analytics/admin/account-structure).
- **Library.** The [install page](doc:adobe-analytics/setup/install) compares the Web SDK with AppMeasurement. If Customer Journey Analytics is on the roadmap, choose the Web SDK.
- **Data layer.** A [data layer](doc:adobe-analytics/setup/data-layer) keeps the implementation working through site redesigns.

## Moving an existing implementation to one suite

Pick a cutover date between reporting periods, such as the start of a quarter. If variable meanings change, start a new report suite instead of reusing the old one: old values stay persisted on visitors until they expire, and mix with new ones.
