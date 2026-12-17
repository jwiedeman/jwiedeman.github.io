---
title: Squarespace
summary: A hosted website builder with templates, blogging and a built-in store. You design in the browser and Squarespace runs everything else.
status: reviewed
checked: 2026-12-16
sources:
  - https://support.squarespace.com/hc/en-us/articles/205815928-Ways-to-add-custom-code-to-your-site
  - https://support.squarespace.com/hc/en-us/articles/205815908-Customize-parts-of-your-site-with-code-injection
  - https://support.squarespace.com/hc/en-us/articles/115000253288-Ajax-loading-in-version-7-0
  - https://support.squarespace.com/hc/en-us/articles/205815608-Connect-Google-Analytics-to-your-site
---

Squarespace hosts the site, the templates, the store and the checkout. You pay monthly and edit in the browser. You never see a server, and you cannot run code on one.

It suits small businesses, portfolios and modest stores that want a finished design without a developer. Choose something else if you need server-side code, scripts inside checkout, or the freedom to move the site to another host.

## Two versions

Every site is on version 7.0 or 7.1, and advice for one is often wrong for the other.

| | 7.0 | 7.1 |
|---|---|---|
| Page loads | Some template families load pages with Ajax | Full page load every time |
| Index pages | Yes. Injected code does not run on them | No |
| Developer Platform (template files) | Yes, on Core, Plus and Advanced | No |

Many guides say 7.1 loads pages with Ajax and needs a `mercury:load` listener for analytics. Squarespace's documentation says the reverse: 7.1 has no Ajax loading. It is a 7.0 feature that you can usually [turn off](doc:squarespace/setup/add-scripts#page-loads).

## What you can and cannot change

- **Scripts:** site-wide, per page and on order pages, on [[fact:squarespace#code_plans]]. See [add scripts and tags](doc:squarespace/setup/add-scripts).
- **CSS:** the CSS editor is on every plan.
- **Checkout:** no custom code on any plan.
- **Server-side code:** none. Browser requests from your code to Squarespace's APIs are refused as cross-origin.

## Built-in analytics

Squarespace Analytics records visits, sources and sales without setup. It leaves out your own logged-in visits. When visitors decline cookies, it counts each page they open as a new visitor, so its totals run high next to [Google Analytics](doc:squarespace/with/google-analytics).
