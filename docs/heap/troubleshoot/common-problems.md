---
title: Common problems
summary: Symptom, cause and fix for missing data, events that stop matching, users merged by mistake, lost UTM data, ad blockers, and Heap numbers that differ from Google Analytics or your database.
status: reviewed
checked: 2026-12-16
sources:
  - https://help.heap.io/hc/en-us/articles/37271945365649-What-does-no-data-or-no-results-mean
  - https://help.heap.io/hc/en-us/articles/37271901224721-I-m-seeing-a-difference-in-data-between-Heap-and-another-analytics-tool
  - https://help.heap.io/hc/en-us/articles/37271904669457-How-do-I-stop-Ad-Blockers-from-preventing-event-autocapture
  - https://help.heap.io/hc/en-us/articles/37271979566225-How-are-UTM-parameters-captured
  - https://developers.heap.io/docs/using-identify
  - https://developers.heap.io/docs/web
  - https://developers.heap.io/docs/frequently-asked-questions
  - https://help.heap.io/hc/en-us/articles/37271980023569-Why-do-I-see-referrers-from-my-own-domain-in-Heap
order: 1
---

## No data at all

| Cause | Fix |
|---|---|
| Wrong environment ID | Compare `heap.load("…")` with [[fact:heap#projects_path]] |
| Snippet blocked by CSP | Console shows CSP errors; add the hosts for your data center (see [install](doc:heap/setup/install#3-content-security-policy)) |
| EU account with US-only CSP | Add the `eu.` hosts |
| Ad blocker | Expected; blocked visitors are invisible. Send critical events from the [server](doc:heap/setup/server-side) |
| Old and new snippets both on the page | Not supported; keep heap.js 5 only |

## A chart says "no data"

An event, property or segment in the chart has stopped receiving data. In **Data**, open the labeled event; a stale icon and an empty preview confirm it. The usual cause is a changed CSS class or page path after a release. Repair the definition (Heap has an Event Repair flow) and, for the future, base definitions on stable IDs or attributes.

## Form submits higher than real sign-ups

Heap records a submit even when your form validation rejects it. Define success by the page that follows a successful submit, or call `heap.track()` from your validation code.

## Missing UTM data

UTMs are read only from the first page of a session. Redirects that strip the query string before Heap loads, or UTMs added to later pages, leave them empty.

## Users merged by mistake

`identify()` was called with a shared value (a placeholder, a company name, a test login) or a staff member impersonating customers was identified as them. Merges cannot be undone in Heap. Fix the code; contact support about the damaged profiles.

## One person counted as two

Each browser is a separate user until identified, and an identity cannot be changed. If you identified with one value and later another, Heap has two people.

## Heap and Google Analytics disagree

Heap says gaps of up to about 10% between tools are normal, and 5 to 15% against GA. Causes: Heap installed late in the body or through a tag manager (it misses quick bounces); GA splitting sessions at midnight; GA crediting direct visits to earlier paid campaigns. Install the snippet in `<head>`.

## Your own domain as a referrer

Heap says some self-referrals are expected. Common causes: a landing page without the snippet; a tab left open past the session timeout and used again without reloading; `resetIdentity()` called on a page logged-in users visit; and redirects or slow pages where the visitor moves on before Heap loads.
