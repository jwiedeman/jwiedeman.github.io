---
title: Common problems
summary: "Adobe Advertising tracking faults by symptom, from missing view-throughs and lost click IDs to Safari gaps, dropped orders and failed DSP sign-ins, each with cause and fix."
status: proven
checked: 2026-12-22
sources:
  - url: https://github.com/AdobeDocs/advertising.en/blob/main/help/integrations/analytics/javascript.md
    quotes:
      - "must come after the Experience Cloud ID Service but before your Analytics App Measurement code"
      - "If you don't see the call to Adobe Advertising, then it might not be the first page view of your visit."
  - url: https://github.com/AdobeDocs/advertising.en/blob/main/help/integrations/analytics/web-sdk.md
    quotes:
      - "you must modify 1) the [!DNL Last Event Service] tag you use on your webpages and 2) your [!DNL Web SDK] `sendEvent` commands accordingly"
  - url: https://github.com/AdobeDocs/advertising.en/blob/main/help/integrations/analytics/prerequisites.md
    quotes:
      - "View-through tracking isn't supported for advertisers using a server-side forwarding implementation"
      - "doesn't support in-app view-through conversions"
  - url: https://github.com/AdobeDocs/advertising.en/blob/main/help/integrations/analytics/data-variances.md
    quotes:
      - "do you have duplicate click tracking (for example, at both the account and campaign levels)"
      - "Do all landing pages use the configured report suite?"
      - "Is the landing page URL redirected so that the AMO ID and EF ID are lost?"
      - "This AMO ID wouldn't be classified, and conversions associated with it would fall under"
  - url: https://github.com/AdobeDocs/advertising.en/blob/main/help/search-social-commerce/manage/accounts/api-accounts/api-account-manage.md
    quotes:
      - "then tracking URLs aren't updated for existing entities that are already in sync"
  - url: https://github.com/AdobeDocs/advertising.en/blob/main/help/integrations/analytics/ids.md
    quotes:
      - "then Adobe Advertising doesn't recognize the EF ID"
  - url: https://github.com/AdobeDocs/advertising.en/blob/main/help/integrations/analytics/analytics-data-in-advertising.md
    quotes:
      - "The default integration doesn't support sending calculated metrics or other dimensions"
      - "[!DNL Analytics] passes conversion metrics to Adobe Advertising daily."
  - url: https://github.com/AdobeDocs/advertising.en/blob/main/help/search-social-commerce/tracking/conversion-tracking-about.md
    quotes:
      - "[!DNL Safari] blocks all conversion tracking using this method."
      - "[!DNL Safari] allows only a seven-day conversion lookback, which is reset on repeat site visits during the lookback window."
  - url: https://github.com/AdobeDocs/advertising.en/blob/main/help/search-social-commerce/tracking/itp-conversion-mapping-tag.md
    quotes:
      - "It must be loaded before the Adobe Advertising JavaScript v3 conversion tracking tag."
  - url: https://github.com/AdobeDocs/advertising.en/blob/main/help/search-social-commerce/tracking/faqs-tracking.md
    quotes:
      - "Duplicate transactions may occur when a user refreshes the confirmation page after completing a transaction."
      - "Subsequent transactions are considered duplicates of the previous one if they share a tracking ID for the same keyword, ad, or placement; and the same value for a specific conversion metric."
      - "conversions may be attributed to the wrong keyword because the system assigns a conversion arbitrarily to one of the keywords"
      - "which regenerates URLs for all keywords and ads"
  - url: https://github.com/AdobeDocs/advertising.en/blob/main/help/search-social-commerce/goals/conversions/conversion-tag-generate.md
    quotes:
      - "each metric is initially excluded from portfolio objectives, reports, and views until you explicitly make them available"
  - url: https://github.com/AdobeDocs/advertising.en/blob/main/help/search-social-commerce/getting-started/user-interface.md
    quotes:
      - "List the advertiser's tracked conversion metrics and customize the metrics available for management views and reports."
  - url: https://github.com/AdobeDocs/advertising.en/blob/main/help/dsp/admin/user-invite.md
    quotes:
      - "The invitation link expires in 24 hours."
  - url: https://github.com/AdobeDocs/advertising.en/blob/main/help/dsp/introduction/sign-in.md
    quotes:
      - "then ask your Adobe Account Team to provision your account to use DSP"
order: 1
---

## No view-through visits in Analytics

| Cause | Fix |
|---|---|
| The [Last Event Service script](doc:adobe-advertising/setup/install) is missing or loads too late | Load it after the ID service and before the Analytics code[^1] |
| You moved to the Web SDK and kept the old script | Change both the script and your `sendEvent` calls[^2] |
| You are testing on the second page of a visit | The script calls Adobe only on the first page. Delete the `adcloud` cookie and reload[^1] |
| Analytics data comes by server-side forwarding, or the visit was in an app | Not supported[^3] |

## Clicks arrive but Analytics shows no AMO ID

- A redirect dropped `s_kwcid` and `ef_id`, or the landing page reports to a different report suite.[^4] Follow a real ad URL from click to final page.
- Tracking was switched on after the campaigns were already in sync. Their URLs are not updated until Adobe runs a manual sync.[^5]
- A redirect added a `#fragment`, which stuck to the AMO ID. These visits show as "unspecified".[^4]

If only some clicks are missing, first [work out how many you should expect](doc:adobe-advertising/troubleshoot/why-numbers-differ#check-click-tracking).

## Analytics looks right but bidding sees no conversions

Something lowercased the URL. Adobe Advertising then cannot recognize the EF ID, while Analytics reports carry on as normal.[^6] Look for a redirect rule, a tag manager variable or an Analytics setting that forces lowercase.

If a single event is missing, check what kind it is. Calculated metrics and eVars are not sent.[^7] There is a [way around it for eVars](doc:adobe-advertising/setup/conversions#with-adobe-analytics). Allow a day before you worry, because conversion metrics pass daily.[^7]

## Safari conversions are missing

- **Older Adobe pixel:** Safari blocks it completely.[^8] Move to Analytics, a feed or the version 3 tag.
- **First-party methods:** Safari allows seven days from the last visit.[^8] If people take longer to buy, use an [EF ID feed](doc:adobe-advertising/setup/server-side).
- **Conversion mapping tag:** it must be on every landing page and load before the conversion tag.[^9]

## Orders are doubled, or too few

Check for a missing `ev_transid`. Reloading the thank-you page can create a duplicate, and without an ID two different orders of the same value from the same ad can count once.[^10] [Send your order ID](doc:adobe-advertising/setup/conversions#stop-duplicate-and-missing-orders).

## Conversions go to the wrong keyword

Two keywords share a tracking URL, usually because one was copied from the other. Adobe then picks one of them arbitrarily.[^10] Put the correct URLs in a bulksheet and post it to the account with the **Generate Tracking URLs** option, which rebuilds the URLs of all keywords and ads.[^10]

## A new conversion metric is not in reports

New metrics are hidden until someone makes them available.[^11] In Search, Social, & Commerce, look under **Goals → Conversions**.[^12]

## Someone cannot get into DSP

- **The invitation does not work:** it expires after 24 hours.[^13] Resend it from [[fact:adobe-advertising#dsp_users_path]].
- **An Adobe ID sign-in returns to the login page:** the address is not in your Adobe organization, or it has not been given DSP access. Your administrator can check the first. Only Adobe's account team can fix the second.[^14]
