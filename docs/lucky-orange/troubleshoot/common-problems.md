---
title: Common problems
summary: Why Lucky Orange shows no data, fewer visitors than analytics, "No Data" in a recording, blank checkouts and iframes, or a sudden stop, and what to do about each.
status: proven
checked: 2026-12-22
sources:
  - url: https://help-preview.luckyorange.com/article/284-how-to-check-if-lucky-orange-was-installed-correctly
    quotes:
      - "Click the Check Tracking Code Status button below the tracking code."
  - url: https://developers.luckyorange.com/libraries/browser/content-security-policy
    quotes:
      - "it will be important to whitelist the Lucky Orange tracking script in order for features like recordings, chat, and the heatmap tool to function properly"
      - "You can check for errors in the console of the tracked site"
  - url: https://help-preview.luckyorange.com/article/340-how-to-require-visitor-consent-prior-to-tracking
    quotes:
      - "visitor recordings will only be initiated once consent has been obtained"
  - url: https://help-preview.luckyorange.com/article/264-how-to-block-an-ip-address-including-your-own-from-being-tracked
    quotes:
      - "If you block your own IP address, you won’t be able to see your chat icon, away form, surveys, or other communication features."
      - "Next, click Blocked Visitors"
  - url: https://help-preview.luckyorange.com/article/364-how-much-does-lucky-orange-cost
    quotes:
      - "you will stop tracking visitors and will be unable to display surveys and announcements or use live chat"
      - "Remains inactive on the website for 15 minutes"
  - url: https://help-preview.luckyorange.com/article/275-faq-why-some-visitors-aren-t-tracked
    quotes:
      - "The Lucky Orange script ignores known bots as much as possible."
      - "The visitor disabled JavaScript from loading in the browser."
      - "They had some sort of add-on installed that blocked tracking."
      - "The browser was too old to work with Lucky Orange."
      - "The visitor blocked themself from being tracked."
      - "Blocking a visitor prevents Lucky Orange from tracking their behavior"
  - url: https://developers.luckyorange.com/libraries/browser/privacy-tools
    quotes:
      - 'Lucky Orange honors the browser "Do Not Track" setting'
  - url: https://help-preview.luckyorange.com/article/448-faq-what-does-no-data-mean-in-a-session-recording
    quotes:
      - "Our tracking code loads in multiple stages called modules."
      - "If a visitor navigates to a different page before all of the Lucky Orange modules load, the engagement for that initial page won’t be available."
      - "some events that were logged in the initial stages of their visit will be available in the visitor’s timeline"
  - url: https://help-preview.luckyorange.com/article/443-shopifys-checkout-page-policy
    quotes:
      - "the Session Recording will show a blank screen, notifying you that the customer has entered the checkout"
      - "The Session Recording will resume once that visitor has left the checkout page"
      - "allow them to view visitors’ visitors' Session Recordings of their checkout page"
  - url: https://help-preview.luckyorange.com/article/288-how-to-track-iframe-content
    quotes:
      - "Typically our system will automatically detect that you are using an iFrame that can be tracked."
      - "Session Recordings: You’ll see a gray box with a broken webpage icon."
      - "Forms, including HubSpot forms on a non-HubSpot site"
      - "you can add your tracking code to the backend of the iFrame. If you don’t have access to the iFrame code, you won’t be able to track the iFrame."
      - "another separate Session Recording for their iFrame-specific engagement"
  - url: https://help-preview.luckyorange.com/article/407-why-do-asterisks-show-in-session-recordings
    quotes:
      - "our system replaced all visitor keystroke data with asterisks before any data was collected by Lucky Orange"
      - "this feature can’t be disabled"
  - url: https://developers.luckyorange.com/libraries/browser
    quotes:
      - "If you do not use the ready callback or $internal.ready() functions, you are likely to see errors such as \"LO is not defined\""
      - "you can turn on debug logging by setting a debug key in localStorage"
order: 1
---

## No data at all

| Cause | Fix |
|---|---|
| Script missing | Click the code icon, then **Check Tracking Code Status**[^1] |
| Content Security Policy blocks it | Look for errors in the browser console and add the [CSP entries](doc:lucky-orange/setup/install#3-content-security-policy)[^2] |
| **Require Consent** is on and nothing reports consent | Nothing is recorded until your code does.[^3] Add the [consent call](doc:lucky-orange/setup/consent#record-only-after-consent) |
| You blocked your own IP address | You are not tracked and see no chat or surveys. Check **Settings → Blocked Visitors**[^4] |
| Your test browser sends Do Not Track, or has a tracking blocker | Neither is recorded.[^6][^7] Test in another browser |
| Session allowance used up | See the next section |

If none of these fits, turn on [debug logging](doc:lucky-orange/setup/install#4-check-it) and watch the console.[^12]

## Tracking, chat and surveys stopped together

Check the plan first. When the sessions for the 30-day cycle are used up, all three stop at once.[^5] Upgrade, or wait for the reset. [Limits](doc:lucky-orange/reference/limits#when-the-allowance-runs-out) explains automatic upgrades.

## Fewer visitors than your analytics tool

Lucky Orange does not track people who opted out, are blocked, use a tracking blocker, have JavaScript off, use a very old browser or are known bots.[^6] It also skips anyone with Do Not Track on.[^7]

Compare visitors, not sessions. Lucky Orange ends a session after [[fact:lucky-orange#session_timeout]] of inactivity,[^5] so its session count is not comparable with a tool that waits longer.

## A recording says "No Data"

The visitor left the page before the script had finished loading. It loads in stages, and the recording needs the later ones. A quick bounce, a bot or a slow page will do it, and only that first page is lost. Some early events may still show in the timeline.[^8]

If it happens often, look at how late the script loads. A tag manager or a consent tool that delays it makes this worse.

## Shopify checkout is blank

Shopify keeps apps out of the checkout page, so the recording goes blank there and picks up again afterwards. Checkout events still appear in the timeline. On Shopify Plus, checkout recordings do work.[^9]

## Gray box with a broken-page icon

That is an iframe from another site, such as a review widget, a social feed or an embedded form. Lucky Orange cannot see inside it. An iframe whose code you control is usually detected and recorded without extra work. If it is not, you can add the script inside it, but that produces a separate recording that is not joined to the main one.[^10]

## Asterisks in typed fields

Expected, and permanent. Keystrokes are [never recorded](doc:lucky-orange/setup/masking#always-hidden).[^11]

## "LO is not defined"

Your code ran before the script loaded.[^12] Wrap the call in both `ready` steps, as in [Track events](doc:lucky-orange/setup/track-events#send-from-code).
