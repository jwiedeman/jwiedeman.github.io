---
title: Common problems
summary: Why Amazon Ad Tag or Events API data is missing, unattributed or double-counted, with the cause and fix for each.
status: proven
checked: 2026-12-22
sources:
  - url: https://d3a0d0y2hgofx6.cloudfront.net/en-us/guides/ads-data-manager/data-sources/amazon-ad-tag/validate-and-share.md
    quotes:
      - "Confirm the snippet is in <head> and not blocked by an ad blocker"
      - "The extension is disabled in incognito mode by default."
      - "An event can appear on the Events tab showing Empty conversion type"
  - url: https://raw.githubusercontent.com/amzn/ads-pao-amznjs-gtm-template/main/README.md
    quotes:
      - "If ad_storage or ad_user_data consent is denied, the tag will not fire."
  - url: https://d3a0d0y2hgofx6.cloudfront.net/en-us/guides/ads-data-manager/faq.md
    quotes:
      - "Events without a country code are rejected server-side."
      - "Allow up to 24 hours for events to appear in the dashboard."
      - "This is the most common cause of a tag that appears to be firing correctly while reporting shows no conversions."
      - "Email alone yields lower match rates than email + phone + address combined."
  - url: https://d3a0d0y2hgofx6.cloudfront.net/en-us/guides/ads-data-manager/data-sources/amazon-ad-tag/troubleshoot.md
    quotes:
      - "then check the dataset detail page for rejected records rather than assuming nothing arrived"
      - "A missing or invalid countryCode, or a missing EEA consent signal"
      - "Match rate is row-based, not distinct users"
      - "An account structure or permission cause rather than a tag problem"
      - "The tag must contain either {%short_redirect}"
      - "Do not use the ${macro} format."
      - "The tag must contain a cachebuster formatted as {%random}"
  - url: https://d3a0d0y2hgofx6.cloudfront.net/en-us/knowledge-hub/hands-on-workshops/events-api-workshop/09-troubleshooting.md
    quotes:
      - "Events sent before acceptance are not processed and the response is identical to a healthy one."
      - "An unattached definition reports zero conversions while every send succeeds."
      - "Allow up to ~2 hours for a definition and its conversions to appear."
      - "tcf or gpp sent as an object rather than a plain string. The most common cause"
      - "Phone missing the country code."
      - "Deduplication is not automatic across sources."
      - "The Events API silently ignores unknown fields"
      - "Legacy headers. Amazon-Advertising-API-ClientId and -Scope work on most Amazon Ads endpoints and fail here."
      - "The Events API is DSP-scoped."
  - url: https://d3a0d0y2hgofx6.cloudfront.net/en-us/guides/ads-data-manager/destinations-and-data-sharing.md
    quotes:
      - "Within 4 hours in conversion statistics; reports available 1 week after event timestamp"
      - "Without a destination, your data stays in Ads data manager"
  - url: https://d3a0d0y2hgofx6.cloudfront.net/en-us/guides/ads-data-manager/account-setup-and-data-sharing.md
    quotes:
      - "Yes. This is the minimum permission required to share a dataset."
      - "you must accept the data terms before the dataset can be shared to linked accounts"
  - url: https://d3a0d0y2hgofx6.cloudfront.net/en-us/guides/conversions/01-overview.md
    quotes:
      - "First, create a Conversion Definition. Second, associate that definition with a campaign."
order: 1
---

Start with the Amazon Ad Tag Helper extension. It shows whether the tag loads and what each event carries. The problems below are mostly the ones it cannot see.

## The Helper shows nothing

| Cause | Fix |
|---|---|
| The base code is missing or in the wrong place | Put it in `<head>`.[^1] See [install](doc:amazon-ads/setup/install) |
| An ad blocker stops the tag[^1] | Test in a clean browser profile |
| You use the GTM template and consent mode denies `ad_storage` or `ad_user_data`[^2] | Accept the banner. The template is meant to wait |
| You are in an incognito window | Allow the extension there; it is off by default[^1] |

## Events fire but the dataset is empty

1. **No country code.** Amazon rejects the event on its side.[^3] Add the code through the [consent library or the GTM template](doc:amazon-ads/setup/consent).
2. **No consent signal for European visitors.** The result is the same.[^4]
3. **Too soon.** Allow up to 24 hours.[^3] Then look at the dataset's page for rejected records instead of assuming nothing arrived.[^4]

## Events arrive but no conversions are attributed

| Cause | Fix |
|---|---|
| The event shows **Empty conversion type**[^1] | [Create a conversion definition](doc:amazon-ads/setup/track-events#turn-events-into-conversions) |
| The dataset has no destination, so it cannot be used for measurement[^6] | [Share it for attribution](doc:amazon-ads/setup/track-events#turn-events-into-conversions) |
| The definition is not attached to a campaign[^8] | Attach it |
| Nothing identifies the person. Amazon calls this the most common cause[^3] | Add a hashed email or phone, and make sure the tag is on landing pages |
| The click token was lost | Keep query strings through redirects, and read [when the click cookie is not used](doc:amazon-ads/reference/cookies#when-the-click-cookie-is-not-used) |
| You are looking too early | Conversion statistics take up to 4 hours, but campaign reports take a week from the event[^6] |

## The Events API refuses the request

| Response | Usual cause[^5] |
|---|---|
| 401 or 403 | Old `Amazon-Advertising-API-` headers, a sponsored ads profile ID, missing Event Manager permission, or an account without display, video and audio |
| 400 with an empty `error[]` | `tcf` or `gpp` sent as an object, a number in `customData`, or more than 500 events. Send the first event alone, then halve the batch until you find the one that fails |

## The Events API returns 207 but nothing appears

A 207 means accepted, not processed. Check in this order:[^5]

1. Has the advertiser accepted the Events API terms? Events sent before that are lost, and the response looks healthy.
2. Is the conversion definition attached to a campaign?
3. Have two hours passed?
4. Does the response repeat every field you sent? A field that comes back as `null` was misspelled or in the wrong place, and Amazon ignored it.

## Conversions are counted twice

The tag and the API are sending the same purchase without a shared ID. Amazon does not match them by itself.[^5] See [stop double-counted conversions](doc:amazon-ads/setup/deduplication).

## The match rate is low

The rate counts rows, not people, so one person on several rows counts several times.[^4] To raise it, send more identifiers with each event: email alone matches less than email with phone and address.[^3] Then check phone numbers. A missing country code gives a different hash, and Amazon's guide names it as the largest silent loss.[^5]

## Sharing is greyed out

The cause is the account, not the tag.[^4] Either the tag lives in a standalone advertiser account, or the link between the accounts lacks the **Data sharing** permission.[^7] If the button works and sharing still fails, the owner of the data may not have accepted the data terms.[^7] See [account structure](doc:amazon-ads/admin/account-structure).

## A third-party ad tag shows as Unrecognized

This is about creative tags from your ad server, not the Ad Tag on your site. The tag needs Amazon's click macro, `{%short_redirect}` or `{%short_redirect_urlEncode}`, and a `{%random}` cachebuster. Macros written as `${macro}` do not work.[^4]
