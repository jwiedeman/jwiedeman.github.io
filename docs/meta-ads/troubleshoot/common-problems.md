---
title: Common problems
summary: "Fixes for common Meta Pixel, Conversions API and lead ad faults: no events, double counting, rejected server events, low match quality and lead ads terms of service not accepted."
status: proven
checked: 2026-12-22
sources:
  - url: https://developers.facebook.com/documentation/meta-pixel/support/meta-ads-data-advisor
    quotes:
      - "Your ad blocker disabled, so the extension can detect Pixels and events on your website."
      - "The side panel shows what Pixels were found on the webpage and whether they have loaded successfully."
      - "for Google Chrome and Microsoft Edge"
  - url: https://developers.facebook.com/docs/marketing-api/conversions-api/using-the-api/
    quotes:
      - "Your Pixel &gt; Test Events"
      - "If any `event_time` in `data` is greater than 7 days in the past, we return an error for the entire request and process no events."
      - "It should be sent as a Unix timestamp in seconds"
      - "Events sent with `test_event_code` are not dropped."
      - "You need to remove it when sending your production payload."
  - url: https://developers.facebook.com/docs/meta-pixel/get-started/
    quotes:
      - "If you do not see it, wait a few minutes and refresh the page."
  - url: https://developers.facebook.com/docs/meta-pixel/implementation/gdpr/
    quotes:
      - "You need to call revoke on every page."
  - url: https://developers.facebook.com/docs/meta-pixel/advanced/
    quotes:
      - "you should allow JavaScript to load from `https://connect.facebook.net`"
      - "could produce over-firing or unexpected behavior"
      - "Statistical modeling may be used"
  - url: https://developers.facebook.com/docs/marketing-api/conversions-api/deduplicate-pixel-and-server-events/
    quotes:
      - "We determine if events are identical based on their **ID** and **name**."
  - url: https://developers.facebook.com/ads/blog/post/2017/05/29/tagging-a-single-page-application-facebook-pixel/
    quotes:
      - "such as history.pushState, Facebook Pixel fires a PageView event"
  - url: https://developers.facebook.com/documentation/ads-commerce/conversions-api/parameters
    quotes:
      - "Website events shared using the Conversions API require the"
      - "while non-web events **require only**"
  - url: https://developers.facebook.com/docs/marketing-api/conversions-api/parameters/customer-information-parameters/
    quotes:
      - "Our systems are designed to not accept customer information that is unhashed Contact Information"
      - "Phone numbers must include a country code to be used for matching"
      - "Always provide the real IP address to ensure accurate event reporting."
  - url: https://developers.facebook.com/docs/marketing-api/conversions-api/best-practices/
    quotes:
      - "An event is considered invalid if it only includes customer information parameters that consist of one of the following combinations"
      - "You cannot use unmatched events for attribution or ad delivery optimization, but you can still use them for basic measurement."
  - url: https://developers.facebook.com/docs/marketing-api/conversions-api/verifying-setup/
    quotes:
      - "You can click on Event Match Quality score to view additional details and recommendations"
  - url: https://www.adviso.ca/en/blog/evolution-aggregated-measurement-meta
    quotes:
      - "you no longer need to prioritize conversion events on your domain name"
  - url: https://support.chatarchitect.com/books/meta-business-portfolio-setup/page/about-system-users-in-meta-business-suite
    quotes:
      - "Regular system users can only access the assets they have permission for."
  - url: https://developers.facebook.com/docs/marketing-api/system-users/install-apps-and-generate-tokens
    quotes:
      - "the token cannot be used again after the revocation"
      - "An expiring system user token is valid for 60 days"
  - url: https://leadsync.me/blog/facebook-lead-ads-errors/
    quotes:
      - 'the Facebook Page running the ad has never accepted Meta''s Lead Generation Terms. The ad account, billing and form are fine'
      - 'it is the partner''s Page that has to accept'
      - 'For partnership ads, you can''t run lead ads until the promoted Facebook Page accepts Facebook''s Lead Generation Terms of Service." (#1892291)'
      - '(#1815089, also seen as #1892181)'
      - 'Lead Ad Terms of Service." (#1892234)'
      - 'a Page admin accepts the terms once for that Page, then you republish'
  - url: https://help.plai.io/article/error-cant-run-leads-ads
    quotes:
      - 'Go to facebook.com/ads/leadgen/tos'
      - 'Select the correct facebook page from the dropdown at the top of the page'
      - 'the terms must be accepted per page, not per user'
order: 1
---

Start with Meta Ads Data Advisor in Chrome or Edge[^1] for browser events and **Test events** ([[fact:meta-ads#test_events_path]])[^2] for server events. Turn your ad blocker off first, or the extension sees nothing.[^1]

## No pixel events

| Cause | Check |
|---|---|
| Code not on the page, or blocked | Look for `fbevents.js` in the browser's Network tab, with ad blockers off |
| Wrong dataset ID | Compare the ID in `fbq('init')` with Events Manager |
| Consent never granted | Look for `fbq('consent', 'revoke')` with no `grant` after acceptance. The hold is set again on every page,[^4] so the grant must be too |
| Content Security Policy | The console shows blocked requests. Scripts must be allowed from `connect.facebook.net`.[^5] See [the full list](doc:meta-ads/setup/install#content-security-policy) |
| Waiting | Meta says to wait a few minutes and refresh[^3] |

## Events counted twice

1. **Two installs.** A platform integration plus pasted code, or a tag manager plus a theme setting. Data Advisor lists the pixels it finds on the page.[^1] Remove one install.
2. **Browser and server without matching IDs.** Both the event ID and the event name must be the same.[^6] See [deduplication](doc:meta-ads/setup/deduplication).
3. **Page views in a single-page app.** The pixel sends its own `PageView` when the address changes.[^7] [Remove yours](doc:meta-ads/setup/track-events#single-page-apps).
4. **Thank-you page reloaded.** [Send `Purchase` once per order](doc:concepts/tracking/duplicate-events#send-each-order-once), keyed on the order number.
5. **Two pixels initialized.** Each receives every `track` call, which Meta warns can over-fire.[^5] Use [`trackSingle`](doc:meta-ads/setup/install#two-pixels-on-one-page) if only one should get it.

## Conversions API request rejected

| Symptom | Cause | Fix |
|---|---|---|
| Whole batch fails | One `event_time` older than [[fact:meta-ads#capi_max_age]][^2] | Send promptly. `event_time` is Unix time in seconds,[^2] not milliseconds |
| Website event rejected | Missing `event_source_url`, `client_user_agent` or `action_source`[^8] | Add them |
| Contact details refused | Sent unhashed[^9] | Lowercase and trim, then SHA-256 |
| Event invalid although it has customer data | The details are too broad, such as only a name and gender[^10] | Add [a stronger identifier](doc:meta-ads/setup/match-quality#combinations-meta-rejects) |
| Authentication or permission error | Token revoked, or a 60-day token that ran out;[^14] or its system user has no access to this dataset[^13] | Generate a new one from the right dataset, at [[fact:meta-ads#capi_token_path]] |

Remove `test_event_code` before going live, as Meta asks. Events sent with it are not dropped,[^2] so test purchases can end up in your reports.

## "Lead ads terms of service not accepted"

The Facebook Page that runs the lead ad has not accepted Meta's Lead Generation Terms. The ad account, billing and form are not the cause.[^15] We found no Meta page that explains this error, so the fix comes from two companies that build ad tools, LeadSync[^15] and Plai:[^16]

1. Sign in to Facebook as an admin of the Page.[^15]
2. Open `facebook.com/ads/leadgen/tos`, choose the Page and accept.[^16]
3. Publish the ad again.[^15]

Repeat it for each Page. Plai's article also says once that the terms are accepted per ad account, which contradicts its own steps and LeadSync. For a partnership ad, the partner's Page must accept, not yours.[^15] The message comes with reference numbers such as #1815089, #1892181 and #1892234, or #1892291 for partnership ads.[^15] If the error stays, check that you accepted for the Page selected in the ad, which may not be the first one in the list.

## Low Event Match Quality

The server sends too few identifiers, or the wrong ones. Common faults: your server's IP sent instead of the visitor's; `fbc` missing because a redirect dropped `fbclid`; phone numbers without a country code, which cannot be matched.[^9] Click the score in Events Manager for its recommendations.[^11]

## Meta reports more or fewer sales than your shop

- Meta counts view-through conversions within its own [attribution windows](doc:meta-ads/use/attribution); your shop counts orders.
- Some results are modeled, above all for iPhone visitors.[^5]
- Events blocked by ad blockers or refused consent never arrive. The Conversions API recovers some of those lost to blockers.
- Unmatched events can be counted, but cannot be credited to ads.[^10]

## Ranking eight events, verifying for AEM

Old guides ask for this. It has not been needed since 2023, according to the agency Adviso;[^12] see [domain verification](doc:meta-ads/setup/domain-verification).
