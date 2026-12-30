---
title: Common problems
summary: The Google Ads measurement faults people meet most, with cause and fix. Covers unverified or inactive tags, missing and doubled conversions, GA4 mismatches and failed imports.
status: proven
checked: 2026-12-23
sources:
  - url: https://support.google.com/google-ads/answer/12674892
    quotes:
      - "check whether the action was created automatically. Auto-created goals can't be mapped to Google Tag Manager conversion tags."
      - "Create a manual conversion action in Google Ads to generate the required Conversion ID and Conversion Label."
      - "If the threshold is set too high, short calls won't count as conversions."
      - "Google Ads attributes conversions to the date of the click"
      - "that you have accepted any necessary Terms of Service for features like \"Enhanced Conversions.\""
  - url: https://support.google.com/google-ads/answer/10989978
    quotes:
      - "look in the “Tracking status” column for “Unverified”, “Tag inactive”, or \"Needs attention\" statuses"
      - "Hover over the relevant status, then select Troubleshoot"
      - "It's best to use a landing page or home page instead of the conversion page URL directly."
      - "After approximately 30 minutes, you'll find all conversion actions verified in this debug session updated"
      - "Verified conversion actions will appear as “no recent conversions”."
      - "Ensure the Google tag is correctly installed on every page of your website."
      - "If you've moved to a new domain or thank-you page, confirm the tag is present on the new URLs."
  - url: https://support.google.com/sa360/answer/9780742?hl=en
    quotes:
      - "Unverified: We haven't verified that your tag has been put on your website yet. This takes a few hours."
      - "We've viewed your conversion tracking tag, but haven't recorded any conversions in the last 7 days."
      - "Recording conversions: We've viewed your conversion tag and recorded conversions within the last 7 days."
      - "Tag inactive: We no longer find your tag, and haven't recorded any conversions in the last 7 days."
      - "You'll get the date we last saw your conversion tracking tag"
  - url: https://support.google.com/google-ads/answer/3095550
    quotes:
      - "it's also important to make sure the GCLID is passed to the final landing page"
      - "serve an error page when auto-tagging is turned on"
      - "ask your web developer to allow arbitrary URL parameters before turning it back on"
      - "Auto-tagging is a feature that is needed to: Track conversions on your website on all browsers."
  - url: https://support.google.com/google-ads/answer/6386790
    quotes:
      - "if a customer returns to the conversion page or reloads the page, it's possible that the same tag could fire again"
      - "the transaction ID should be consistent across both the tag and server-to-server uploads"
      - "Google Ads may only process the first instance of a given Transaction ID"
      - "Google Ads may skip the deduplication process if it finds the same transaction ID used by multiple customers"
      - "If you want to track one lead per ad click, change your count setting to “One.”"
  - url: https://support.google.com/google-ads/answer/6270625
    quotes:
      - "Discrepancies, often up to 20%, are expected due to different attribution models"
      - "Note that reporting lags can take up to 24-48 hours."
      - "The primary conversion columns mentioned above are calculated based on the time of the click, not the time of the conversion."
      - 'Using "All conv. (by conv. time)" helps reconcile differences between click-date and conversion-date reporting.'
      - "may include modeled conversions in cases where you aren't able to observe all conversions"
      - "If values are missing or defaulting to $1.00"
      - "verify that variables are correctly mapped in your Google Tag Manager data layer or event snippet"
  - url: https://support.google.com/google-ads/answer/7012522
    quotes:
      - "If you upload conversions during the first 4-6 hours, it might take 2 days for those conversions to appear on your reports."
      - 'If you upload a conversion for an account that isn''t linked from your manager account, you will get a "not authorized to upload" error.'
      - "The GCLID is case sensitive, so make sure you're uploading it correctly."
  - url: https://support.google.com/google-ads/answer/7014069
    quotes:
      - "Incorrectly formatted or missing time zone information in the \"Conversion Time\" values is a frequent cause of upload errors."
      - "“Needs attention” status for your conversion action"
      - "you must use the same spelling and capitalization that you did when you created this conversion action"
      - "try an upload with only the hashed user-provided data"
      - "review the \"Uploads\" section (Goals > Conversions > Uploads) for success or failure messages and download error reports"
      - "Using a standard GCLID-based template without these fields when enhanced conversions for leads is active can cause errors."
      - "If you select SFTP and get a \"File not found\" error, try placing a double-slash"
  - url: https://support.google.com/google-ads/answer/7548399
    quotes:
      - "It may take up to 48 hours for the tag status to update in Google Ads after making corrections."
  - url: https://support.google.com/google-ads/answer/12216424
    quotes:
      - "ensure that you're not double-tagging your site, which can cause duplicate conversion reporting"
  - url: https://support.google.com/google-ads/answer/10995103
    quotes:
      - "The conversion action must be set as Primary. The campaign must use the goal that contains the conversion action for bidding."
      - "If you include a secondary conversion action in a custom goal, it will be used for bidding when you set the custom goal in campaign settings."
      - "Only the primary conversion actions your campaign optimizes toward will appear in the “Conversions” and “Conversion value” columns"
  - url: https://developers.google.com/google-ads/api/docs/conversions/upload-offline
    quotes:
      - "its click occurred before this conversion's click-through window"
      - "EXPIRED_EVENT"
      - "UploadClickConversions requests fail with a CUSTOMER_NOT_ALLOWLISTED_FOR_THIS_FEATURE error"
      - "CLICK_NOT_FOUND No click was found that matched the provided user identifiers."
      - "This error is expected if the click is not from a Google Ads campaign."
order: 1
---

## The conversion action's status is not "Recording"

Open **Goals → Summary** and look at the **Tracking status** column.[^2]

| Status | Means | Do |
|---|---|---|
| Unverified | Google has not yet confirmed the tag on your site. That takes a few hours[^3] | Hover over the status and choose **Troubleshoot** to test the action in Tag Assistant[^2] |
| No recent conversions | The tag was seen, but nothing was recorded in the last 7 days[^3] | Normal just after a test, or with little traffic. Otherwise check that ads lead people to the right page |
| Recording | Seen, with conversions in the last 7 days[^3] | Nothing |
| Tag inactive | Google no longer finds the tag, and nothing was recorded in the last 7 days. Hovering shows when it was last seen[^3] | Look for what changed on the site that day, such as a new theme, domain or thank-you page |
| Needs attention | Something in the setup is wrong[^2] | Open the action's **Diagnostics** tab.[^8] Unaccepted terms for enhanced conversions are one thing to check[^1] |
| Misconfigured | One cause: a Tag Manager tag needs a label, but Google created the action automatically, and such actions have none to give[^1] | Create a conversion action by hand and use its ID and label[^1] |

The definitions of the first four come from Google's Search Ads 360 help, which describes the same Google Ads statuses.

In Tag Assistant, start from a landing page rather than the thank-you page itself. A successful test updates the status after about 30 minutes.[^2] After other fixes, allow up to 48 hours.[^9]

## Conversions are missing

Check in this order:

1. **Is auto-tagging on?** Google needs it to track conversions in all browsers.[^4] It is under [[fact:google-ads#auto_tagging_path]].
2. **Does the click ID survive?** Open the landing page with the [test click ID](doc:google-ads/setup/install#4-check-it) and see whether it is still in the address, unchanged, once the page has loaded. Redirects can drop it. See [click IDs](doc:google-ads/reference/click-ids#what-loses-the-click-id).
3. **Is the base tag on every page,**[^2] including the landing page, not only the thank-you page?
4. **Does the conversion fire on every route to a sale?** Test each payment method. Some never return the buyer to your thank-you page.
5. **Is consent updated** when the visitor accepts? See [consent](doc:google-ads/setup/consent).
6. **Is the action primary,** and in a goal the campaign uses? Otherwise it appears only under All conversions.[^11]
7. **Is it a call?** Calls shorter than the minimum length you set are not counted.[^1]
8. **Is it just too soon?** Conversions are added to the day of the click, not the day of the sale, and reports can lag 24 to 48 hours.[^6]

## Conversions are counted twice

First find out whether one action received the sale twice or two actions each received it once, because the fixes differ. See [one click, two orders and a reload](doc:google-ads/setup/track-events#one-click-two-orders-and-a-reload).

| Cause | Fix |
|---|---|
| Two copies of the tag, such as a plugin and Tag Manager[^10] | Keep one |
| The thank-you page is reloaded or opened again[^5] | Send a [transaction ID](doc:google-ads/setup/track-events#stop-duplicate-conversions) that is unique to the order and the same each time its page loads |
| A Google tag action and a GA4 import both record the sale, both primary | Make one [secondary](doc:google-ads/setup/track-events#primary-or-secondary), and keep it out of custom goals[^11] |
| A lead form submitted twice | Use **One** only if the goal is one lead per ad click.[^5] Check for an extra form trigger as well |
| The tag and an offline import both report the sale | Use the same transaction ID in both[^5] |

The same ID on every order, such as a template variable that was never filled in, breaks this. Google may count only the first order, or may stop removing duplicates.[^5]

## Values are missing or all $1.00

The action is not set to **Use different values for each conversion**, or the value never reaches the tag. Check the setting, then the data layer variable or the event snippet.[^6]

## Google Ads and GA4 disagree

That is expected. Google says gaps of up to 20% are common. Ads reports on the date of the click, uses its own attribution, and can include modeled conversions. To compare day by day, use the column **All conv. (by conv. time)**, and leave out the last two days.[^6] More on the GA4 side is in [Google Analytics: why numbers differ](doc:google-analytics/troubleshoot/why-numbers-differ#ga4-against-google-ads).

## Your own ads land on an error page

Open the same landing page twice, once with its usual address and once with the [test click ID](doc:google-ads/setup/install#4-check-it). Keep any existing parameters identical.

| Result | Next check |
|---|---|
| Both URLs fail | Check the destination itself before changing auto-tagging. |
| Only the tagged URL fails | The site may reject unknown parameters. Google suggests temporarily disabling auto-tagging while the developer fixes URL handling, then enabling it again.[^4] |
| Both load, but the test ID disappears | Check the redirect chain and confirm the ID reaches the final landing page.[^4] |

Tell whoever runs the campaigns before you switch auto-tagging off, because conversion tracking depends on it.[^4]

## Offline imports fail or match nothing

For file uploads, start at **Goals → Conversions → Uploads**, which shows whether each upload worked and offers an error report where there is one.[^8]

| Error or symptom | Cause |
|---|---|
| Upload accepted, nothing in reports | Uploaded within [[fact:google-ads#upload_wait]] of creating the action, which can delay it by 2 days[^7] |
| Click IDs do not match | The `gclid` was changed on the way. It is case-sensitive[^7] |
| Rows rejected for the conversion time | Time zone missing or badly formatted, a frequent cause[^8] |
| Conversion name not recognized | Spelling and capitals must equal the action's name exactly[^8] |
| Errors after switching on enhanced conversions for leads | The file still uses the plain click ID template[^8] |
| Customer data matches poorly although click IDs are in the file | The two can conflict. Google suggests a test upload with only the hashed customer data[^8] |
| "Not authorized to upload" | The account is not linked under the manager account doing the upload[^7] |
| SFTP "File not found" | Google suggests a double slash before the file name[^8] |
| `EXPIRED_EVENT` (API) | The click is older than the action's click-through window[^12] |
| `CLICK_NOT_FOUND` (API) | No ad click matches the customer data. Expected for customers who did not come from Google Ads[^12] |
| `CUSTOMER_NOT_ALLOWLISTED_FOR_THIS_FEATURE` (API) | New integrations must use the Data Manager API since [[fact:google-ads#oci_api_cutoff]].[^12] See [server-side](doc:google-ads/setup/server-side#ways-to-send) |
