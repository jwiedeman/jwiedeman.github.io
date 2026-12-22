---
title: Common problems
summary: "Why Fathom shows no visits, only the homepage, pages twice, too few people or numbers that differ from Google Analytics, with the fix for each."
status: proven
checked: 2026-12-22
sources:
  - url: https://usefathom.com/docs/troubleshooting/not-working
    quotes:
      - "search for script.js, there should be at least one result, and it should look like the script code with a data-site value that matches your site's Site ID"
      - "This is the most common error, so if you use WordPress, check this out first. WPRocket and SiteGround Optimizer, for example, break our script until you add it to their exclusion list."
      - "You may have misconfigured allowed domains in your site settings. Misspellings, missing a www., etc."
      - "Does your site use a CSP (Content Security Policy)?"
      - "Do you have a browser extension that's blocking Fathom?"
      - "If you use a cache, purge it and check Fathom again."
      - "Are you excluding yourself?"
  - url: https://cdn.usefathom.com/script.js
    quotes:
      - 'isTrackingEnabled:function(){return!0===trackingEnabled()}'
      - 'if(!fathomIsBlocked&&!prerender&&!honorDNT&&!isExcludedDomain&&isAllowedDomain)return!0'
      - 'fathomScript.getAttribute("data-excluded-domains")'
      - 'fathomScript.getAttribute("data-allowed-domains")'
  - url: https://usefathom.com/docs/troubleshooting/canonicals
    quotes:
      - "This typically happens if you've only added our embed script to your homepage"
      - "when you have a canonical meta tag present on every page, telling analytics and search engines that every page on your site is the homepage"
      - "then use data-canonical="
  - url: https://usefathom.com/docs/troubleshooting/duplicate-pathnames
    quotes:
      - "Pick a convention, redirect the other"
      - "Letter case matters too, so /Page and /page are recorded separately."
      - "The exceptions are action, name, pagename, tab and via, which we keep on the pathname, so https://example.com/page?tab=pricing shows up as its own row."
      - "By default, Fathom strips query strings from page URLs"
      - "Historical rows will remain as they were recorded."
  - url: https://usefathom.com/docs/features/bot-detection
    quotes:
      - "We identify traffic originating from known datacenter and hosting provider IP ranges"
      - "You can turn it off if a reverse proxy or custom tracking domain is marking real visitors as bots."
      - "Look for the bot icon in the toolbar"
      - "Set Bot blocking to Disabled."
      - "Hits we already blocked stay in the bot count."
  - url: https://usefathom.com/docs/start/dashboard
    quotes:
      - "If someone stays on a page longer than 5 minutes, they'll drop out of the realtime count."
  - url: https://usefathom.com/docs/troubleshooting/differences
    quotes:
      - "Ad-blockers block some analytics, as do some browsers."
      - "Each analytics platform deals with bots and crawlers differently"
      - "Fathom resets uniques each day as a matter of privacy"
  - url: https://usefathom.com/docs/start/measurement
    quotes:
      - "Fathom uses a 24-hour session window. If a visitor views one page in the morning, leaves, and returns to view another page in the afternoon, the morning visit is no longer a bounce"
      - "We stop the clock when the browser tab is hidden."
      - "the referrer from their first pageview is carried across every subsequent pageview and event in that session"
      - "A visitor who comes to your site on Monday and returns on Tuesday is counted as two separate visitors, one per day."
  - url: https://usefathom.com/data
    quotes:
      - "That ping reports elapsed time, capped at 30 minutes. Delivery is best-effort"
  - url: https://usefathom.com/docs/troubleshooting/locked
    quotes:
      - "Unpaid invoices and unresolved plan overages can restrict access to your account."
order: 1
---

## No visits at all

First view the page source and search for `script.js`. It should be there with your own Site ID in `data-site`.[^1] Then open the browser console on your site and run `fathom.isTrackingEnabled()`, a function in the script that Fathom does not document.[^2] What you get narrows it down:

| Result | Likely cause |
|---|---|
| An error saying `fathom` is not defined | The script did not load: a blocking extension, a [Content Security Policy](doc:fathom-analytics/setup/install#content-security-policy), or a consent tool holding it back |
| `false` | This browser is excluded: you [opted out](doc:fathom-analytics/setup/consent#exclude-your-own-visits), or it sends Do Not Track and the tag honors it. An old tag may also list domains in `data-allowed-domains` or `data-excluded-domains`, which the script still obeys[^2] |
| `true` | The script is ready to send. Look at the Site ID, a security policy that [blocks images](doc:fathom-analytics/setup/install#content-security-policy), and the causes below |

If it is `true` and still nothing arrives:

- **On WordPress,** suspect a caching or minifying plugin first. Fathom calls this the most common fault and names WP Rocket and SiteGround Optimizer.[^1] [Exclude the script](doc:fathom-analytics/setup/install#keep-optimizers-away-from-it) and purge the cache.
- **Check the allowed domains** in the site's **Firewall** tab. A typo or a missing `www.` drops everything.[^1]
- **Check that your own IP address is not blocked** there.

## Only the homepage shows

Either the script is only on the homepage, or every page has a canonical tag that points to the homepage.[^3] Fathom records the canonical address, so all views land on `/`. Correct the tags, because [search engines read them too](doc:concepts/seo/canonical-issues#mistakes-that-lose-pages). Adding `data-canonical="false"` to the script only hides the fault from Fathom.

## The same page appears twice

Fathom treats `/page`, `/page/` and `/Page` as different pages. It drops most query parameters but keeps `action`, `name`, `pagename`, `tab` and `via`, so `/page?tab=pricing` is a row of its own.[^4] Redirect to one form. Old rows are not merged.[^4] With [Multi domains](doc:fathom-analytics/setup/cross-domain) on, `www` and `http` versions are separate rows as well.

## Real visitors are missing

Fathom drops visits from data center addresses as bots. If a reverse proxy sits in front of the tracking, real people can be caught.[^5] The bot icon in the dashboard toolbar shows how many requests were blocked and why. If most are "datacenter IP" and your real traffic is low, set **Bot blocking** to **Disabled** in the site's settings. Hits already blocked do not come back.[^5]

A visitor also leaves the **Realtime** count after five minutes on one page,[^6] so a site with long articles always looks quieter there than it is.

## Single-page app counts only the first page

The script needs `data-spa`. If it counts too many views instead, see [script options](doc:fathom-analytics/setup/install#script-options).

## Test data or junk events in the reports

Allow only your live domains in the firewall, then clean up the past with a [data removal](doc:fathom-analytics/admin/data-retention#remove-unwanted-visits). Misspelled events cannot be renamed; you can only [block the name](doc:fathom-analytics/setup/track-events#choose-names-carefully).

## Dashboard locked

The cause is an unpaid invoice or usage above the plan.[^10] Visits are still being collected. [Plans](doc:fathom-analytics/admin/plans#going-over) explains how to unlock it and why not to wait.

## Numbers differ from Google Analytics

They will not match, for reasons you cannot configure away:

| Metric | What Fathom does |
|---|---|
| Visitors over a week or month | Counts a person again each day,[^8] so the total is higher than a tool that uses cookies would give |
| Bounce rate | Uses a whole day as one visit. Coming back in the afternoon cancels the morning's bounce,[^8] which lowers the rate |
| Time | Counts only while the tab is visible,[^8] stops at 30 minutes a page, and depends on a last message that may not arrive[^9] |
| Source | Credits the day's first source with every page and event of that visit[^8] |

Ad blockers treat the two tools differently, and so do their bot filters.[^7] Before you compare, check that both are on the same pages for the same dates. After that, compare the trend and not the totals.
