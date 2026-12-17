---
title: Common problems
summary: Why Amazon Ad Tag or Events API data is missing, unattributed or double-counted, with the cause and fix for each.
status: reviewed
checked: 2026-12-16
sources:
  - https://advertising.amazon.com/API/docs/en-us/guides/ads-data-manager/data-sources/amazon-ad-tag/troubleshoot
  - https://advertising.amazon.com/API/docs/en-us/guides/ads-data-manager/data-sources/amazon-ad-tag/validate-and-share
  - https://advertising.amazon.com/API/docs/en-us/guides/ads-data-manager/faq
  - https://advertising.amazon.com/API/docs/en-us/knowledge-hub/hands-on-workshops/events-api-workshop/01-send-first-event
  - https://advertising.amazon.com/API/docs/en-us/guides/ads-data-manager/event-de-duplication
order: 1
---

Start with the Amazon Ad Tag Helper extension. It shows whether the tag loads and what each event carries. The problems below are the ones it does not explain.

## The Helper shows nothing

| Cause | Fix |
|---|---|
| Base code missing or in the wrong place | Put it in `<head>` on every page. See [install](doc:amazon-ads/setup/install) |
| Ad blocker or privacy extension | Test in a clean browser profile |
| GTM consent mode denies `ad_storage` or `ad_user_data` | Accept the banner. The template is meant to wait for consent |
| Running in incognito | The Helper is off in incognito unless you enable it |

## Events fire but the dataset is empty

1. **No country code.** Events without one are rejected on Amazon's side, with no error in the browser. Add it through the [consent library or the GTM template](doc:amazon-ads/setup/consent).
2. **No consent signal for EEA or UK visitors.** Same result.
3. **Too soon.** Allow up to 24 hours. Then check the dataset for rejected records.
4. **Data terms not accepted** by the user who created the tag.

## Events arrive but no conversions are attributed

| Cause | Fix |
|---|---|
| The event shows **Empty conversion type** | [Create a conversion definition](doc:amazon-ads/setup/track-events#turn-events-into-conversions) |
| The definition is not attached to the campaign | Attach it. This is the usual reason Events API data reports zero |
| Nothing identifies the person | Keep the tag on landing pages so it catches `aref`, and add hashed email or phone. Raw counts record without them; attribution does not |
| The landing URL lost `aref` in a redirect | Keep query strings through redirects |

## Events API returns 207 but nothing appears

HTTP 207 means accepted, not processed. Read each event's `error[]`. Unknown or misspelled fields are ignored without an error. Also check you used the `Amazon-Ads-ClientId` and `Amazon-Ads-AccountId` headers with a DSP advertiser ID, not a sponsored ads profile ID. Allow about two hours.

## Conversions are counted twice

The tag and the API send the same purchase with no shared ID, or with IDs that differ. Send the order number as `clientDedupeId` and `eventId`. See [stop double-counted conversions](doc:amazon-ads/setup/deduplication).

## Match rate is low

Match rate counts rows, not people. Send more identifiers per event: email and phone together match better than email alone. Normalize before hashing: lowercase and trim emails, digits and country code only for phones.

## Sharing is greyed out

The tag lives in a standalone advertiser account, or you lack permission on the manager account. Only manager accounts can share datasets.

## A third-party ad tag shows as Unrecognized

This is about creative tags from your ad server, not the Ad Tag. The tag needs Amazon's click macro, `{%short_redirect}` or `{%short_redirect_urlEncode}`, and a `{%random}` cache buster. Do not use `${macro}` style macros.
