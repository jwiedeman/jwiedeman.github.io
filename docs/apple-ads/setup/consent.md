---
title: Privacy, consent and data retention
summary: Apple Ads attribution needs no tracking permission and returns no user or device ID, but age and gender targeting removes attribution records and everyone who has turned off Personalized Ads.
status: proven
checked: 2026-12-22
sources:
  - url: https://ads.apple.com/app-store/help/attribution/0028-measuring-ad-performance
    quotes:
      - 'AdServices does not engage in tracking as defined under the App Tracking Transparency framework, so it does not need to be listed as a tracking domain.'
      - 'The payload returned does not provide information that identifies a user or device.'
      - 'the clickDate is rounded to the minute'
      - 'payloads will not be returned for ad groups that use age or gender settings'
  - url: https://developer.apple.com/tutorials/data/documentation/adattributionkit.json
    quotes:
      - 'before calling ad attribution APIs, and can call these APIs regardless of their tracking authorization status'
  - url: https://ads.apple.com/app-store/help/ad-groups/0021-modify-audience-settings
    quotes:
      - 'when you apply age or gender refinements, you automatically exclude customers with Personalized Ads turned Off'
      - '78 percent of App Store iOS 17 and later search volume came from devices with Personalized Ads turned off'
      - 'audiences must have more than 5000 customers'
      - 'No ads will be shown to customers whose Apple Accounts are registered to minors under 13 years of age or whose accounts are registered as Managed Apple Accounts'
      - 'the youngest audience age you can target in the U.S., Europe, Latin America, and the Caribbean, is 18'
      - 'across all countries and regions serving Apple-delivered advertising in FY24'
      - 'the people in your desired audience who have Personalized Ads turned off will not see your ads'
      - "Apple Ads doesn't target only users under 18 years old"
  - url: https://ads.apple.com/app-store/help/reporting/0023-reporting-options-and-definitions
    quotes:
      - "is used when a search term doesn't meet Apple's privacy threshold of 10 impressions per day and ad group"
  - url: https://ads.apple.com/app-store/help/attribution/0093-adattributionkit-to-measure-performance
    quotes:
      - 'crowd anonymity sends less data in the postback when there are fewer conversions'
      - 'a time delay between the conversion event (for example, the app being opened) and the actual postback'
  - url: https://ads.apple.com/app-store/help/attribution/0094-ad-attribution-overview
    quotes:
      - 'AdServices attribution data is retained for up to 21 days'
  - url: https://developer.apple.com/tutorials/data/documentation/adservices/aaattribution/attributiontoken().json
    quotes:
      - 'The token that the framework returns is a Base64 encoded string and has a 24-hour TTL.'
      - 'Use a single token in the request body'
order: 3
---

## No tracking prompt needed

Apple treats both of its attribution routes as outside App Tracking Transparency. AdServices does not count as tracking, so you need no permission to call it, and it does not go in the tracking domains of your privacy manifest.[^1] AdAttributionKit calls also work whatever the person's tracking choice.[^2]

That settles Apple's rule, not your own duties. Once you store the record against a user account, it is part of the data you hold about that person, and your privacy policy and App Store privacy label should be checked against it.

## What Apple holds back

| Rule | Effect |
|---|---|
| No user or device ID in an AdServices record[^1] | You can link an install only to your own install ID |
| Tap time rounded to the minute[^1] | No joins on exact time |
| Ad groups using age or gender settings[^1] | No campaign detail; the record says `"attribution": false` |
| Fewer than 10 impressions a day for a search term in an ad group[^4] | Reported as "(Low volume terms)". A [weekly API report](doc:apple-ads/use/attribution#detail-that-never-arrives) recovers some |
| AdAttributionKit crowd anonymity[^5] | Less detail when conversions are few, and a delay before the postback |

## The cost of age and gender targeting

Age and gender settings cost you twice. You lose the AdServices record for those installs,[^1] and you lose everyone who has turned off Personalized Ads. Apple says 78 percent of App Store search volume on iOS 17 and later came from devices with that setting off in its 2024 fiscal year.[^3] Leave the audience on all eligible users unless reaching one group is worth both losses.

An audience you do define must have more than 5,000 people before the ad group will run. Apple shows no ads to accounts registered to children under 13 or to Managed Apple Accounts, and does not offer targeting of under-18s alone. The youngest age you can target is 18 in most countries, and 19 to 21 in some.[^3]

## How long data is kept

| Data | Kept |
|---|---|
| Attribution token | Valid for [[fact:apple-ads#token_ttl]][^7] |
| AdServices attribution data on Apple's side | Up to [[fact:apple-ads#adservices_retention]][^6] |

Request the record on first launch and store it yourself. Apple is not an archive you can go back to.

## What your app sends

The request to AdServices holds one thing, the token the system generated.[^7] Your app adds no email address, user ID or purchase data to it.
