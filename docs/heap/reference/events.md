---
title: Autocaptured events and properties
summary: The events Heap records on its own and the user, session and event properties attached to them on the web, with the data hierarchy that ties them together.
status: reviewed
checked: 2026-12-16
sources:
  - https://help.heap.io/hc/en-us/articles/37271985221137-Autocaptured-Data
  - https://help.heap.io/hc/en-us/articles/37271979566225-How-are-UTM-parameters-captured
order: 1
---

Heap's data is a hierarchy: **account → user → session → page view → event**. Properties of a level are passed down, so any event can be split by a session property such as landing page or UTM source.

## Events

| Event | Meaning |
|---|---|
| View page | A page view, including History API route changes |
| Click on | A click on any element |
| Change on | A change to an `input`, `textarea` or `select` |
| Submit on | A form submission, even if your validation then rejects it |
| Start Session | Beginning of a session |
| Session, Pageview | Built-in events offered in chart menus |
| Rage Click | Repeated clicks on one spot in a short time (paid plans) |

The defaults cannot be edited; copy one to change it.

## User properties (all platforms)

User ID (random), Identity, Email and Handle (if you send them), Date First Seen, Initial Location, Initial City, Initial Region, Initial Country, Initial Continent.

## User properties (web)

Initial Landing Page, Initial Landing Page Hash, Initial Landing Page Query, Initial Referrer, Initial UTM Source, Medium, Term, Content and Campaign, Initial Browser, Initial Browser Type, Initial Device Type, Initial Platform.

## Session properties

| Property | Holds |
|---|---|
| Session ID, User ID, Time | Identifiers and start time |
| Platform, Device Type | Operating system; mobile, tablet or desktop |
| Country, Region, City | From the IP address, via MaxMind |
| Source | Web, iOS or Android |
| Referrer, Full Referrer | Page that started the session, or `direct` |
| Landing Page, Landing Page Hash, Landing Page Query | First page of the session |
| Browser | Browser name |
| UTM Source, Medium, Term, Content, Campaign | From the landing page's query string only |
| AI Referral Source | ChatGPT, Claude, Perplexity and similar, by referrer domain |

## Event properties

| Property | Holds |
|---|---|
| Type | view page, click, submit or change |
| Time, Event ID, User ID, Session ID | |
| Target Text | Visible text of the element |
| Target Tag, Target ID, Target Class | The element |
| Href | Link destination for clicks on links |
| Hierarchy | Selector path to the element, cut to 1,024 characters |
| Domain, Path, Hash, Query, Title | The current page |
| Previous Page | Previous page in the session |

Mobile SDKs add device, carrier, app name and version properties; see Heap's [Autocaptured Data](https://help.heap.io/hc/en-us/articles/37271985221137-Autocaptured-Data) article.
