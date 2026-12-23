---
title: Common problems
summary: GoSquared faults as symptom, cause and fix, from visitors not appearing and a locked dashboard to doubled visitors across subdomains, missing events and numbers that differ from Google Analytics.
status: proven
checked: 2026-12-22
sources:
  - url: https://www.gosquared.com/support/articles/64123764-troubleshooting-visitors-not-appearing
    quotes:
      - "Some Internet Browser Extensions and AdBlockers can prevent the GoSquared Snippet from rendering."
      - "Examples of AdBlockers include Ghostery, AdBlock, AdGuard and uBlock."
  - url: https://www.gosquared.com/support/articles/8158364706-getting-started-with-gosquared-analytics
    quotes:
      - "if the Snippet is not correctly installed into your site, or the wrong project token has been used"
  - url: https://www.gosquared.com/support/articles/1353564-block-visitor-ips-and-bots
    quotes:
      - "Automatic bot blocking is turned on by default for all new GoSquared accounts."
      - "Search engine crawlers (e.g. GoogleBot)"
      - "We maintain a list of known spam referrers"
      - "Only the GoSquared site owner can turn on automatic bot blocking."
      - "head to Settings > Current Project > Blocked"
      - "GoSquared uses the industry standard CIDR notation to specify a range of IP addresses."
      - "Click 'Ignore' in the top right of the widget."
      - "Any tracked data from a 'localhost' environment is automatically blocked"
  - url: https://www.gosquared.com/support/articles/532634735-profiles-projects-pageviews
    quotes:
      - "If you exceed your limits, you will lose access to your Dashboard. You can wait until your limit refreshes at your next billing cycle, or level-up to the next tier."
  - url: https://www.gosquared.com/support/articles/1150906-i-can-t-see-my-dashboard
    quotes:
      - "AdBlock applications in your browser can prevent your dashboard from showing correctly."
      - "Another common fix is to clear your Cache & Cookies."
  - url: https://www.gosquared.com/support/articles/1604615-tracking-multiple-sites
    quotes:
      - "If you accidentally put the wrong code on one of your websites, remove it as quickly as you can as we cannot reset the data for you."
      - "is the user who must add new websites"
  - url: https://www.gosquared.com/support/articles/1111439-using-gosquared-on-subdomains
    quotes:
      - "By default, GoSquared will set a new tracking cookie on each subdomain that a visitor visits"
  - url: https://www.gosquared.com/support/articles/2966596-the-information-gosquared-collects
    quotes:
      - "the visitor will appear as a new visitor on every pageview they make"
  - url: https://www.gosquared.com/docs/javascript-tracking-code/track-events/
    quotes:
      - "Above this limit, events with new names will be ignored."
  - url: https://www.gosquared.com/support/articles/478214721-optimising-tracking-for-single-page-applications
    quotes:
      - "there is no page refresh when a user navigates to another page"
  - url: https://www.gosquared.com/support/articles/930050-why-is-my-gosquared-analytics-data-different-to-google-analytics
    quotes:
      - "a small signal is sent to GoSquared at regular intervals to inform GoSquared that the visitor is still online"
      - "This number shows how many people currently have a page of your website open at this moment in time."
      - "Content blockers and ad blockers block different tools depending on how they're categorised"
      - "installed on different pages to the GoSquared JavaScript Snippet"
      - "Concurrent visitors in GoSquared are not comparable to \"Total Visitors\" or \"Total Users\" in other tools"
  - url: https://www.gosquared.com/support/articles/2171527-engagement-trends-
    quotes:
      - "we only class a visitor as having bounced if they have spent less than a minute of engaged time on the page"
order: 1
---

## Visitors do not appear

| Cause | Fix |
|---|---|
| Your ad blocker or privacy extension blocks the script[^1] | Test with it off |
| Snippet missing, or the wrong project token[^2] | Search the page source for `_gs` and compare the token |
| You are testing on `localhost`[^3] | Add `_gs('set', 'trackLocal', true)` while testing |
| Your own IP address is blocked in the project[^3] | Check **Settings → Current Project → Blocked** |
| Content security policy blocks the script | Allow the hosts listed in [Install](doc:gosquared/setup/install#content-security-policy) |

## The dashboard is locked or blank

**Locked:** the account has used its monthly pageview quota. Access returns at the next billing cycle, or when the owner upgrades.[^4] A colleague can also be locked out of a project they added under their own login, since new sites must come from the person who has the subscription.[^6]

**Blank or broken:** an ad blocker can break GoSquared's own pages. Turn it off for gosquared.com, then clear the cache and cookies.[^5]

## Other sites' pages and sources appear

Another website has your project's code. Remove it quickly, because GoSquared will not reset the data.[^6]

## Every visitor looks new, or is counted twice

- **Subdomains** each get their own cookie[^7] unless you [set `cookieDomain`](doc:gosquared/setup/cross-domain) on all of them.
- **Blocked cookies.** If a blocker stops the cookies but not the script, that visitor is new on every single page view.[^8]

## Your own visits or bots inflate the numbers

Open **Settings → Current Project → Blocked**.[^3]

- **Office traffic:** add your IP address, or a range in CIDR notation.
- **One visitor:** click them in the Now dashboard's Visitors widget and choose **Ignore**.
- **Bots:** check that **Automatically block bots** is on. New accounts start with it on; older ones may not, and only the owner can switch it. It covers search engine crawlers and known referral spam, so other bots still need blocking by address.

## A new event never shows up

The project may already have 1,000 event names, after which new ones are ignored.[^9] Look for names built from values, such as `Viewed product 1234`.

## Single-page app shows one page per visit

There is no page load for the tracker to notice.[^10] [Turn off automatic page views](doc:gosquared/setup/install#single-page-apps) and call `_gs('track')` on each route change.

## Numbers differ from Google Analytics

Check first that both tools are on the same pages. Then compare like with like.[^11]

- **Time on site** comes from a signal sent while the page is open, so it can be longer than an estimate based on hits.[^11]
- **The live number** is people with a page open now, not users over a period.[^11]
- **Bounce rate** counts visitors with less than a minute of engaged time, not visitors who saw one page.[^12]
- **Blockers** differ. A list may block one tool and not the other.[^11]
