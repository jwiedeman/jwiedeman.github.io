---
title: Common problems
summary: "Clicky faults as symptom, cause and fix, from no visitors and a stopped tracker to odd unique counts, missing goals and heatmaps, your own visits, and numbers lower than another tool's."
status: proven
checked: 2026-12-22
sources:
  - url: https://clicky.com/help/faq/tracking/no-visitors
    quotes:
      - "99% of the time, one of these things is the cause of no traffic being logged"
      - "search for \"getclicky\" to verify the code and the correct site ID is in there"
      - "If your site sets this header to \"same-origin\" or \"no-referrer\", then our domain validation system will fail and discard the traffic."
      - "script-src 'self' *.getclicky.com clicky.com"
      - "Your theme likely does not have the \"WP footer\" hook"
      - "grab a fresh copy of the tracking code"
  - url: https://clicky.com/help/faq/tips/different/domain-validation
    quotes:
      - "must be entered in the \"additional domains\" field"
  - url: https://clicky.com/help/faq/tips/different/your-traffic
    quotes:
      - "Clicky uses cookies to automatically ignore your own visits to your own website when you login to Clicky."
  - url: https://clicky.com/help/faq/account/traffic-limits
    quotes:
      - "You will receive an email at this time"
      - "tracking is automatically disabled for all of your websites until either 1) the month ends, or 2) you upgrade your account"
  - url: https://clicky.com/help/faq/tracking/uniques
    quotes:
      - "our default settings use no tracking cookies"
  - url: https://clicky.com/help/faq/features/visitors/uniques
    quotes:
      - "it will not be accurate because some uniques may be counted more than one time"
  - url: https://clicky.com/help/faq/tips/third-party-cookies
    quotes:
      - "Visit your user homepage to reset the cookies (they may have expired)."
      - "it must be disabled on clicky.com as well as all of your websites that have Clicky installed"
      - "\"Secure\" cookies can only be set on websites running https://."
      - "handles all of this for you automatically, without cookies"
  - url: https://clicky.com/blog/chrome-firefox-browser-extension
    quotes:
      - "the pageview won't be logged no matter what, even with proxy tracking!"
  - url: https://clicky.com/help/faq/features/goals/no-worky/normal
    quotes:
      - "the problem is almost always caused by incorrect URL patterns entered into the goal form!"
      - "exactly as they appear in your Clicky reports"
  - url: https://clicky.com/help/faq/features/goals/no-worky/manual
    quotes:
      - "will not flag is as completed unless the visitor has passed through the funnel"
  - url: https://clicky.com/help/faq/features/goals/js
    quotes:
      - "This variable must be defined in your HTML before the standard tracking code."
      - "after (and only after) the page has fully loaded"
  - url: https://clicky.com/help/faq/features/heatmaps/no-data
    quotes:
      - "waited at least an hour for the changes to take effect"
      - "We only log heatmap data for a random 50% of your visitors by default"
      - "We also only log heatmap data for desktop visitors"
      - "with visitor privacy enabled (default), the random sampling is done per page view"
      - "The option to set them up still appears with any account level, but they won't work unless your account has access to heatmaps."
      - "These old libraries overwrite core Javascript functionality"
  - url: https://clicky.com/help/faq/tips/different/page-titles
    quotes:
      - "will get updated on our end once every random ~100 views"
      - "some visitors may use translation plugins in their browser"
      - "in Spy, you will always see current page titles"
  - url: https://clicky.com/help/faq/features/campaigns/no-worky
    quotes:
      - "Clicky only logs campaigns for the first page view of a visitor session"
      - "Static (pre-defined) campaigns override dynamic (UTM) campaign parameters"
  - url: https://clicky.com/help/custom
    quotes:
      - "we only process UTM campaign variables if utm_campaign is specifically declared"
  - url: https://clicky.com/help/faq/features/visitors/bots
    quotes:
      - "typically the majority of that difference is bots"
      - "Enabling this option will allow you to verify if that is the cause or not."
      - "We do not recommend enabling this option except for the reason listed in the above paragraph."
  - url: https://clicky.com/help/track-adblock-visitors
    quotes:
      - "Approximately 20% of people use adblockers, which also block trackers."
  - url: https://clicky.com/help/faq/features/heatmaps/setup
    quotes:
      - "Clicky won't log heatmap data until you tell us about site's width and alignment. You can do this in your site preferences"
  - url: https://clicky.com/help/faq/common/storage
    quotes:
      - "this process takes between 6 and 24 hours"
      - "which typically takes another 1-2 hours"
order: 1
---

## No visitors are logged

First rule out yourself: Clicky ignores your own visits in the browser where you log in,[^3] so test in a private window. Then work through this list, which Clicky says covers 99% of cases:[^1]

| Cause | Fix |
|---|---|
| Code missing or wrong site ID on the live site | View source and search for `getclicky`. With a tag manager, filter the Network tab instead |
| Domain in site preferences has a typo, or the site runs on another domain | Correct it, or enter the other one under **additional domains**[^2] |
| Your site sends `Referrer-Policy: same-origin` or `no-referrer` | Use `origin-when-cross-origin`. [Install](doc:clicky/setup/install#3-check-it) has the Cloudflare setting that causes this |
| Content security policy | Allow `clicky.com` and `*.getclicky.com`. Old code with inline site IDs should be replaced with a fresh copy |
| The WordPress plugin is active but the theme lacks its footer hook | Add `<?php wp_footer(); ?>` before `</body>` in `footer.php` |

## Tracking stopped mid-month

The account passed its hard monthly limit. Tracking is off for every site until the month ends or you upgrade. The warning email went out earlier, at the soft limit.[^4] See [Plans](doc:clicky/admin/plans#how-the-traffic-limit-works).

## Unique and returning visitors look wrong

Two separate causes:

- With default visitor privacy there is no tracking cookie, so uniques are estimated.[^5] If accuracy matters more, [change the setting or flag consenting visitors](doc:clicky/setup/consent).
- Uniques are counted by the day. A total for a longer range adds the days up, so someone who came on five days can count five times.[^6] No setting changes this.

## Your own visits are logged, or the on-site widget is missing

Both rely on third-party cookies set when you open your Clicky homepage. Open it again to renew them, turn off your browser's tracking protection for clicky.com and for your own sites, and make sure your site uses HTTPS.[^7] Clicky's browser extension does both jobs without cookies, and works with proxy tracking too.[^8]

## A goal is not recorded

- **URL goal.** The pattern is almost always wrong. Copy the address exactly as it appears in your Clicky reports, including the domain if the report shows one.[^9]
- **`clicky_custom.goal`.** It must come before the tracking code.[^11]
- **`clicky.goal()`.** It works only after the page has fully loaded.[^11]
- **Goal with a funnel.** Calling it from code does nothing unless the visitor went through the funnel.[^10]

## Heatmaps are empty

Nothing is recorded until you enter the site's width and alignment in site preferences.[^18] Wait at least an hour after that. Then check that you are on Pro Plus or higher, since the setup screen appears on every plan but records only there. Heatmaps cover desktop visitors only, and only a random half of their page views with the default settings, so a small or mostly mobile site may collect nothing on a given day. The old Prototype and MooTools libraries also break them.[^12]

## A campaign is missing

Clicky reads campaign tags on the first page view of a session only, and a campaign predefined in Clicky overrides them.[^14] A link without `utm_campaign` is not counted as a campaign at all.[^15]

## Page titles are out of date or in another language

Each URL keeps one title, refreshed at random about every 100 views. If that view came from someone using a browser translator, the translated title is stored until the next refresh. Spy always shows the current title.[^13]

## Numbers are lower than another tool's

Clicky says that when it reports far fewer visitors than another tool, most of the difference is usually bots, which it filters out. To see whether that explains your gap, turn on bot logging in site preferences for a while. Clicky advises against leaving it on.[^16]

If you are comparing with server logs, ad blockers are the other suspect. Clicky puts them at about 20% of people,[^17] and offers a [reverse proxy](doc:clicky/setup/install#track-visitors-with-ad-blockers) for it.

## Reports stopped updating with a "database maintenance" message

A data purge is running on the server that holds your site. New data resumes after 6 to 24 hours, and the backlog takes 1 to 2 more.[^19]
