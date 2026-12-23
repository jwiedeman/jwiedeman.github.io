---
title: Lucky Orange and Lucky Orange Classic
summary: Lucky Orange dates from about 2010; the current product replaced Lucky Orange Classic with a new script and the LO API; Classic accounts still exist, and vendor documents disagree on whether old _loq code keeps working.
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
      - "What you knew as Polls in Lucky Orange Classic can now be found as Surveys in Lucky Orange."
      - "Lucky Orange now combines Live Visitors and Recordings into one view in the Visitors section."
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
---

Lucky Orange is a rebuilt product with a new API.[^1] The older one is now called **Lucky Orange Classic**. Classic accounts still exist and have their own prices.[^9]

Brian Gruber started Lucky Orange around 2010, according to a November 2012 profile in The Pitch, a Kansas City newspaper.[^13] The Shopify app dates from July 8, 2014.[^14] We found no launch date for the rebuilt product. Its server package was first published on March 19, 2021.[^10]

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

## Moving old code

The two scripts can run on the same page while you test. Each tracks separately, and their methods end up on one `LO` object.[^2] Remove the Classic script when you finish.

Do not count on old `_loq` calls carrying over. The developer guide says Classic tags become events and Classic custom data identifies the visitor.[^2] The help center says neither moves over: custom data code must be rewritten[^7] and tags set up again as events.[^8] Replace the calls, and treat any that still work as luck.
