---
title: Moving to Contentsquare
summary: Hotjar accounts get a 30-day Contentsquare trial and then switch automatically unless the Account Owner opts out; Hotjar data stays read-only for 12 months, then is deleted.
status: reviewed
checked: 2026-12-16
sources:
  - https://help.hotjar.com/hc/en-us/articles/46691014447761
  - https://help.hotjar.com/hc/en-us/articles/49355437604497
  - https://help.hotjar.com/hc/en-us/articles/52397279979281
  - https://help.hotjar.com/hc/en-us/articles/36819964438545
  - https://contentsquare.com/hotjar/
order: 5
---

Contentsquare began moving Hotjar accounts onto its own platform in groups from [[fact:hotjar#move_start]]. Each account is told by email and in Hotjar when its turn comes. Some larger accounts are handled by an account team instead.

## The 30 days

- A Contentsquare account on the Growth plan is created for you, with each Hotjar site as a project. Everyone on the Hotjar team can sign in with their Hotjar login and must accept Contentsquare's terms the first time.
- Your existing tracking code feeds both products. You install nothing.
- The two run side by side and do not sync. Sites added in Hotjar during this time do not appear in Contentsquare.
- You cannot change the Contentsquare plan during the trial.

## If nobody opts out

At the end of the 30 days the switch is final, even if nobody signed in to Contentsquare:

- Hotjar stops collecting and becomes read-only for [[fact:hotjar#read_only_period]], then the account and its data are deleted.
- Recordings, heatmaps, funnels and dashboards do **not** move. [Export](https://help.hotjar.com/hc/en-us/articles/36820033667729) what you need before the read-only period ends.
- Surveys and their responses do move.
- Do not delete the Hotjar account. Tracking in Contentsquare depends on it.
- Billing moves to Contentsquare on your existing renewal date. The price may rise; the email states the new price, a first-year loyalty discount, and a fixed sampling rate.

## If the Account Owner opts out

Only the Account Owner can, before the deadline, from **Learn more** in Hotjar. Hotjar then carries on as before and the Contentsquare account and its data are deleted. The opt-out can be reversed only by asking Contentsquare support.

## What changes on your site

| Area | What happens |
|---|---|
| Script and CSP | The tag loads from `t.cs.hotjar.io` and sends to `*.hotjar.io`. Add `https://*.hotjar.io` to `script-src`, `script-src-elem`, `connect-src` and `img-src` if you set them. Contentsquare's zoning tool also needs `https://app.contentsquare.com` in the script policy |
| Cookies and consent | `cs*` cookies arrive alongside `_hj*`. Contentsquare does not read your consent tool's existing setup; add the new cookies yourself |
| Masking | Suppression settings and `data-hj-suppress` carry over |
| Keystrokes | Never recorded in Contentsquare, even on fields you allowed |
| Sampling | Contentsquare samples evenly across the month instead of per day. If traffic spikes and the monthly quota runs out, collection and replays stop until the next cycle |
| Short sessions | Sessions under 30 seconds are recorded and count against the quota; the setting to drop them does not exist |
| IP blocking | Does not carry over; set it again in Contentsquare |
| Targeting | URL rules carry over; event-based rules do not |
| Integrations | Reconnect them. Webhooks, Zapier, Trello, Asana, Linear and some recording-link features have no Contentsquare equivalent |
