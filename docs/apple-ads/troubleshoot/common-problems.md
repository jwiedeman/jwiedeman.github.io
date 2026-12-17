---
title: Common problems
summary: Why Apple Ads attribution returns false or 404, why install counts differ from your MMP, and why an app or country is missing when you create a campaign.
status: reviewed
checked: 2026-12-16
sources:
  - https://developer.apple.com/documentation/adservices/aaattribution/attributiontoken()
  - https://developer.apple.com/documentation/iad
  - https://ads.apple.com/app-store/help/get-started/0052-solve-setup-and-access-issues
  - https://ads.apple.com/app-store/help/attribution/0027-mobile-measurement-providers
  - https://ads.apple.com/app-store/help/attribution/0028-measuring-ad-performance
order: 1
---

## AdServices returns `"attribution": false` for ad installs

| Cause | Fix |
|---|---|
| The ad group uses age or gender settings | Expected. Remove them if you need records |
| The install came more than 30 days after the tap, or more than a day after a view | Expected |
| The device runs iOS 14.2 or earlier | Not attributable |

## AdServices returns 404

The record is not ready, or the token is older than 24 hours. Retry every 5 seconds up to three times, and send the token to your server on first launch, not later.

## Every record has the same IDs

The device is in developer mode, and AdServices returns test data. Test on a device without developer mode.

## Apple Ads installs stopped completely, years ago

The app still uses the iAd framework's `requestAttributionDetails`, which has returned false or errors since February 7, 2023. Move to [AdServices](doc:apple-ads/setup/install).

## Apple Ads shows more installs than the MMP

Apple counts App Store downloads and redownloads within 30 days of a tap or a day of a view; MMPs count first opens and let the last click from any network win. See [attribution windows](doc:apple-ads/use/attribution).

## Both Apple Ads and another network claim an install

AdServices does not know about other networks. AdAttributionKit does, and Apple treats it as the official last click. See [AdAttributionKit](doc:apple-ads/setup/adattributionkit).

## The app is missing when creating a campaign

| Cause | Fix |
|---|---|
| Your Apple Account is not linked to the app's App Store Connect account | Link it with an Admin, Legal, App Manager or Marketing role |
| The app is new | Wait up to 24 hours |
| Agency promoting a client's app | Link the client's App Store Connect account to your campaign group |
| The app or placement breaks Apple's advertising policies | Read the policy notice; some categories cannot use some placements |
| The name has accented or special characters | Type it exactly as on the App Store |

## A country is missing

The app is not sold there, Apple Ads does not serve that storefront, or the placement is not offered there. Mainland China needs separate approval.

## Campaigns are "On Hold"

The end date has passed, a lifetime budget ran out, or there is no valid payment method.

## Ad shows the old price or metadata

Price changes can take two hours to reach Apple Ads. Metadata changes take up to two hours in live ads and 24 hours in the ad preview.
