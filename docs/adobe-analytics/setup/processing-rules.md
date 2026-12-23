---
title: Processing rules and VISTA rules
summary: Processing rules map context data to props, eVars and events and fix values as hits arrive, from the moment you save them, while VISTA rules do more but only through Adobe's paid services.
status: proven
checked: 2026-12-22
sources:
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/admin/tools/manage-rs/edit-settings/general/processing-rules/pr-overview.md
    quotes:
      - 'Processing rules allow you to modify how your data is collected before it is written to a report suite.'
      - 'Product admins have access to processing rules by default.'
      - 'by including them in a product profile that includes the **[!UICONTROL Processing rules]** permission item'
      - 'They do not apply retroactively to data that is already collected.'
      - 'if you have a rule that overwrites eVar1 with eVar2 and eVar2 is empty, both variables are blanked out'
      - 'If you overwrite eVar3 in rule 1, that original eVar3 value is not available in any subsequent rules.'
      - 'When you edit processing rules, they apply to only one report suite.'
      - 'Excluding data is not an intended feature of processing rules.'
      - 'Each report suite can contain up to 150 rules. Each rule can contain up to 30 conditions.'
      - 'String comparisons in processing rules are not case-sensitive.'
      - 'can cause data loss if used incorrectly'
      - 'Always test processing rules in a development report suite'
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/admin/tools/manage-rs/edit-settings/general/processing-rules/pr-variables.md
    quotes:
      - 'Processing rules can set events but cannot read them as conditions.'
      - 'Adobe does not support setting the [Product]'
      - 'If you re-insert a page value using processing rules, the hit is considered a [Page view]'
      - 'If you set this variable to an invalid value, the hit is discarded.'
      - 'that this report suite has seen in the last 30 days'
      - 'Values that are created by combining two values.'
      - 'The value of a specified query string parameter in the current URL.'
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/implement/vars/page-vars/contextdata.md
    quotes:
      - 'An Analytics administrator in your organization can then create processing rules to map context data variables into analytics variables for reporting.'
      - 'Context data variables are discarded after processing rules run.'
      - 'Valid context data variables contain only alpha-numeric characters, underscores, and periods.'
      - 'This prefix is reserved and used by Adobe.'
      - 'Context data variables are not case-sensitive.'
      - 'A single key cannot contain more than one value.'
      - 'The maximum size of all context data variables combined (including keys and values) is 32 KB.'
      - 's.linkTrackVars = "contextData.example_variable";'
      - 'If a context data variable contains an integer, the event increments by that integer amount.'
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/implement/aep-edge/overview.md
    quotes:
      - 'Any fields that don''t automatically map to `xdm` or `data` object fields are included as [Context data variables]'
      - 'a.x.animal.species // Raven'
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/technotes/processing-order.md
    quotes:
      - 'the value is copied over and treated as an independent value moving forward'
      - 'Note that IP obfuscation (remove IP) happens later in the processing pipeline.'
      - 'Dimensions that rely on Adobe-internal lookup tables'
      - 'Apply standard or custom bot filtering to exclude that data from reporting.'
      - 'Dimensions that rely on IP address lookup'
      - 'Most VISTA rules generally run after Processing rules, but each organization is set up differently.'
      - 'any applicable currency variables are converted using the current day''s exchange rate'
      - 'The hit is identified based on its contained visitor variables.'
      - 'those IDs are checked and respectively flagged'
      - 'Every hit runs through marketing channel processing rules'
      - 'that obfuscation applies here after all other processing finishes'
      - 'Data in Adobe Analytics is mostly permanent'
      - 'Edit certain columns or delete desired rows of data.'
      - 'The underlying report suite data is not changed'
      - 'Accommodate privacy requests to permanently delete data.'
      - 'Create an alternate report suite view that can change the visit timeout.'
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/technotes/vista.md
    quotes:
      - 'Copy an Analytics hit from one report suite to another'
      - 'Conditionally or globally modify any variable value'
      - 'Upload files to an Adobe FTP site that can impact variable values'
      - 'Adobe recommends VISTA rules only as a last resort.'
      - 'require a paid agreement between your organization and Adobe Professional Services'
      - 'Ongoing maintenance or VISTA rule updates require a separate paid engagement.'
      - 'Adobe does not offer a UI to view existing VISTA rules.'
      - 'could cause a VISTA rule to stop functioning as expected'
      - 'Custom IP exclusion that exceeds the use cases offered by'
order: 14
---

Processing rules are if-then rules, configured per report suite in [[fact:adobe-analytics#rs_settings_path]] → **General → Processing Rules**. They change each hit before it is written to the report suite. Product admins can edit them; others need the **Processing rules** permission in a product profile.[^1]

## The two jobs they do

**Map context data.** Developers send named values instead of numbered variables, and an admin decides where each one lands:[^3]

```js
s.contextData["page.author"] = "Robert Munch";
s.contextData["page.section"] = "Books";
```

A rule then says "overwrite value of eVar10 with `page.author` (context data)". Developers never need the variable map, and an admin can change it without a site release. Web SDK fields that do not map to Analytics arrive the same way, with keys such as `a.x.animal.species`. Processing rules are how a Web SDK implementation with its own schema fills props and eVars.[^4] Rules can also set events; a whole number in the context data value increments the event by that amount.[^3]

**Fix data as it arrives.** Copy a campaign parameter into an eVar, set an event when a page name matches, or join two values. Conditions cannot test events, though rules can set them. The products variable cannot be set.[^2]

## Rules that bite

- **Not retroactive.** A rule applies from the moment you save it.[^1] Context data that no rule maps is discarded for good, so a missing mapping means lost data.[^3]
- **Empty values overwrite too.** "Overwrite eVar1 with eVar2" blanks eVar1 when eVar2 is empty. Add a condition that the source is set.[^1]
- **Order matters.** A rule that overwrites eVar3 hides its original value from every later rule.[^1]
- **Do not set the page on link hits.** Link hits arrive without a page name or URL. A rule that puts one back turns the click into a page view, so check that the page has a value first.[^2]
- **An invalid currency code discards the hit.**[^2]
- **One report suite at a time.** Copy finished rules to the others.[^1]
- **Not for excluding hits.** Use `s.abort` in the browser, a [bot rule](doc:adobe-analytics/setup/bot-rules) or a VISTA rule.[^1][^5]
- **Limits.** [[fact:adobe-analytics#processing_rules_limit]]. Comparisons are not case-sensitive.[^1]
- **Test first.** Build in a development suite; a bad rule in production can lose data.[^1]

## Context data rules

Keys may contain letters, numbers, underscores and periods. They are not case-sensitive, and must not start with `a.`, which Adobe reserves. One key holds one value; for several, join them with a delimiter and map the result to a list prop or list variable. All context data on a hit, keys included, can be 32 KB.[^3]

The rule editor lists only keys the report suite received in the last 30 days, so send a test hit before you look for a new one.[^2]

On link-tracking hits, name the key in `linkTrackVars`, for example `contextData.page.author`.[^3]

## Where they run

Adobe processes every hit in this order:[^5]

1. Dynamic variables (`D=` copies) and, if set, removal of the last part of the IP address
2. Browser and device lookups, IP exclusion, **bot rules**, then geography
3. **Processing rules**
4. **VISTA rules** (usually here; some run before processing rules)
5. Currency conversion
6. Visitor and visit assignment, deduplication of `purchaseID` and serialized events, **marketing channel** rules, then eVar persistence
7. Full IP removal, if set, then storage

This order explains many puzzles. Marketing channel rules see values that a processing rule has set, and bot rules never see them.

## VISTA rules

VISTA rules are custom server-side rules that can do what processing rules cannot: copy a hit to another report suite, apply complex IP exclusions, use values from an uploaded file, or change any variable. They require a paid agreement with Adobe Professional Services, and later changes are charged separately. No screen lists them, so ask your account team or Customer Care for the rules on a suite. Adobe recommends them only as a last resort. They can stop working when the data they expect changes, so review them whenever the implementation changes.[^6]

## Changing data after processing

Stored data is mostly permanent. [Classifications](doc:adobe-analytics/setup/classifications) and virtual report suites change how it is viewed. The Data Repair API can edit certain columns or delete rows, and privacy requests permanently delete a person's data.[^5] See [the APIs](doc:adobe-analytics/reference/apis).
