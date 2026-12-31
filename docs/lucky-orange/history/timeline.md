---
title: "Lucky Orange Classic and the current version"
summary: "Lucky Orange Classic is the older version of Lucky Orange, replaced by a rebuilt product with a new script and API. How to tell which one you have, what changed, and what to rewrite when you move."
status: proven
checked: 2026-12-22
sources:
  - url: https://developers.luckyorange.com/
    quotes:
      - "The developer API has been completely overhauled to be more consistent, powerful, and easier to use."
      - "the new browser library offers various backwards compatible functionality"
  - url: https://developers.luckyorange.com/moving-from-classic
    quotes:
      - "The latest version of browser library can be used alongside the classic version. Both versions will track independently"
      - "their LO API methods will be merged together on a single object"
      - "those tags will automatically be tracked as events using the new version"
      - "that custom data will now automatically be used to identify the active visitor profile"
  - url: https://help-preview.luckyorange.com/article/463-moving-from-classic-what-s-new-in-lucky-orange
    quotes:
      - "is only available in the current version of Lucky Orange"
      - "Events (formerly Behavior Tags)"
      - "What you knew as Polls in Lucky Orange Classic can now be found as Surveys in Lucky Orange."
      - "Lucky Orange now combines Live Visitors and Recordings into one view in the Visitors section."
      - "Lucky Orange has a new feature that offers page-level analytics: Page Insights."
      - "A new accompaniment to Surveys in Lucky Orange is Announcements."
      - "Visitor Profiles are a new feature in Lucky Orange that isn't available in Lucky Orange Classic."
  - url: https://help.luckyorange.com/article/126-tagging-with-javascript
    quotes:
      - '_loq.push(["tag", customTag, star, overwrite] );'
  - url: https://help.luckyorange.com/article/41-passing-in-custom-user-data
    quotes:
      - "window._loq.push(['custom', customData])"
  - url: https://help.luckyorange.com/article/140-preventing-transmission-of-sensitive-data
    quotes:
      - "Lucky Orange takes an opt-in approach to dealing with recording keystroke data."
      - "Add the lo_sensitive class to any text elements that are considered sensitive."
      - "adding the window.__lo_disable_dynamic_mode = true; variable before the Lucky Orange code"
  - url: https://help-preview.luckyorange.com/article/360-moving-from-classic-how-to-pass-in-custom-user-data
    quotes:
      - "your previous code for custom user data used in Lucky Orange Classic won’t automatically move over"
      - "The code used to pass in custom user data in the new Lucky Orange app will need to be updated to continue passing in the data."
  - url: https://help-preview.luckyorange.com/article/331-get-to-know-events-the-new-behavior-tags
    quotes:
      - "the previously set behavior tags won’t automatically carry over. You will need to set up new Events."
  - url: https://help-preview.luckyorange.com/article/364-how-much-does-lucky-orange-cost
    quotes:
      - "Customers on Lucky Orange Classic have different pricing tiers."
  - url: https://registry.npmjs.org/@luckyorange/server
    quotes:
      - '"created":"2021-03-19T14:33:18.696Z"'
  - url: https://developers.luckyorange.com/libraries/browser
    quotes:
      - "https://tools.luckyorange.com/core/lo.js?site-id=YOUR-SITE-ID"
      - "window.LOQ = window.LOQ || []"
      - "LO.events.track('Account Created', { acceptedTerms: true })"
      - "LO.visitor.identify('test-user-123'"
  - url: https://developers.luckyorange.com/libraries/browser/privacy-tools
    quotes:
      - "lo-sensitive losensitive"
      - "Keystrokes (input and textarea)"
  - url: https://www.thepitchkc.com/lucky-orange-takes-realtime-web-analytics-to-new-levels/
    quotes:
      - "November 14, 2012"
      - "Two years ago, he launched Lucky Orange."
  - url: https://apps.shopify.com/lucky-orange
    quotes:
      - "Launched July 8, 2014"
  - url: https://help-preview.luckyorange.com/article/333-need-help-in-the-app-use-the-life-raft
    quotes:
      - "Revert to Lucky Orange Classic"
      - "Last updated on November 5, 2021"
  - url: https://help-preview.luckyorange.com/article/437-data-storage-retention-faq
    quotes:
      - "Lucky Orange Classic plans have different storage tiers than customers on the current version of Lucky Orange."
      - "Select Subscriptions and Payments to see storage tiers"
---

Lucky Orange Classic is the older version of Lucky Orange. The current product is a rebuild with a new API,[^1] and Classic accounts keep their own prices and storage tiers.[^9][^16]

The help center still answers questions about Classic accounts, and we found no closing date there. If you are starting now, use the [current product](doc:lucky-orange).

## Which one do you have

| Look at | Classic | Current |
|---|---|---|
| Code on your site | `_loq` calls[^4] | The `lo.js` script from `tools.luckyorange.com`, `LOQ` calls[^11] |
| Billing page | Your name → **Subscriptions and Payments**[^16] | [[fact:lucky-orange#billing_path]] |
| Menu | Polls, behavior tags | Surveys, events[^3] |

A site can have both, because the two scripts run side by side.[^2] `_loq` calls alone do not prove Classic: they may be left over from before a move, so look for `lo.js` first. In November 2021 the new app's help menu, a life raft icon, offered **Revert to Lucky Orange Classic**.[^15] The article still says so, but we have not checked whether the option is still in the app.

## Where they come from

Brian Gruber started Lucky Orange around 2010, according to a November 2012 profile in The Pitch, a Kansas City newspaper.[^13] The Shopify app dates from July 8, 2014.[^14] We found no launch date for the rebuilt product. Its server package was first published on March 19, 2021,[^10] and by November 2021 the help center described the new app.[^15]

The two have separate help centers with similar addresses, which is an easy way to follow the wrong instructions. Articles at help.luckyorange.com describe Classic;[^4] those at help-preview.luckyorange.com describe the current product.[^3]

## What changed

| Classic | Current |
|---|---|
| `window._loq` queue[^4] | `window.LOQ` queue and the `LO` object[^11] |
| `_loq.push(['tag', name])` behavior tags[^4] | `LO.events.track(name, data)` [events](doc:lucky-orange/setup/track-events)[^11] |
| `_loq.push(['custom', {...}])` custom data[^5] | `LO.visitor.identify(id, {...})` and [visitor profiles](doc:lucky-orange/setup/user-id)[^11] |
| `lo_sensitive` class[^6] | `lo-sensitive` or `losensitive`[^12] |
| Keystrokes can be recorded in fields you opt in[^6] | Keystrokes are never recorded[^12] |
| Polls | Surveys[^3] |
| Live Visitors and Recordings apart | One Visitors section[^3] |

Classic can also turn off dynamic recording for one page with `window.__lo_disable_dynamic_mode = true`.[^6] We found no equivalent in the current documentation.

The class name matters most. A page that hides content with the underscore version, `lo_sensitive`, needs the hyphenated one added, because the current documentation does not list the old name. Do that before you switch scripts.

Some parts are new in the current product: visitor profiles, which gather every session of one visitor, the Discovery AI assistant, announcements, and Page Insights, which gives figures for a single page.[^3]

## Moving old code

The two scripts can run on the same page while you test. Each tracks separately, and their methods end up on one `LO` object.[^2] Remove the Classic script when you finish.

Do not count on old `_loq` calls carrying over. The developer guide says Classic tags become events and Classic custom data identifies the visitor.[^2] The help center says neither moves over: custom data code must be rewritten[^7] and tags set up again as events.[^8] Replace the calls, and treat any that still work as luck.
