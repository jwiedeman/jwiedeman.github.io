---
title: Processing rules and VISTA rules
summary: Processing rules map context data to props, eVars and events and fix values as hits arrive, from the moment you save them, while VISTA rules do more but only through Adobe's paid services.
status: reviewed
checked: 2026-12-16
sources:
  - https://github.com/AdobeDocs/analytics.en/blob/main/help/admin/tools/manage-rs/edit-settings/general/processing-rules/pr-overview.md
  - https://github.com/AdobeDocs/analytics.en/blob/main/help/admin/tools/manage-rs/edit-settings/general/processing-rules/pr-variables.md
  - https://github.com/AdobeDocs/analytics.en/blob/main/help/implement/vars/page-vars/contextdata.md
  - https://github.com/AdobeDocs/analytics.en/blob/main/help/technotes/processing-order.md
  - https://github.com/AdobeDocs/analytics.en/blob/main/help/technotes/vista.md
  - https://github.com/AdobeDocs/analytics.en/blob/main/help/implement/aep-edge/overview.md
order: 14
---

Processing rules are if-then rules, configured per report suite in [[fact:adobe-analytics#rs_settings_path]] → **General → Processing Rules**. Each hit runs through them in order before it is stored. Product admins can edit them; others need the **Processing rules** permission in a product profile.

## The two jobs they do

**Map context data.** Developers send named values instead of numbered variables, and an admin decides where each one lands:

```js
s.contextData["page.author"] = "Robert Munch";
s.contextData["page.section"] = "Books";
```

A rule then says "overwrite value of eVar10 with `page.author` (context data)". This keeps developers away from the variable map and lets analysts change it without a release. Web SDK fields that do not map to Analytics arrive the same way, as `a.x.` keys, so processing rules are how a Web SDK implementation with its own schema fills props and eVars.

**Fix data as it arrives.** Lowercase a value, copy a campaign parameter into an eVar, set an event when a page name matches, concatenate two values. Conditions can test most variables, but they cannot test events; rules can set events.

## Rules that bite

- **Not retroactive.** A rule applies to hits processed after you save it. A missing mapping means lost data: context data that no rule maps is discarded after processing.
- **Empty values overwrite too.** "Overwrite eVar1 with eVar2" blanks eVar1 when eVar2 is empty. Add a condition that the source is set.
- **Order matters.** Rules run top to bottom. A rule that overwrites eVar3 hides its original value from every rule below.
- **One report suite at a time.** Copy finished rules to other suites with the copy function.
- **Not for excluding hits.** Use `s.abort` in the browser, bot rules, or a VISTA rule.
- **Limits.** [[fact:adobe-analytics#processing_rules_limit]]. Comparisons are not case-sensitive.
- **Test first.** Build in a development suite; a bad rule on production damages data you cannot repair.

## Context data rules

Keys may contain letters, numbers, underscores and periods. They are not case-sensitive, and must not start with `a.`, which Adobe reserves (mobile SDK values use it). One key holds one value; for several, join them and map into a list prop or list variable. All context data on a hit together can be 32 KB.

On link-tracking hits, context data is sent only if listed in `linkTrackVars` as `contextData.page.author`.

## Where they run

Adobe processes every hit in this order:

1. Dynamic variables (`D=` copies) and, if set, last-octet IP removal
2. Browser and device lookups, IP exclusion, **bot rules**, geography
3. **Processing rules**
4. **VISTA rules** (usually here; some run before processing rules)
5. Currency conversion
6. Visit and visitor assignment, deduplication of `purchaseID` and serialized events, **marketing channel** rules, eVar persistence
7. Full IP obfuscation, then storage

This order explains many puzzles. Marketing channel rules see values a processing rule has set, bot rules never see them, and nothing in the list can change a hit that has already been stored.

## VISTA rules

VISTA rules are custom server-side code that can do what processing rules cannot: copy a hit to another report suite, exclude hits on complex conditions, look up values in an uploaded table, rewrite any variable. Adobe offers them only through a paid Professional Services engagement, charges again for changes, and has no screen that lists them; ask Customer Care for the rules on a suite. Adobe calls them a last resort. They break silently when the data they expect changes, so review them when the implementation changes.

## Changing data after processing

Almost nothing changes stored data. [Classifications](doc:adobe-analytics/setup/classifications) and virtual report suites change how it is viewed. The Data Repair API can edit or delete certain columns, and privacy deletions remove data for a person. See [the APIs](doc:adobe-analytics/reference/apis).
