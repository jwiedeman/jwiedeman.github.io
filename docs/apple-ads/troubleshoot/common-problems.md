---
title: Common problems
summary: Why Apple Ads attribution returns false or 404, why an ad group gets no impressions, and why an app, country or campaign is missing or on hold.
status: proven
checked: 2026-12-22
sources:
  - url: https://developer.apple.com/tutorials/data/documentation/adservices/aaattribution/attributiontoken().json
    quotes:
      - 'If the API cannot find a matching attribution record, or if the ad group uses age or gender settings, the payload returns'
      - 'returns if a user clicks an Apple Ads impression up to 30 days before your app download or views it within 24 hours'
      - 'A 404 response can occur if you make an API call too quickly after receiving a valid token.'
      - 'API call exceeds 24 hours, a'
      - 'AdServices will return a test payload when developer mode is on'
  - url: https://developer.apple.com/tutorials/data/documentation/adservices/changelog.json
    quotes:
      - 'an increased number of client-side connection timeouts in cases if timeout is configured for less than 1 second'
  - url: https://developer.apple.com/tutorials/data/documentation/adservices/aaattributionerror/code/networkerror.json
    quotes:
      - 'you’re not using a simulator when generating a token'
  - url: https://developer.apple.com/tutorials/data/documentation/iad.json
    quotes:
      - 'After February 7, 2023, all requests made to the Apple Search Ads iAd Attribution API will return with a value of'
      - 'Attribution isn’t available for downloads and redownloads from devices using iOS 14.2 or earlier.'
  - url: https://ads.apple.com/app-store/help/get-started/0052-solve-setup-and-access-issues
    quotes:
      - 'to link accounts to Apple Ads'
      - 'It can take up to 24 hours for your app to appear when you create a campaign.'
      - "your agency's Apple Ads campaign group must be linked to your clients' App Store Connect account"
      - 'Your app might be in violation of one or more of the Apple Advertising Policies.'
      - 'If your app name contains an accented letter or another unique character'
      - "Apple Ads doesn't currently support app bundles."
      - "countries or regions will only appear if they're available for the ad placement you've selected"
      - 'Your business and app must be approved for advertising on the App Store in mainland China.'
      - 'Campaign end date is in the past.'
      - 'No valid payment method is assigned to the primary account.'
      - 'A credit card chargeback has occurred.'
      - 'Apple Ads Basic accounts will be placed on hold for any of the following reasons'
      - 'Monthly budget has been reached.'
      - 'it could take up to two hours for that change to appear in Apple Ads'
      - 'it can take up to 24 hours to be reflected in the ad preview within your account, and up to two hours to be reflected in your ad on the App Store'
      - 'Are you promoting the app on behalf of or for the benefit of a French company?'
  - url: https://ads.apple.com/app-store/help/ad-groups/0021-modify-audience-settings
    quotes:
      - "you'll see your ad group on hold and a message informing you that the audience is below the threshold"
      - 'audiences must have more than 5000 customers'
      - 'the people in your desired audience who have Personalized Ads turned off will not see your ads'
  - url: https://ads.apple.com/app-store/help/reporting/0007-tips-for-solving-performance-issues
    quotes:
      - 'It may take 24–48 hours for performance data to gather once a new campaign is activated'
      - 'which excludes the current day'
      - 'If you set your CPA cap too low or below your max CPT bid, you may miss out on valuable impressions and conversions.'
      - 'Many factors can affect whether your ads receive impressions, including relevancy, max CPT bid amount compared with your competitors'
order: 1
---

## AdServices returns `"attribution": false` for ad installs

| Cause | Fix |
|---|---|
| The ad group uses age or gender settings[^1] | Expected. Remove them if you need records |
| The install came more than 30 days after a tap, or more than 24 hours after a view[^1] | Expected |

Devices on iOS 14.2 or earlier cannot be attributed at all.[^4]

## AdServices returns 404

You asked too soon after getting the token, or the token is older than 24 hours.[^1] Follow the [retry schedule](doc:apple-ads/setup/install#2-exchange-it-on-your-server), and send the token to your server on first launch, not later. If you see timeouts instead, raise your HTTP timeout: anything under one second is too short.[^2]

## The app cannot get a token

A `networkError` means the device has no internet access, or you are running in the simulator. Test on a real device.[^3]

## Every record has the same IDs

Developer mode is on, and AdServices returns a fixed test record.[^1] Test with developer mode off.

## Attribution stopped completely in February 2023

The app still uses the iAd framework, which has returned `false` or errors since February 7, 2023.[^4] Move to [AdServices](doc:apple-ads/setup/install).

## Install counts do not match

Apple's count, your measurement provider's and AdAttributionKit's are built differently. See [why numbers differ](doc:apple-ads/use/attribution).

## An ad group gets no impressions

| Cause | Fix |
|---|---|
| The audience has 5,000 people or fewer, so the ad group is on hold[^6] | Widen the audience |
| Audience settings leave out people with Personalized Ads off[^6] | Go back to all eligible users. [The cost is large](doc:apple-ads/setup/consent#the-cost-of-age-and-gender-targeting) |
| The cost-per-acquisition cap is too low or below your bid[^7] | Raise or remove it |
| The bid is too low against competitors, or the app is not relevant to the search[^7] | Raise the bid, choose closer keywords, and check the app's title and description |
| The campaign is new[^7] | Wait 24 to 48 hours. The dashboard's default date range also leaves out today |

## The app is missing when creating a campaign

Apple lists these causes:[^5]

| Cause | Fix |
|---|---|
| Your Apple Account is not linked to the app's App Store Connect account | [Link it](doc:apple-ads/admin/account-structure#link-app-store-connect) |
| The app is new | Wait up to 24 hours |
| You are an agency promoting a client's app | Link the client's App Store Connect account to your campaign group |
| The app breaks Apple's advertising policies or App Store guidelines, or the placement does not support it | Fix the app, or try another placement |
| The name has accented or special characters | Type it exactly as on the App Store |
| It is an app bundle | Not supported. Promote the apps one by one |

## A country is missing

The app is not sold there, Apple Ads does not serve that country, or the placement is not offered there. Mainland China needs separate approval of your business and app.[^5]

## French campaigns say "Incomplete"

The account must state whether it promotes the app for a French company. Click **Edit Campaign Settings** and answer. In some accounts every admin has to answer before the status changes.[^5] See [France](doc:apple-ads/admin/account-structure#france).

## Campaigns are "On Hold"

In Advanced, the end date has passed, the account has no valid payment method, the card was declined or charged back, or there is a policy violation. In Basic, the card was declined, the monthly budget is used up, or there is a policy violation.[^5]

## The ad shows an old price or old metadata

A price change can take two hours to reach Apple Ads. Metadata changes take up to two hours in live ads and up to 24 hours in the account's ad preview, so the preview can be the older of the two.[^5]
