---
title: Limits and sampling
summary: Hotjar caps recorded sessions per site per day and samples evenly above the cap, drops sessions under 30 seconds by default, and keeps recordings and heatmaps for 365 days.
status: reviewed
checked: 2026-12-16
sources:
  - https://help.hotjar.com/hc/en-us/articles/36820043374865
  - https://help.hotjar.com/hc/en-us/articles/36819990504593
  - https://help.hotjar.com/hc/en-us/articles/36819991204881
  - https://help.hotjar.com/hc/en-us/articles/36819991007505
  - https://help.hotjar.com/hc/en-us/articles/36819965075473
  - https://help.hotjar.com/hc/en-us/articles/36820006120721
  - https://help.hotjar.com/hc/en-us/articles/36819988791313
  - https://script.hotjar.com/modules.3b00393d397cfe9dd0bd.js
order: 1
---

Most of the limiting happens in the visitor's browser. The script receives a recording rate for the site, picks at random whether each new session is in the sample, and records nothing if it is not. Hotjar's server can also refuse a session part-way, and the script then stops sending. With `?hjDebug=1` on the address, the console shows which happened: `Included in session/CC sample? false`, `Session was rate limited` or `Session became too large`.

## Sampling

Each site has a daily session allowance that comes from the plan and covers recordings and heatmaps together. Hotjar measures traffic over a moving 24-hour window and, if traffic is higher than the allowance, records an even share of sessions across the whole day. With an allowance of 500 and 1,000 eligible sessions a day, roughly every other session is kept.

- The **traffic coverage** widget, top right in Hotjar, shows allowance divided by potential traffic. It ignores targeting rules, so it can overstate what you actually record.
- If you target capture to certain pages or events, sampling draws from the qualifying sessions only, and lets more of them in.
- For the first 7 days after installing, Hotjar is still estimating your traffic, so parts of the day can be missed.
- When an allowance is used up before its reset date, no new recordings or heatmap data arrive until it resets.
- Surveys are not sampled. They have a monthly response allowance that resets on the first of the month.

## Sessions

| Rule | Value |
|---|---|
| Session ends after inactivity, or after leaving and not returning | [[fact:hotjar#session_timeout]] |
| Longest session | [[fact:hotjar#session_max]] |
| Sessions shorter than 30 seconds | Dropped by default. Change it in **Session targeting & tracking** |
| Sessions with no click, scroll, key press or input change | Dropped |
| Pages over plain HTTP | Not recorded |

## Events and attributes

| Item | Limit |
|---|---|
| Event name | 250 characters |
| Distinct event names per site | 10,000 searchable |
| Distinct events per session usable in filters | 50 |
| User attribute names per site | 100 |
| Attribute name, text value | 50, 200 characters |
| Email address as an attribute | Only under the reserved name `email`; other text attributes holding one are rejected |
| Date attribute | ISO 8601 text, for example from `toISOString()` |

## Data retention

| Data | Kept |
|---|---|
| Recordings, heatmaps, Recent Team Activity | [[fact:hotjar#retention]], on every plan |
| Survey responses | Until you delete them |
| Highlights | Until you delete them or the recording they come from |
| Engage interview video and audio | 2 years |
| User attributes, identified users | Deleted after 365 days without a visit |
| User attributes, anonymous users | Deleted after 3 months |

Heatmaps are built on demand from recordings, so deleting recordings removes their data from heatmaps too. [Deleting data](doc:hotjar/admin/delete-data) explains the deletion process.
