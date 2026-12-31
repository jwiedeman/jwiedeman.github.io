---
title: Common problems
summary: "Why Plausible shows no data, misses your own visits, drops server events, loses UTM tags or shows lower numbers than Google Analytics, with the fix for each."
status: proven
checked: 2026-12-22
sources:
  - url: https://plausible.io/docs/troubleshoot-integration
    quotes:
      - "Purge your cache after adding or changing the snippet."
      - "The Plausible script automatically disables itself on localhost."
      - "If it does, add plausible.io to the allowed domains list."
      - "Multiple snippets may cause stats to be counted twice."
      - "Check your active Shields rules to make sure none of them are excluding the visits you expect to see."
      - "init also has to run in the browser, not during server-side rendering"
      - "If you see x-plausible-dropped: 1, your event reached Plausible but was not recorded"
      - "The plugin doesn't track logged-in users by default, administrators included."
      - "A 10-20% difference between the two is normal, and in some cases larger gaps are expected."
      - "The testing tool does not affect your tracking. If real visits are being recorded correctly, you can safely ignore any error or warning the tool shows."
      - "Plausible is blocked far less than GA4, but not by zero."
      - "usually because X-Forwarded-For carries a server IP instead of the visitor's"
      - "There are no delays with data in Plausible."
      - "look for a request from plausible.io starting with pa-"
  - url: https://plausible.io/docs/change-domain-name
    quotes:
      - "After 72 hours, the old domain is cleared from our database and any new traffic sent with the old domain will be rejected."
      - "Update the site domain in your plugin settings"
      - "Update the snippet's data-domain attribute value"
      - "The snippet on your website contains the word plausible.init. This is also the case when you're using our official Google Tag Manager template. No action required"
      - "API requests made after a domain change with the old domain will fail."
  - url: https://plausible.io/docs/bot-traffic-filtering
    quotes:
      - "some VPN and iCloud Private Relay IP addresses fall within ranges we classify as data center infrastructure"
      - "Our script doesn't send pageviews or events from browsers that report being controlled by automation tools such as Selenium or Playwright."
  - url: https://plausible.io/docs/custom-event-goals
    quotes:
      - "character for character including capitalisation"
      - "If you created a goal called Button+Click instead of Button Click, nothing will be counted."
      - "Webflow and some other site builders replace = with - when saving CSS class names."
  - url: https://plausible.io/docs/top-referrers
    quotes:
      - "A session stays active for 30 minutes after the last pageview."
      - "Another device on the same network visited the site recently"
      - "the redirect must keep the query string"
      - "When visitors briefly leave to pay on an external gateway and come back, the gateway doesn't show up as a source"
  - url: https://plausible.io/docs/metrics-definitions
    quotes:
      - "If a person visits from multiple devices or on multiple days, they are counted as separate visitors."
  - url: https://plausible.io/docs/google-tag-manager-integration
    quotes:
      - "Make sure the container is published, not only saved, and that the initialization tag uses the All Pages trigger."
      - "Then check that the script ID matches the one in your Plausible site settings."
  - url: https://plausible.io/docs/proxy/introduction
    quotes:
      - "typically between 5% and 25% depending on your audience"
      - "This bypasses most blockers"
  - url: https://plausible.io/docs/excluding-localstorage
    quotes:
      - "While the flag is set, the Plausible script doesn't send any pageviews or events from that browser."
  - url: https://plausible.io/docs/script-extensions
    quotes:
      - "Enables tracking on localhost for dev environments"
order: 1
---

## Find out where it stops

When Plausible shows no data, waiting does not help, because it processes data without delay.[^1] Open your site with the browser's **Network** tab showing and reload:

| You see | Meaning |
|---|---|
| No request for `pa-….js` | The script is not on the page, or something blocks it |
| The script loads, but no request to `/api/event` | The script is ignoring you: `localhost`,[^1] a `plausible_ignore` flag,[^9] or an automated browser[^3] |
| A request to `/api/event` whose response has `x-plausible-dropped: 1` | Plausible received the event and filtered it out: Shields or the bot filter[^1] |
| A request without that header | Neither filter dropped it. Check that you are looking at the right site and date |

Plausible's own installation check can fail while tracking works. If visits are arriving, ignore it.[^1]

## No data at all

| Cause | Fix |
|---|---|
| An old cached copy of the page is served | Clear the site and CDN cache[^1] |
| Testing on `localhost`[^1] | Set `captureOnLocalhost: true`[^10] |
| Content Security Policy blocks `plausible.io`[^1] | [Allow it](doc:plausible/setup/install#content-security-policy) |
| Your consent tool blocks the script | [Exempt it](doc:plausible/setup/consent#dont-let-your-banner-block-it) |
| The npm package's `init` runs on the server | Call it in the browser[^1] |
| A Shields rule, above all a hostname allow list that lacks this hostname | Check the lists[^1] |
| Google Tag Manager container saved but not published, a trigger other than All Pages, or the wrong script ID | Correct it and publish[^7] |

## Data stopped after a domain change

Changing the site's domain in Plausible starts a 72-hour overlap. After that, anything still sending the old name is rejected. The current snippet and Tag Manager template follow the change by themselves. The WordPress plugin, the npm package and old snippets with `data-domain` need the new name entered, and Stats API calls with the old one fail at once.[^2]

## Everything counts twice

There are two Plausible snippets on the page, for example one in the theme and one in Tag Manager. Keep one.[^1]

## Your own visits don't show

The usual causes are an ad blocker, a VPN, your IP in Shields, or the WordPress plugin, which skips everyone who is logged in.[^1] Test in a private window with extensions and VPN off.

## Some visitors are missing

Ad blockers cost 5 to 25 percent of visitors by Plausible's estimate, and a [proxy](doc:plausible/setup/server-side#proxy-the-script) gets past most of them.[^8] Some VPN and iCloud Private Relay addresses sit in data-center ranges and are filtered as bots, which a proxy does not change. Browsers that report being automated, as with Playwright or Selenium, send nothing, so your end-to-end tests cannot check Plausible this way.[^3]

## Custom events don't appear

- **No goal exists for the event**, or its name differs. The match is exact, capitals included. The class `Button+Click` sends `Button Click`, so the goal needs the space.[^4]
- **The site builder rewrote the class.** Webflow and others turn `=` into `-`. [Use a double dash](doc:plausible/setup/track-events#custom-events-without-code).[^4]

## Events API returns 202 but nothing is recorded

The API answers 202 even when it drops an event, usually because the request carried your server's IP.[^1] See [debug a dropped event](doc:plausible/setup/server-side#debug-a-dropped-event).

## UTM tags or referrer missing

Plausible takes the source only from the first page view of a visit, and a visit stays open for 30 minutes. If you opened the site earlier, or another device on your network did, a tagged link shows nothing new. Test from a phone on mobile data. On live campaigns, check that no redirect drops the query string.[^5]

The same rule keeps payment providers from appearing as sources after a checkout, as long as the buyer is back within 30 minutes.[^5]

## Lower numbers than Google Analytics

Plausible calls a difference of 10 to 20 percent normal, and larger gaps possible.[^1] The two filter bots differently, are blocked by different people and define a visitor differently. Compare trends, not totals.

## Unique visitors look too high for a month

A visitor is unique within one day on one device.[^6] A person who comes on ten days is ten visitors in a monthly total. That is how the cookieless model works, not a fault.
