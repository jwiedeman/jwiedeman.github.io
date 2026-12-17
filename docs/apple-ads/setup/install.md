---
title: Install attribution
summary: Call AAAttribution.attributionToken() in your app, post the token to Apple's AdServices endpoint within 24 hours, and store the campaign record it returns; or hand the token to your mobile measurement provider.
status: reviewed
checked: 2026-12-16
sources:
  - https://developer.apple.com/documentation/adservices
  - https://developer.apple.com/documentation/adservices/aaattribution/attributiontoken()
  - https://ads.apple.com/app-store/help/attribution/0028-measuring-ad-performance
  - https://ads.apple.com/app-store/help/attribution/0027-mobile-measurement-providers
  - https://developer.apple.com/documentation/iad
order: 1
---

Apple Ads has no website tag. Attribution happens inside your app with Apple's **AdServices** framework, available from iOS and iPadOS 14.3 and macOS 11.1. Downloads from older devices cannot be attributed.

You do not need App Tracking Transparency permission for this. Apple says AdServices is not tracking, and it does not need to be listed as a tracking domain in your privacy manifest.

## Choose who calls Apple

| Route | Do this |
|---|---|
| You use a mobile measurement provider (AppsFlyer, Adjust, Branch and so on) | Turn on its Apple Ads integration and keep its SDK current. The MMP collects the token and calls Apple for you |
| You measure yourself | Follow the steps below |

Apple requires MMPs to create the token and request the record through AdServices, so the data is the same either way.

## 1. Get a token on first launch

Import `AdServices` and request a token. It is a Base64 string, valid for [[fact:apple-ads#token_ttl]].

```swift
import AdServices

func fetchAttributionToken() -> String? {
    do {
        return try AAAttribution.attributionToken()
    } catch {
        // AAAttributionError: log it and carry on; the app must not depend on this
        return nil
    }
}
```

Not run. Send the token to your server, together with your own user or install ID, and continue.

## 2. Exchange it on your server

Post the token as plain text:

```bash
curl -X POST "https://api-adservices.apple.com/api/v1/" \
  -H "Content-Type: text/plain" \
  --data-raw "<attribution token>"
```

Not run. Apple's example sends only the token and a content type, with no API key.

| Response | Meaning | Do |
|---|---|---|
| 200 with `"attribution": true` | Install came from an Apple Ads ad | Store the record |
| 200 with `"attribution": false` | No Apple Ads ad, or the ad group uses age or gender targeting | Store as organic or unknown |
| 400 | Token is invalid | Check it was not altered in transit |
| 404 | No record yet, or token older than 24 hours | Retry every 5 seconds, at most three times |
| 500 | Apple's server is down | Retry later while the token is still valid |

The record carries campaign, ad group, keyword and ad IDs, the placement, country, and whether it was a tap or a view. The [attribution record reference](doc:apple-ads/reference/attribution-record) lists every field.

## 3. Check it

Build to a device in developer mode and Apple returns a fixed test record with placeholder IDs. If you see that record in production, the device is still in developer mode. For a real test you need a real ad tap, which means a live campaign.

## Old code to remove

The `iAd` framework's `ADClient.requestAttributionDetails` was the attribution call before AdServices. Since February 7, 2023 it returns `"iad-attribution": false` or an error, so any app still using it has recorded nothing from Apple Ads since then. Replace it with the code above.
