---
title: Conversions, downloads and custom tags
summary: Statcounter has no custom events; it records downloads and exit links automatically, measures conversion rate against one goal URL per project, and lets you attach up to five custom tags per page view.
status: reviewed
checked: 2026-12-16
sources:
  - https://statcounter.com/support/track-conversion-rate/
  - https://statcounter.com/support/faq/256-how-can-i-track-downloads/
  - https://statcounter.com/support/faq/276-how-do-i-use-custom-tags/
  - https://statcounter.com/support/utm-campaign-tracking/
  - https://statcounter.com/pricing/
order: 2
---

## Downloads and exit links

Clicks on links to files and links leaving your site are recorded by the standard code, with no extra setup. Place the code just before `</body>` for the most reliable download tracking.

## Conversion goal

Conversion tracking is a Premium feature. A goal is a URL that means success:

- a thank-you or confirmation page,
- a file such as a PDF price list, or
- an exit link, for example to a third-party booking engine.

To set it, open the project, choose **Pages** in the left sidebar, click **Set Conversion Goal**, enter the URL and click **Set Goal**. A **Conversion Rate** column then shows, for each landing page, the share of visitors who reached the goal. If every row shows 0%, the goal URL does not match what visitors load.

Statcounter's guide describes a single goal URL per project and no revenue value, so it cannot replace ecommerce tracking.

## Custom tags

Tags attach your own labels to a page view, for example a member type. Add this before the standard Statcounter code:

```js
var _statcounter = _statcounter || [];
_statcounter.push({"tags": {"userType": "member", "category": "media"}});
```

Up to five tags per page; names and values up to 30 characters each; push once per page. Tags appear as a column in the activity reports, as filters, and in a Custom Tag report. Statcounter's own example uses a user name as a tag value, but that puts personal data in your log; prefer a type or category. The sample follows Statcounter's documentation (the first line, which makes sure the array exists, is our addition); we did not run it.

## Campaigns

UTM parameters on your links are read into Statcounter's campaign reports. Google Ads can be connected to analyze paid traffic and watch for click fraud on Premium.
