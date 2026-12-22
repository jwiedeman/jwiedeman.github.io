---
title: Conversion events
summary: The complete list of chartbeat() event methods for the Conversion add-on, by category, with which ones Chartbeat requires.
status: proven
checked: 2026-12-22
sources:
  - url: https://docs.chartbeat.com/cbp/feature-integrations/conversion/conversion-events
    quotes:
      - "Below is a list of the event methods you can pass to the chartbeat() function"
      - "You should fire a Chartbeat event from the same category on every page in a single conversion flow."
      - "trackPaywallShown A user was shown a paywall Required"
      - "trackPaywallStart A user started a subscription process Optional"
      - "trackPaywallComplete A user completed a subscription transaction Required"
      - "trackRegistrationShown A user viewed a registration screen Required"
      - "trackNewsletterSignupShown A user was shown a newsletter signup option Required"
      - "trackUnsubscribeShown A user visited an unsubscribe page Optional"
      - "trackOfferShown A user was shown an offer Optional"
      - "trackSurveyShown A user was shown a survey Optional"
      - "Account Creations Track user profile activity"
      - "trackUserProfileComplete A user completed editing to their profile Required"
      - "trackDownloadComplete A download has completed Required"
      - "trackDonationShown An option to donate was shown Optional"
      - "Track payment activity on your site (other than payment for a subscription)."
      - "trackSearchComplete A user performed a search Required"
      - "trackSaveComplete A user saved an item for future retrieval Required"
      - "Set a path different from the one sent by your standard configuration (not recommended)"
      - "Optional event parameters are not currently surfaced in any Chartbeat product."
  - url: https://docs.chartbeat.com/cbp/feature-integrations/conversion/integration-qa-steps-conversion
    quotes:
      - "Events with Shown or Complete in their name should only be fired once per conversion flow but those with Start or Cancel may be called multiple times if needed."
      - "Add the debug parameter set to true for an event method to print the event configuration to the console."
  - url: https://docs.chartbeat.com/cbp/api/conversion-api/getting-started-with-our-conversion-api
    quotes:
      - "only provides Last Touch attribution for event categories that include a Shown event"
      - "For categories that do not include a Shown event, all conversions have a null attribution path"
---

Call each as `chartbeat('<method>', {optional parameters})` once [subscriptions.js](doc:chartbeat/setup/track-events) has loaded. Use events from one category throughout a flow.[^1] **Bold** marks the ones Chartbeat requires.

| Category[^1] | Shown | Start | Complete | Cancel |
|---|---|---|---|---|
| Subscriptions | **`trackPaywallShown`** | `trackPaywallStart` | **`trackPaywallComplete`** | `trackPaywallCancel` |
| Registrations | **`trackRegistrationShown`** | `trackRegistrationStart` | **`trackRegistrationComplete`** | `trackRegistrationCancel` |
| Newsletter signups | **`trackNewsletterSignupShown`** | `trackNewsletterSignupStart` | **`trackNewsletterSignupComplete`** | `trackNewsletterSignupCancel` |
| Unsubscribes | `trackUnsubscribeShown` | `trackUnsubscribeStart` | **`trackUnsubscribeComplete`** | `trackUnsubscribeCancel` |
| Offers | `trackOfferShown` | `trackOfferStart` | **`trackOfferComplete`** | `trackOfferCancel` |
| Surveys | `trackSurveyShown` | `trackSurveyStart` | **`trackSurveyComplete`** | `trackSurveyCancel` |
| Account creations | `trackUserProfileShown` | `trackUserProfileStart` | **`trackUserProfileComplete`** | `trackUserProfileCancel` |
| Downloads | none | `trackDownloadStart` | **`trackDownloadComplete`** | `trackDownloadCancel` |
| Donations | `trackDonationShown` | `trackDonationStart` | **`trackDonationComplete`** | `trackDonationCancel` |
| Payments (not subscriptions) | none | `trackPaymentStart` | **`trackPaymentComplete`** | `trackPaymentCancel` |
| Searches | none | none | **`trackSearchComplete`** | none |
| Saves | none | none | **`trackSaveComplete`** | none |

"Account creations" is Chartbeat's heading, but the events describe someone editing a profile.[^1] Use the registration events for new accounts.

Downloads, payments, searches and saves have no Shown event, so the Conversion API cannot credit them to an article. It returns only a total.[^3] For the other categories, send Shown even where it is optional.

## Parameters

| Parameter | Type | Meaning[^1] |
|---|---|---|
| `eventLabel` | string | A label, such as the subscription package |
| `eventValue` | number | A value, such as the price |
| `pathOverride` | string | A different page path. Chartbeat advises against it |

All three are optional, and Chartbeat does not show them in any product.[^1] They do help when testing: add `debug: true` to a call and the event is printed to the console once the ping is sent.[^2]

Fire Shown and Complete once per flow. Start and Cancel may repeat.[^2]
