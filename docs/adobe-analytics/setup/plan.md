---
title: Plan the implementation
summary: Write a solution design document that maps each business question to a prop, eVar or event, and decide on one global report suite before any code is written.
status: proven
checked: 2026-12-22
sources:
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/implement/prepare/solution-design.md
    quotes:
      - 'is in essence the blueprint of your analytics implementation'
      - 'also known as a solution design reference or business requirements document'
      - 'Examples include a shared spreadsheet or a collaborative workspace'
      - 'It does not need to be editable to everyone'
      - 'Ask business questions that you want specific answers to.'
      - 'Dimensions typically fall under eVars, while metrics fall under events.'
      - 'For example, "Only set on internal search pages. Takes the value of the q query string parameter."'
      - 'Implementation status: Planned, active, inactive, issues, etc.'
      - 'can even provide less value than collecting more concise amounts of data'
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/implement/prepare/global-rs.md
    quotes:
      - 'Adobe recommends implementing a global report suite in most cases.'
      - 'Do not use the same eVar or event for different purposes across your sites.'
      - 'Segmentation and virtual report suites can be used to view site-specific data.'
      - 'Rollups are a fairly dated feature that aggregates individual report suite data on a daily basis. Rollups do not deduplicate visit or visitor data, which can lead to inflated numbers.'
      - 'A global report suite correctly attributes that purchase back to paid search.'
      - 'especially as your site goes through redesigns'
      - 'starting with a new report suite is recommended'
      - 'Examples include the start of a fiscal quarter or year'
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/admin/tools/manage-rs/rollup-report-suite.md
    quotes:
      - 'A separate server call is made to each report suite in the image request.'
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/components/vrs/vrs-about.md
    quotes:
      - 'Customers pay for secondary server calls'
      - 'A virtual report suite is also completely retroactive.'
      - 'A virtual report suite is nothing more than a segment applied to a report suite.'
      - 'virtual report suites can be assigned to their own permission groups'
      - 'Settings and variable names cannot be customized like in a full report suite'
      - 'Offers real-time or "Current Data" reporting| No | Yes'
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/components/vrs/vrs-considerations.md
    quotes:
      - 'Data Feeds cannot use virtual report suites.'
      - 'If you use virtual report suites, unique limits are shared'
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/admin/tools/manage-rs/edit-settings/general/processing-rules/pr-overview.md
    quotes:
      - 'Processing rules apply to collected data the moment that you save them.'
      - 'Always test processing rules in a development report suite'
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/admin/tools/manage-rs/edit-settings/conversion-var-admin/conversion-var-admin.md
    quotes:
      - 'Adobe automatically remembers that value until it expires'
      - 'it hides historical data in reporting until you switch back'
      - 'so you do not mix an old value into a new report'
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/admin/tools/manage-rs/edit-settings/general/general-acct-settings-admin.md
    quotes:
      - 'Changing the time zone for a live report suite creates either a spike or gap in report data.'
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/implement/aep-edge/web-sdk/overview.md
    quotes:
      - 'plans to use Customer Journey Analytics in the future, Adobe recommends a clean Web SDK implementation using your own schema'
order: 1
---

Adobe Analytics does nothing useful until someone decides what each variable means. That decision lives in a **solution design document**, also called a solution design reference or SDR: the blueprint of the implementation.[^1] Write it first; every later step reads from it.

## Write the solution design document

Keep it somewhere everyone who uses the reports can read it, such as a shared spreadsheet, with one owner who edits it. Use one row per variable. Adobe suggests the name, variable, status and logic columns;[^1] the last two below are worth adding.

| Column | Example |
|---|---|
| Name shown in reports | Internal search term |
| Variable | `eVar5` |
| Status | Planned, active, inactive, issues |
| How it is set | "On search results pages only, from the `q` query parameter" |
| Allocation and expiration | Most recent, expires at visit end |
| Report suites | `examplersid` |

Start from the outcomes you want, such as orders, sign-ups or leads. List the questions that would help you increase them. Then turn each answer into a dimension (usually an eVar) or a metric (an event). Collecting "everything" is hard to manage and can be worth less than a shorter list.[^1]

The document matters more in Adobe than in most tools because variables are numbered, not named. `eVar5` means whatever your organization decided. Adobe's guidance is explicit: do not use the same eVar or event for different purposes across your sites.[^2]

## Choose the report suite layout

| Layout | How it works | Use it when |
|---|---|---|
| **One global report suite** | Every site and app sends to one suite. Teams get filtered views through virtual report suites | Most cases. Adobe recommends it[^2] |
| **Multi-suite tagging** | Each hit goes to a global suite and a site suite at the same time | A team needs real-time reports, its own data feed or its own variable settings.[^4][^5] Each extra suite is a paid secondary server call[^3][^4] |
| **Separate suites, no global** | Each site has its own suite | The sites are truly unrelated. Journeys and attribution across sites are lost |
| **Rollup** | Adobe adds up the data of separate suites once a day[^2] | Not for new work. Adobe calls rollups a dated feature, and they do not deduplicate visits or visitors, so totals can be too high[^2] |

A **virtual report suite** is a segment applied to a report suite, with its own permissions. It covers past data and adds no server calls. It has no variable settings or real-time reports of its own,[^4] and cannot have a data feed. It also shares the parent's limit on unique values, so a very large global suite can push small sites' values into the low-traffic row.[^5]

Create a separate development suite, such as `examplersid-dev`, and point non-production sites at it. Test processing rules there too, because they apply the moment you save them.[^6]

## Decide settings that are hard to change

- **eVar allocation and expiration.** They decide which value takes credit for an order, and some changes, such as switching to or from Linear, hide past data.[^7] See [props and eVars](doc:adobe-analytics/setup/props-and-evars).
- **Report suite time zone and currency.** Changing the time zone on a live suite leaves a spike or a gap in reports.[^8] Set both when you [create the suite](doc:adobe-analytics/admin/account-structure).
- **Library.** The [install page](doc:adobe-analytics/setup/install) compares the Web SDK with AppMeasurement. If a new implementation will later feed Customer Journey Analytics, Adobe recommends the Web SDK with your own schema.[^9]
- **Data layer.** A [data layer](doc:adobe-analytics/setup/data-layer) keeps the implementation reliable through site redesigns.[^2]

## Moving an existing implementation to one suite

Pick a cutover date between reporting periods, such as the start of a quarter. If variable meanings will change, Adobe recommends a new report suite over reusing the old one.[^2] In a reused suite, old eVar values stay on visitors until they expire or you reset the eVar, and mix with the new ones.[^7]
