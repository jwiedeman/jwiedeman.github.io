---
title: Install attribution
summary: Call AAAttribution.attributionToken() in your app, post the token to Apple's AdServices endpoint within 24 hours, and store the campaign record it returns; or let your mobile measurement provider do it.
status: proven
checked: 2026-12-22
sources:
  - url: https://developer.apple.com/tutorials/data/documentation/adservices/aaattribution/attributiontoken().json
    quotes:
      - 'The token that the framework returns is a Base64 encoded string and has a 24-hour TTL.'
      - '"introducedAt":"14.3","name":"iOS"'
      - '"introducedAt":"11.1","name":"macOS"'
      - 'POST https://api-adservices.apple.com/api/v1/'
      - 'You can provide the token to a Mobile Measurement Provider (MMP)'
      - 'If the API cannot find a matching attribution record, or if the ad group uses age or gender settings, the payload returns'
      - 'The token is invalid.'
      - 'a best practice is to initiate retries at intervals of 5 seconds with a maximum of three attempts'
      - 'The Apple Ads server is temporarily down or unreachable.'
      - 'AdServices will return a test payload when developer mode is on'
  - url: https://developer.apple.com/tutorials/data/documentation/iad.json
    quotes:
      - 'Attribution isn’t available for downloads and redownloads from devices using iOS 14.2 or earlier.'
      - 'After February 7, 2023, all requests made to the Apple Search Ads iAd Attribution API will return with a value of'
      - 'requestAttributionDetails'
  - url: https://ads.apple.com/app-store/help/attribution/0028-measuring-ad-performance
    quotes:
      - 'AdServices does not engage in tracking as defined under the App Tracking Transparency framework'
  - url: https://ads.apple.com/app-store/help/attribution/0027-mobile-measurement-providers
    quotes:
      - 'MMPs must create attribution tokens and request attribution payloads through the AdServices attribution API'
  - url: https://developer.apple.com/tutorials/data/documentation/adservices/aaattributionerror/code/networkerror.json
    quotes:
      - 'you’re not using a simulator when generating a token'
      - "The server is unable to provide a token because the internet isn’t available."
  - url: https://developer.apple.com/tutorials/data/documentation/adservices/changelog.json
    quotes:
      - 'will hold connections for up to 1 second before responding with a 404 error code'
      - 'an increased number of client-side connection timeouts in cases if timeout is configured for less than 1 second'
order: 1
---

Apple Ads attribution happens inside your app, through Apple's **AdServices** framework. It is available from iOS and iPadOS 14.3 and macOS 11.1.[^1] Downloads on iOS 14.2 or earlier cannot be attributed.[^2]

You do not need App Tracking Transparency permission, because Apple does not class AdServices as tracking.[^3] See [privacy](doc:apple-ads/setup/consent).

## Choose who calls Apple

| Route | Do this |
|---|---|
| You use a mobile measurement provider (MMP) | Turn on its Apple Ads integration and follow its SDK instructions |
| You measure yourself | Follow the steps below |

MMPs have to create the token and request the record through the same AdServices API, so Apple's answer is the same either way.[^4]

## 1. Get a token on first launch

The token is a Base64 string, valid for [[fact:apple-ads#token_ttl]].[^1]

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

Not run. Use a real device with internet access; Apple warns against generating tokens in the simulator.[^5] Send the token to your server with your own user or install ID, and continue.

## 2. Exchange it on your server

Post the token as plain text:[^1]

```bash
curl -X POST "https://api-adservices.apple.com/api/v1/" \
  -H "Content-Type: text/plain" \
  --data-raw "<attribution token>"
```

Not run. Apple's responses are:[^1]

| Response | Meaning | Do |
|---|---|---|
| 200 with `"attribution": true` | The install is credited to an Apple Ads ad | Store the record |
| 200 with `"attribution": false` | No matching ad, or the ad group uses age or gender settings | Store as "not attributed", not as "organic" |
| 400 | The token is invalid | Check it was not altered in transit |
| 404 | No record yet, or the token is older than 24 hours | Retry every 5 seconds, at most three times |
| 500 | Apple's server is down or unreachable | Retry later, while the token is still valid |

Set your HTTP timeout well above one second. Apple holds the connection for up to a second before it answers 404, and warns that shorter timeouts can fail.[^6]

The [attribution record reference](doc:apple-ads/reference/attribution-record) lists every field that comes back.

## 3. Check it

With developer mode on, Apple returns a fixed test record with placeholder IDs such as `1234567890`.[^1] That proves the plumbing. A real record needs a real tap or view of an ad, which means a live campaign. Filter the test record out of your production data.

## Old code to remove

Before AdServices, attribution used the `iAd` framework's `ADClient.requestAttributionDetails`. Since February 7, 2023 it returns `"iad-attribution": false` or an error, so an app that still relies on it has recorded no Apple Ads installs since then.[^2] Replace it with the code above.
