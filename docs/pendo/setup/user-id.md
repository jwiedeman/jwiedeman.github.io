---
title: Identify visitors and accounts
summary: Pass a permanent visitor ID and account ID plus metadata in pendo.initialize() or pendo.identify(); a changed ID starts a new record, and anonymous visitors are joined to logged-in ones only with identity mapping.
status: proven
checked: 2026-12-22
sources:
  - url: https://support.pendo.io/hc/en-us/articles/21326198721563-Choose-IDs-and-metadata
    quotes:
      - "There's no separate, manual step in the UI"
      - "all your previous analytics with the old ID"
      - "redelivers all automatic guides that target them and restarts any onboarding checklists"
      - "merge IDs if there is a one-to-one mapping between the old and new IDs"
      - "Visitor ID values are limited to 128 bytes in size. Larger values are truncated"
      - "Visitor IDs are case-sensitive. If you want to force IDs to be lowercase, contact Pendo Support"
      - "Email addresses make good unique Visitor IDs"
      - "This can be a randomly generated value that's anonymous to Pendo"
      - "A Visitor ID can also have multiple Account IDs associated with it"
      - "metadata can be updated at any time"
      - "invalid UTF-8 characters in a Visitor ID"
      - "Pendo should initialize using the Visitor ID of the person controlling the session"
      - "the actual end user might never see the guide"
      - "Metadata field names must start with a letter or an underscore"
      - "which are necessary for account-level analytics and reports"
  - url: https://support.pendo.io/hc/en-us/articles/360046272771
    quotes:
      - "You can send dates, integers, floats, booleans, lists, and strings. Pendo doesn't support objects"
      - "Custom language metadata fields must use a name other than language"
      - "must be less than 64 KB"
  - url: https://support.pendo.io/hc/en-us/articles/360032202751-Anonymous-visitors
    quotes:
      - "_PENDO_T_mvugjpoysuT"
      - "If the default value VISITOR-UNIQUE-ID is sent, Pendo also considers this as no Visitor ID being provided"
      - "which defaults to 100 days of inactivity"
      - "their anonymous activities from the 30 days prior to signing in are merged with their identified visitor record"
      - "counts toward your total monthly active users (MAU)"
      - "Anonymous visitors aren't currently supported in retention reports"
      - "The same anonymous ID won't be reused across multiple domains"
  - url: https://support.pendo.io/hc/en-us/articles/21202637874587-Identity-mapping-overview
    quotes:
      - "Identity mapping is part of Pendo's anonymous visitor tracking add-on"
      - "This automatic merging occurs nightly every 24 hours"
      - "Only anonymous Visitor IDs that are present at the time of login or the identify event will have their events mapped"
      - "If Pendo receives multiple identify events within the same hour, we only log the first identify event"
  - url: https://support.pendo.io/hc/en-us/articles/17541315915035-Data-collection-prevention-strategies
    quotes:
      - "the behavior of a new anonymous visitor can be attributed to a previously identified visitor"
      - "calling pendo.clearSession() in your application when the visitor signs out"
  - url: https://support.pendo.io/hc/en-us/articles/18031691072667-Troubleshoot-installation-for-a-Pendo-implementation-that-uses-the-install-script
    quotes:
      - "Pendo records an account named ACCOUNT-UNIQUE-ID"
  - url: https://support.pendo.io/hc/en-us/articles/360037760572
    quotes:
      - "adding cookieDomain: '.example.com' to the pendo.initialize() function"
      - "you must enable cross-app cookies and local storage to persist a single Visitor ID across each app"
      - "make sure the following settings aren't selected"
      - "Don't use cookies when local storage is unavailable"
  - url: https://support.pendo.io/hc/en-us/articles/22367036606619
    quotes:
      - "Prevent the Pendo Web SDK from using cookies when local storage isn't available. This setting is on by default"
order: 1
---

Pendo knows two things about who is using your app: the **visitor** (a person) and the **account** (the customer they belong to). Both records appear by themselves from the IDs your script sends.[^1] Decide the format before you install, because it is the hardest thing to change later.

## Choose the IDs

| Rule | Reason |
|---|---|
| Never change them | A new ID is a new person: old data stays under the old ID, and guides and onboarding checklists start again |
| One ID per real person, in every app | Two people with one ID become one record |
| Same letter case everywhere | IDs are case-sensitive; support can force lowercase |
| 128 bytes at most | Longer visitor IDs are cut off, which can merge people |
| No `\`, `"` or invalid UTF-8 | They cause errors |

These limits come from Pendo's planning guide.[^1] Pendo recommends email addresses because they are readable, and says a random value works just as well if you do not want to share personal data.[^1] A database ID is the safer choice: people change their email address, and each change would create a new visitor.

The account ID is technically optional, but account reports need it. One visitor can belong to several accounts.[^1]

If you have already changed a format, support may be able to merge old and new IDs when they map one to one.[^1]

## Send metadata

Add fields under `visitor` and `account`: name, email, role, plan, whether they pay. Unlike the IDs, these can change at any time.[^1] Segments and guide targeting are built on them, so send what you will want to filter by.

- Dates, numbers, booleans, lists and strings work. Nested objects do not.[^2]
- Field names start with a letter or underscore and contain only letters, numbers and underscores.[^1]
- `language` is taken: Pendo fills it from the browser.[^2]
- Everything passed to `initialize()` must stay under 64 KB as JSON.[^2]

## Anonymous visitors

With no visitor ID, Pendo makes one such as `_PENDO_T_mvugjpoysuT` and keeps it in the browser. The same happens if you leave the template's `VISITOR-UNIQUE-ID` in place.[^3] The account placeholder is not treated that way: leave `ACCOUNT-UNIQUE-ID` in and you get an account with that name.[^6]

Anonymous visitors count toward MAU once anonymous tracking is on, and they never appear in retention reports.[^3]

## Join the visits before and after log-in

By default a person who logs in becomes a second visitor. **Identity mapping**, part of the anonymous visitor tracking add-on, merges the two each night.[^4] Its limits:

- It brings over the 30 days before sign-in.[^3]
- It works only with the anonymous ID present in that browser at log-in. If storage was cleared, or the earlier visit was on another device where they never signed in, that history stays separate.[^4]
- An unused anonymous ID lasts 100 days by default.[^3]
- Only the first identify event in an hour counts, which matters when you test with several accounts in one browser.[^4]

To keep one anonymous ID across subdomains, add `cookieDomain: '.example.com'` to `pendo.initialize()`. Then open **Cookies and data privacy** in the app's settings and turn off **Don't use cookies when local storage is unavailable**,[^7] which is on by default[^8] and stops the shared cookie from being stored. If the subdomains are separate Pendo apps, also turn on **Cross-app cookies and local storage**.[^7] It cannot work across different domains.[^3]

## Sign-out and shared computers

Call `pendo.clearSession()` when someone signs out. Otherwise the next anonymous person on that computer can be recorded as the last one.[^5]

## Staff impersonating customers

Initialize with the staff member's own ID. If you pass the customer's, the clicks are recorded as theirs, and a guide the staff member dismisses may never reach the customer.[^1]
