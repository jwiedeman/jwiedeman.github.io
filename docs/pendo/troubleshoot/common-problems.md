---
title: Common problems
summary: Symptom, cause and fix for "No Pendo API key configured", anonymous-visitor warnings, missing data, Features that stop counting, duplicate visitors, guides showing twice, and MAU that jumps.
status: reviewed
checked: 2026-12-16
sources:
  - https://support.pendo.io/hc/en-us/articles/18031691072667-Troubleshoot-installation-for-a-Pendo-implementation-that-uses-the-install-script
  - https://support.pendo.io/hc/en-us/articles/360031862272-Install-Pendo-on-a-single-page-web-application
  - https://support.pendo.io/hc/en-us/articles/21326198721563-Choose-IDs-and-metadata
  - https://support.pendo.io/hc/en-us/articles/17541315915035-Data-collection-prevention-strategies
  - https://support.pendo.io/hc/en-us/articles/6837988357659-Monthly-active-users-MAU
  - https://support.pendo.io/hc/en-us/articles/360041032971-Cookies-and-local-storage
  - https://support.pendo.io/hc/en-us/articles/23335876011803-Events-overview
order: 1
---

## Start here

Run `pendo.validateEnvironment()` in the browser console while signed in. It shows whether Pendo loaded and which visitor, account and metadata it has.

## Console messages

| Message | Cause | Fix |
|---|---|---|
| "No Pendo API key configured" | `pendo.initialize()` was not called, or ran before its variables existed | Call it once the user data is available |
| "The current visitor is not identified and will be treated as anonymous" | Empty visitor ID | Pass the signed-in user's ID |
| "No logged in users" (in Pendo) | Events arrive without visitor IDs, often because initialize ran too early | Initialize after the user object is populated |

## Data does not appear

1. Check the app's **Raw Events** tab. Events normally show within a minute; reports can take up to two hours.
2. Confirm the install script includes the right app's API key.
3. Do not send `null` values or field names with spaces; Pendo's install guide says to leave empty fields out.
4. Check exclude and include lists, which hide data from reports.

## A Feature stopped counting

Its CSS selector no longer matches after a release. Edit the Feature rule to match the new markup, and prefer stable IDs or `data-` attributes in selectors.

## Two visitors for one person

| Cause | Fix |
|---|---|
| `pendo.initialize()` called twice, anonymous then identified | Use `pendo.identify()` after log-in |
| Anonymous pre-login activity | Expected without the identity mapping add-on |
| Visitor ID format changed | Do not change IDs; ask support about a one-to-one merge |
| Storage disabled | Every page load gets a new anonymous ID |

## Guides show again or to the wrong person

- The visitor ID changed, so Pendo has no record of the guide being seen.
- Staff impersonating customers were identified as the customer.
- Browser storage is off, which breaks guide throttling.

## MAU higher than expected

Each app counts MAU separately on current pricing, anonymous visitors count when anonymous data is on, and changing the visitor ID format adds new visitors. See [plans](doc:pendo/admin/plans#monthly-active-users).

## The Visual Design Studio will not open in Chrome

Chrome's third-party cookie restrictions also block the storage the designer needs. Allow third-party cookies for Pendo or use another browser; clearing pendo.io site data can unstick a session.
