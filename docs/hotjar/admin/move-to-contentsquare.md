---
title: Moving to Contentsquare
summary: Hotjar accounts get 30 days with both products and then switch to Contentsquare unless the Account Owner opts out; Hotjar data stays read-only for 12 months, then is deleted.
status: proven
checked: 2026-12-22
sources:
  - url: https://contentsquare.com/hotjar/your-new-ai-powered-platform/
    quotes:
      - "It has been automatically created for you, and your Hotjar tracking code will start sending data into it."
      - "You have 30 days to explore Contentsquare alongside Hotjar."
      - "unless your Account Owner opts out by the deadline shown in the notification email"
      - "The first time you log in, you’ll be asked to accept the Contentsquare terms."
      - "Your Contentsquare Growth plan activates."
      - "Hotjar stops collecting new data."
      - "Your existing Hotjar sites become Contentsquare projects and remain included for 12 months."
      - "Your first Contentsquare charge is made on your next scheduled renewal date."
      - "Your Hotjar account and associated data are permanently deleted after the 12 months read-only period."
      - "Historical Hotjar analytics data does not move to Contentsquare."
      - "This includes data used for Heatmaps, Recordings, Funnels, Dashboards, and saved analyses."
  - url: https://wpwizards.com/advertising-marketing/hotjar-to-contentsquare/
    quotes:
      - "New sites created in Hotjar after the Contentsquare account is generated will not automatically appear in Contentsquare."
      - "Your Contentsquare plan cannot be changed during the evaluation period."
      - "existing surveys, feedback data, and related configurations transfer to Contentsquare when the migration is completed"
      - "Hotjar specifically warns that deleting the original account can interrupt Contentsquare tracking, even after the official switch."
      - "select Learn more from the migration notification, and follow the opt-out instructions"
      - "Your new Contentsquare account and its collected transition-period data will then be removed according to the applicable terms."
      - "data suppression rules, element masking, and certain anonymization settings are applied to the corresponding Contentsquare projects"
      - "existing Hotjar IP blocking settings do not transfer automatically"
      - "URL-based targeting rules transfer to Contentsquare."
      - "Event-based targeting rules do not automatically transfer."
      - "Contentsquare does not support Hotjar’s setting to exclude sessions shorter than 30 seconds."
      - "Sessions under 30 seconds can therefore count toward the analytics session allowance."
      - "These prices and session allowances are specific to one customer’s migration offer"
      - "In this example, the discounted annual subscription is approximately 5% more expensive, while the stated monthly session allowance is lower."
      - "The introductory loyalty discount is valid for one year"
      - "once the 30-day transition period ends without an opt-out, the migration becomes final"
      - "Hotjar uses dynamic sampling, while Contentsquare collects eligible analytics sessions at a 100% collection rate within plan limits."
  - url: https://www.responsly.com/blog/hotjar-surveys-alternative/
    quotes:
      - "the 30 days count from your own notification email, not from August 26"
      - "some accounts with complex setups are contacted by their account team instead"
      - "Contentsquare’s FAQ describes opting out as a way “to postpone your move”"
      - "Hotjar then goes read-only for 90 days and is deleted."
      - "The Contentsquare tag does not read your existing cookie banner or consent platform configuration"
      - "you will also need to allow https://*.hotjar.io, because during the move the tag loads from t.cs.hotjar.io"
      - "Zapier, webhooks, Trello, Asana, Linear, Kissmetrics"
      - "Supported ones have to be reconnected by hand"
      - "since August 26, 2026 existing accounts have been getting 30-day notices"
  - url: https://static.hotjar.com/c/hotjar-14.js?sv=6
    quotes:
      - 't.isCSQLite?"t.contentsquare.net":"static.hotjar.com"'
      - 'o.src="https://".concat(r,"/uxa/").concat(i,".js")'
      - 'n.lastIndexOf(".cs.hotjar.io")'
      - '0===i.indexOf("connect-src")'
  - url: https://docs.contentsquare.com/en/web/personal-data-handling/
    quotes:
      - "are never collected — they are replaced by bullets before the HTML is sent"
  - url: https://anry.io/blog/hotjar-alternatives
    quotes:
      - "export CSV or XLSX, up to 100,000 recordings per export"
      - "Hotjar can't export recordings as video files."
      - "Turn a recording into a highlight, then download the highlight. It works one recording at a time."
      - "Export recordings as a CSV list and heatmaps as JPG and CSV before the 12 months end."
  - url: https://docs.contentsquare.com/en/web/cookies/
    quotes:
      - "Stores technical user data"
      - "Stores session data"
  - url: https://humblytics.com/blog/hotjar-pricing
    quotes:
      - "When your session allowance limit is reached, new data won't be collected for the remainder of your billing cycle."
order: 5
---

Contentsquare is moving Hotjar accounts onto its own platform in groups. The first notices went out on [[fact:hotjar#move_start]]. Your 30 days count from your own notification email, and some complex accounts are handled by an account team instead.[^3]

Contentsquare's public page states the main terms.[^1] Its detailed FAQ blocks automated reading, so where this page relies on other people's accounts of that FAQ, the marker points to them. Check those points in your own notice.

## The 30 days

- A Contentsquare account is created for you, and your existing tracking code starts feeding it. Everyone signs in with their Hotjar login and accepts Contentsquare's terms the first time.[^1]
- Sites added in Hotjar during this time do not appear in Contentsquare, and you cannot change the Contentsquare plan yet.[^2]

## If nobody opts out

- The Contentsquare Growth plan starts, and Hotjar stops collecting. Hotjar is read-only for [[fact:hotjar#read_only_period]], then the account and its data are permanently deleted.[^1] At least one guide says 90 days;[^3] Contentsquare's page now says 12 months throughout, but export early.
- Recordings, heatmaps, funnels, dashboards and saved analyses do **not** move.[^1] Recordings export only as a CSV or XLSX list. To keep one as video, turn it into a highlight and download that, one recording at a time. Heatmaps export as JPG and CSV.[^6]
- Surveys and their responses do move.[^2]
- Your sites become projects and stay included for 12 months. After that the normal limits of the plan apply, which matters if you have many sites.[^1]
- The first Contentsquare charge falls on your next renewal date.[^1] In one published offer the price rose about 5% even after a one-year discount, for a smaller session allowance. That was one customer's offer, not a price list, and the allowances are not like for like: Contentsquare counts every session, where Hotjar sampled.[^2]
- Do not delete the old Hotjar account. Doing so can stop tracking in Contentsquare.[^2]

## If the Account Owner opts out

Only the Account Owner can do it, by the deadline in the email,[^1] through **Learn more** in Hotjar's migration notice. Hotjar carries on and the new Contentsquare account is removed. Once the 30 days end without an opt-out, the switch is final.[^2] Treat this as buying time: Contentsquare's FAQ reportedly calls it a way "to postpone your move".[^3]

## What changes on your site

| Area | What happens |
|---|---|
| Content Security Policy | Allow `https://*.hotjar.io`; the tag loads from `t.cs.hotjar.io` during the move.[^3] Hotjar's loader also fetches the new tag from `static.hotjar.com/uxa/`, and watches for blocked connections to `*.cs.hotjar.io`, so allow the wildcard in `connect-src` as well as `script-src`[^4] |
| Cookies and consent | Contentsquare's own cookies, such as `_cs_id` and `_cs_s`,[^7] arrive beside the `_hj*` ones. Its tag does not read your existing consent setup.[^3] Add them on day one, because collection starts then |
| Masking | Suppression settings and masked elements carry over[^2] |
| Form fields | Contentsquare never collects field values, so fields you had [allowed](doc:hotjar/setup/masking#reveal-an-input-field) go dark[^5] |
| Short sessions | The setting that drops sessions under 30 seconds does not exist, so they use up your allowance[^2] |
| Over the allowance | No new data is collected until the next billing cycle, as quoted from Contentsquare's help center.[^8] Hotjar sampled instead[^2] |
| IP blocking | Does not carry over[^2] |
| Targeting | URL rules carry over; event rules do not[^2] |
| Integrations | Reconnect them by hand. Webhooks, Zapier, Trello, Asana, Linear and Kissmetrics are not supported for moved accounts[^3] |
