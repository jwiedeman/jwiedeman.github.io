---
title: Lucky Orange and Lucky Orange Classic
summary: The current Lucky Orange replaced Lucky Orange Classic with a new script, the LO API and renamed features; Classic accounts still run, and the new script reads some Classic calls.
status: reviewed
checked: 2026-12-16
sources:
  - https://developers.luckyorange.com/
  - https://developers.luckyorange.com/moving-from-classic
  - https://help-preview.luckyorange.com/article/463-moving-from-classic-what-s-new-in-lucky-orange
  - https://help.luckyorange.com/article/126-tagging-with-javascript
  - https://help.luckyorange.com/article/41-passing-in-custom-user-data
  - https://help.luckyorange.com/article/140-preventing-transmission-of-sensitive-data
---

Lucky Orange's developer documentation, whose core pages date from around 2021, describes a completely rebuilt product and API. The older product is now called **Lucky Orange Classic**. Classic accounts still exist, with their own prices, storage tiers and help center at help.luckyorange.com; the current product's help is published at help-preview.luckyorange.com. We could not confirm a founding date from a Lucky Orange source.

## What changed

| Classic | Current |
|---|---|
| `window._loq` queue | `window.LOQ` queue and the `LO` object |
| `_loq.push(['tag', name])` behavior tags | `LO.events.track(name, data)` events; key events show in lists |
| `_loq.push(['custom', {...}])` custom data | `LO.visitor.identify(id, {...})` and visitor profiles |
| `lo_sensitive` class | `lo-sensitive` or `losensitive` |
| `window.__lo_disable_dynamic_mode = true` | Not documented for the current script |
| Polls | Surveys, plus Announcements |
| Live Visitors and Recordings tabs | One Visitors section with a live toggle |
| IP addresses shown | IP addresses hashed unless you turn on display and storage |

## Running both

The current script can run alongside Classic for testing; each tracks separately, and their `LO` methods are merged onto one object. The current script also reads Classic behavior tags as events and Classic custom data as visitor identity, so old page code keeps working while you migrate. Remove the Classic script once you have moved, so visitors are not tracked twice.
