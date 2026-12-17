---
title: Conversion events
summary: The complete list of chartbeat() event methods for the Conversion add-on, by category, with which ones Chartbeat requires.
status: reviewed
checked: 2026-12-16
sources:
  - https://docs.chartbeat.com/cbp/feature-integrations/conversion/conversion-events
---

Each category is a flow. Fire its required events at minimum; the optional ones add steps to the funnel. All are called as `chartbeat('<method>', {optional parameters})` once [subscriptions.js](doc:chartbeat/setup/track-events) is loaded.

| Category | Shown | Start | Complete | Cancel |
|---|---|---|---|---|
| Subscriptions | `trackPaywallShown` (required) | `trackPaywallStart` | `trackPaywallComplete` (required) | `trackPaywallCancel` |
| Registrations | `trackRegistrationShown` (required) | `trackRegistrationStart` | `trackRegistrationComplete` (required) | `trackRegistrationCancel` |
| Newsletter signups | `trackNewsletterSignupShown` (required) | `trackNewsletterSignupStart` | `trackNewsletterSignupComplete` (required) | `trackNewsletterSignupCancel` |
| Unsubscribes | `trackUnsubscribeShown` | `trackUnsubscribeStart` | `trackUnsubscribeComplete` (required) | `trackUnsubscribeCancel` |
| Offers | `trackOfferShown` | `trackOfferStart` | `trackOfferComplete` (required) | `trackOfferCancel` |
| Surveys | `trackSurveyShown` | `trackSurveyStart` | `trackSurveyComplete` (required) | `trackSurveyCancel` |
| Profile edits | `trackUserProfileShown` | `trackUserProfileStart` | `trackUserProfileComplete` (required) | `trackUserProfileCancel` |
| Downloads | | `trackDownloadStart` | `trackDownloadComplete` (required) | `trackDownloadCancel` |
| Donations | `trackDonationShown` | `trackDonationStart` | `trackDonationComplete` (required) | `trackDonationCancel` |
| Payments (not subscriptions) | | `trackPaymentStart` | `trackPaymentComplete` (required) | `trackPaymentCancel` |
| Searches | | | `trackSearchComplete` (required) | |
| Saves | | | `trackSaveComplete` (required) | |

Optional parameters on every event: `eventLabel` (string), `eventValue` (number) and `pathOverride` (string).

Pageviews, engaged time, scroll depth, clicks on internal links and referrers are collected automatically by `chartbeat.js` and need no events. Video uses a separate script, `chartbeat_video.js`, and player integrations.
