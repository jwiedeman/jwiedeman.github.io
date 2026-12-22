---
title: Common problems
summary: Symptom, cause and fix for console errors, missing data, Features that stop counting, duplicate visitors, guides showing twice, sampled reports, jumping MAU and a Visual Design Studio that will not open.
status: proven
checked: 2026-12-22
sources:
  - url: https://support.pendo.io/hc/en-us/articles/18031691072667-Troubleshoot-installation-for-a-Pendo-implementation-that-uses-the-install-script
    quotes:
      - "one or more variables being passed to the initialization code is unavailable when you call pendo.initialize()"
      - "The error could also mean you're not calling pendo.initialize() on the page"
      - "You get this warning when no value is passed to the Visitor ID field"
      - "This could be caused by initializing Pendo before all of the variables you send to Pendo from your application are fully populated"
      - "Don't send null values for any fields"
      - "Don't include a space in any custom fields added in the install script"
      - "Usage data typically appears in the Pendo UI within 1 minute"
  - url: https://support.pendo.io/hc/en-us/articles/360046272771
    quotes:
      - "Enter pendo.validateEnvironment() into the console"
      - "If you get an error saying that Pendo is not defined, the snippet was either not successfully included or executed in your code"
  - url: https://support.pendo.io/hc/en-us/articles/10038502353051
    quotes:
      - "running before the Pendo Web SDK has loaded"
      - "pendo.isReady && pendo.isReady()"
      - "If you use an Include List, you must add _apitrackevent_ to the allowed list"
      - "it can't be recreated by sending a new event with the same name"
      - "Track Events are bundled every two minutes, like click events"
      - "Using the command pendo.flushNow() in the Console tab"
  - url: https://support.pendo.io/hc/en-us/articles/360032209171-Exclude-and-include-lists
    quotes:
      - "Subdomains must be explicitly added to the include list to display in analytics"
      - "you can see what your exclude list is filtering out of your analytics"
  - url: https://support.pendo.io/hc/en-us/articles/15968607780123-MAU-limits
    quotes:
      - "all reports and analytics only show visitors included in that day's random sample"
      - "The list of eligible visitors always shows the full visitor list"
  - url: https://support.pendo.io/hc/en-us/articles/360031862272-Install-Pendo-on-a-single-page-web-application
    quotes:
      - "later identifying the visitor using the pendo.initialize() call creates two Visitor IDs in Pendo"
  - url: https://support.pendo.io/hc/en-us/articles/21326198721563-Choose-IDs-and-metadata
    quotes:
      - "Visitor IDs are case-sensitive"
      - "This results in a new first-sign-in date for the visitor, which redelivers all automatic guides that target them"
      - "Pendo logs the end user's Visitor ID as having seen or dismissed that guide"
  - url: https://support.pendo.io/hc/en-us/articles/17541315915035-Data-collection-prevention-strategies
    quotes:
      - "every page load, regardless of authentication, generates a new Visitor ID"
      - "Guides might show more than once to the same visitor"
  - url: https://support.pendo.io/hc/en-us/articles/6837988357659-Monthly-active-users-MAU
    quotes:
      - "each app calculates MAU independently"
      - "leading to a temporary increase in MAU"
      - "If you suspect bot volume in your app and want these excluded from your MAU count"
  - url: https://support.pendo.io/hc/en-us/articles/16226793813403-Bot-activity-in-your-usage-data
    quotes:
      - "turning on Block data from known bots in your subscription settings"
      - "This setting doesn't retroactively delete past bot traffic data"
      - "To turn on this setting, you must also have at least one the following subscription settings turned on"
  - url: https://support.pendo.io/hc/en-us/articles/360031864732-Help-launching-the-Visual-Design-Studio
    quotes:
      - "Browsers keep local storage separate for each domain and subdomain"
      - "Clear cookies and local storage for pendo.io"
      - "the Visual Design Studio is no longer supported in Safari version 13.04+"
      - "chrome://settings/content/siteData"
  - url: https://support.pendo.io/hc/en-us/articles/360041032971-Cookies-and-local-storage
    quotes:
      - "you might not be able to use the Visual Design Studio for tagging or guide creation unless you enable third-party cookies or use a different browser"
      - "your visitors are unaffected by Google's third-party cookie restrictions"
  - url: https://support.pendo.io/hc/en-us/articles/10508118459035-Pendo-data-processing-and-visibility
    quotes:
      - "Reports, widgets, and segments can appear incomplete until the selected date range falls within the processed window"
      - "Editing an existing tag removes previously matched events from the UI"
  - url: https://support.pendo.io/hc/en-us/articles/360031861612-HTML-attributes-in-data-collection
    quotes:
      - "Pendo relies on these selectors to identify Feature clicks and to target guides"
  - url: https://support.pendo.io/hc/en-us/articles/21202637874587-Identity-mapping-overview
    quotes:
      - "Without identity mapping, Pendo maintains two separate Visitor IDs for the same user"
  - url: https://web-sdk.pendo.io/public/core
    quotes:
      - "Any subsequent calls, without first having called teardown, will be ignored"
order: 1
---

Start by running `pendo.validateEnvironment()` in the browser console while signed in. It prints the visitor, account and metadata Pendo has.[^2] Most problems below are visible there.

## Console and setup messages

| Message | Cause | Fix |
|---|---|---|
| "Pendo is not defined" | The script is not on the page or did not run[^2] | Check the page source, then blockers and your content security policy |
| "No Pendo API key configured" | `initialize()` was not called, or ran before its variables had values[^1] | Call it once the user data exists |
| "The current visitor is not identified…" | The visitor ID is empty[^1] | Pass the signed-in user's ID |
| `pendo.track` is not a function | Your call ran before the SDK loaded[^3] | Wait until `pendo.isReady()` returns true |
| "No logged in users" (in Pendo) | Events arrive without IDs, often from starting too early[^1] | Same as the second row |

## Data does not appear

New data normally shows within a minute.[^1] The browser sends events in batches every two minutes, so run `pendo.flushNow()` when testing.[^3] Then check:

1. **Lists.** Filter by the **Excluded Accounts and Visitors** segment to see what your exclude list hides. With an include list, each subdomain must be on it,[^4] and server-side Track Events need `_apitrackevent_`.[^3]
2. **Field values.** Do not send `null` or field names with spaces.[^1]
3. **A deleted Track Event.** Sending a deleted name again does not bring it back; support has to restore it.[^3]
4. **A tag still processing.** After you create or edit a tag, older dates stay incomplete until Pendo has worked back to them.[^13]

## Reports and lists disagree

If you are over your MAU limit, reports cover only that day's random sample, while a segment's list of eligible visitors shows everyone.[^5] See [going over the limit](doc:pendo/admin/plans#going-over-the-limit).

## A Feature stopped counting, or a guide lost its place

Both depend on CSS selectors,[^14] so a release that changes the markup breaks both. Edit the Feature rule. The clicks were still recorded, so a [corrected tag](doc:pendo/setup/track-events#tag-pages-and-features) brings them back.

## Two visitors for one person

| Cause | Fix |
|---|---|
| A single-page app called `initialize()` again after log-in[^6] (the SDK reference says that call is ignored,[^16] which leaves the person anonymous) | Use `pendo.identify()` |
| The person browsed before logging in[^15] | Normal without [identity mapping](doc:pendo/setup/user-id#join-the-visits-before-and-after-log-in) |
| `Ann@x.com` and `ann@x.com`[^7] | Lowercase IDs before sending, or ask support to force it |
| Browser storage turned off[^8] | Every page load without an ID is a new visitor; turn it back on |

## Guides show again, or never

- They show again when the visitor ID changed[^7] or browser storage is off.[^8]
- A customer never sees one if a staff member dismissed it while impersonating them under the customer's ID.[^7]

## MAU jumps

Look for a changed ID format, which adds everyone again for a while, or a new app, since each counts separately.[^9] If anonymous tracking is on, bots may be counted too.[^9] Turn on **Block data from known bots** in subscription settings, which is available only with anonymous tracking or identity mapping on. It affects only new traffic.[^10]

## The Visual Design Studio will not open

It does not run in Safari 13.0.4 or later.[^11] In other browsers it needs localStorage. Chrome can block that along with third-party cookies, so allow them or use another browser.[^12] If it stays stuck, clear site data for `pendo.io` only. If it closes when you move from `app.example.com` to `admin.example.com`, that is expected: browsers keep storage separate per subdomain, so launch it again there.[^11] Your visitors are not affected by any of this.[^12]
