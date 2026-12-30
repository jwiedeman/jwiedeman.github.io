---
title: Server-side and offline conversions
summary: Send conversions that happen away from the browser, such as closed deals and phone sales, by storing the click ID and importing through Data Manager or the Data Manager API.
status: proven
checked: 2026-12-23
sources:
  - url: https://support.google.com/google-ads/answer/2998031
    quotes:
      - "you give that GCLID back to Google Ads along with a few details about the type of conversion it was and when it happened"
      - "Enhanced conversions for leads is an upgraded offline conversion import"
      - "where GCLID and user-provided data can both be used as match keys for data imports"
      - "Enhanced conversions for leads relies on a tag to capture first party data"
      - "The fastest and easiest way to set up or upgrade to enhanced conversions for leads is by using Data Manager"
      - "Developer tokens that haven't sent a request between January 2026 through June 2026 won't be allowlisted for legacy access."
  - url: https://support.google.com/google-ads/answer/7014069
    quotes:
      - "You should import your conversions into Google Ads using the Google Ads Data Manager."
      - "As a best practice, upload an extra day's worth of data with each import."
      - "It can take 24-48 hours for data to fully process and reflect in your reports."
      - "Google Ads won't count duplicate conversions"
      - "If your connector isn't supported by Google Ads Data Manager, you can set up using a third-party integration like Zapier."
      - "For scheduled uploads with enhanced conversions for leads, user-provided data must be pre-hashed."
      - "Hashing isn't required for a manual, one-time upload"
      - "Enhanced conversions for leads only supports Google Ads Data Manager files."
      - "Enhanced conversions for leads doesn't support external attribution"
      - "It's not compatible with order IDs (transaction IDs) for deduplication or adjusting conversions in Google Ads."
      - "wait for 4-6 hours before uploading conversions for that conversion action"
  - url: https://support.google.com/google-ads/answer/7012522
    quotes:
      - "The GCLID is case sensitive"
      - "Select Conversions offline."
      - "For Google Cloud Storage (GCS), Amazon S3, HTTP, SFTP, and gSheets, Google Ads Data Manager imports conversions from 90 days ago in every run."
      - "For Salesforce and HubSpot, Data Manager imports the last 14 days of data in the first successful run"
      - "For BigQuery, Amazon Redshift, Snowflake, MySQL, and PostgreSQL, Data Manager imports the last 14 days of data in every run."
      - "wait 4-6 hours before uploading conversions for that conversion action"
      - "Update the code on each of your web pages to capture and store the GCLID (via cookie or local storage)."
      - "You will need to modify each form submission page to add a hidden form field for the GCLID."
      - "var expiryPeriod = 90 * 24 * 60 * 60 * 1000; // 90 day expiry in milliseconds"
      - "var gclidParam = getParam('gclid');"
  - url: https://support.google.com/google-ads/answer/6386790
    quotes:
      - "The ID from your new data source must exactly match the transaction_id captured by your conversion tag."
      - "If you're setting up transaction IDs for additional data sources, the transaction ID is required."
      - "For Offline Conversion Import (OCI), the transaction ID is optional"
      - "Transaction IDs won't be reported in Google Ads."
  - url: https://developers.google.com/data-manager/api/devguides/events/google-ads/offline
    quotes:
      - "Submit an events.ingest request containing your destinations, Event records"
      - "Use validateOnly: true to test your payload"
      - "Normalize and SHA-256 hash any user contact information"
  - url: https://developers.google.com/data-manager/api/devguides/events/google-ads/offline/send-events
    quotes:
      - "In the Google Ads UI, the Conversion source for an UPLOAD_CLICKS conversion action is Website (Import from clicks)."
      - "Google Ads uses the first event received and treats subsequent events as conversion adjustments"
      - "Within the same conversion action, Google Ads uses transactionId to deduplicate conversion events."
      - "adIdentifiers with at least one of the following provided: gclid gbraid or wbraid"
  - url: https://developers.google.com/ads/blog/posts/2026/05/changes-to-offline-click-conversion
    quotes:
      - "Starting on June 15, 2026, the Google Ads API will no longer accept new adopters of offline conversion imports"
      - "have not imported offline conversions between December 2025 and May 2026"
      - "Data Manager API is now the primary API for importing offline conversions"
      - "can continue importing using the Google Ads API while they integrate with the Data Manager API"
      - "will receive the error CUSTOMER_NOT_ALLOWLISTED_FOR_THIS_FEATURE when attempting to use the ConversionUploadService.UploadClickConversions method"
  - url: https://developers.google.com/google-ads/api/docs/conversions/upload-offline
    quotes:
      - "if your Google Cloud project (or legacy developer token, sunset on September 9, 2026)"
      - "had no offline conversion upload requests between December 17, 2025, and June 15, 2026"
      - "its click occurred before this conversion's click-through window"
      - "If you set wbraid or gbraid without a gclid, Google Ads ignores the user_identifiers field."
      - "Set every identifier that you captured."
  - url: https://developers.google.com/tag-platform/tag-manager/server-side/ads-setup
    quotes:
      - "To allow Google Ads to send data to Tag Manager, you need to set up the Conversion Linker tag."
      - "Select the Google Ads Conversion Tracking tag type."
      - "Moving these tags to the server reduces the amount of code you have to run in the page"
  - url: https://support.google.com/google-ads/answer/9888656
    quotes:
      - "where the Google Ads tag encrypts it before transmission to Google"
      - "If you use the Google Ads tags with Google tag gateway, your data is encrypted before transmission."
  - url: https://support.google.com/google-ads/answer/6372658
    quotes:
      - "The Google Ads Data Manager has a limit of 100 connections across all destinations."
      - "As you can't delete connections, you have to unlink an existing connection and reuse that connection"
  - url: https://developers.google.com/tag-platform/security/guides/csp
    quotes:
      - "the Google tag is loaded from and sends data to a measurement path on your website"
  - url: https://developers.google.com/tag-platform/tag-manager/server-side/consent-mode
    quotes:
      - "a server container to process data and fire tags according to the consent signals"
  - url: https://support.google.com/google-ads/answer/16193746
    quotes:
      - "it is necessary to capture these parameters from all landing pages, attribute them to your conversions, and import them to Google Ads"
      - "enable Google to attribute conversions to the correct campaigns, even without individual click identifiers"
order: 5
---

Three different things get called server-side Google Ads tracking. They solve different problems.

| | Tagging server or gateway | Offline conversion import | Enhanced conversions for leads |
|---|---|---|---|
| What it does | Relays the browser tag through your own domain[^12] or server[^9] | Sends conversions you record later, keyed on the click ID[^1] | The same, keyed on hashed email or phone as well[^1] |
| Use it for | Control over what reaches Google, and less code in the page | Sales closed in a CRM, by phone or in a store | The same sales, including leads whose click ID was lost |
| On the website | Needs the tag | Needs a script that saves the click ID[^3] | Needs a tag that captures the form's email or phone[^1] |

## Tagging server or gateway

A server-side Tag Manager container can run the Google Ads Conversion Tracking tag. It needs a **Conversion Linker** tag of its own in the server container.[^9] The [Google tag gateway](doc:google-tag-manager/setup/google-tag-gateway) is the lighter option: it only routes Google's own tag through a path on your site.[^12] With either, Google Ads tags encrypt enhanced conversion data before it goes to Google.[^10]

Neither is a way around refused consent: tags in the server container still follow the consent signals from the page.[^13] Setup is in [Google Tag Manager: server-side](doc:google-tag-manager/setup/server-side).

## Offline conversion import

1. **Capture the click ID.** Add a hidden field to every form, and a script on every page that reads `gclid` from the address, keeps it for 90 days and fills the field. Google's help has [an example script](https://support.google.com/google-ads/answer/7012522).[^3] It saves only `gclid`, so extend it to `gbraid` and `wbraid`; Google wants every [click ID](doc:google-ads/reference/click-ids) you captured.[^8] Save `gad_campaignid` as well: sent with the import, it lets Google credit the campaign when there is no click ID.[^14] Store the values with the lead exactly as they came. The `gclid` is case-sensitive.[^3]
2. **Create the conversion action** under [[fact:google-ads#conversions_path]], choosing **Conversions offline**. Wait [[fact:google-ads#upload_wait]] before the first upload to it.[^3]
3. **Send the conversions** with the click ID, conversion action, time, value and currency, and an order ID if you have one.
4. **Wait.** Data takes 24 to 48 hours to appear. Conversions within a day of the click may not be recordable yet, so overlap each upload by a day. Repeats are rejected, not counted twice.[^2]

What the CRM side needs, and how other ad platforms limit it, is in [offline conversions](doc:concepts/tracking/offline-tracking).

### Ways to send

| Method | Notes |
|---|---|
| **Data manager** in Google Ads ([[fact:google-ads#data_manager_path]]) | Google's recommended route.[^2] Connects files, databases, Salesforce and HubSpot.[^3] At most 100 connections, and they cannot be deleted, only unlinked and reused[^11] |
| **Data Manager API** | Google's main API for this now.[^7] Takes `events.ingest` requests; `validateOnly` tests one without sending real data.[^5] The conversion action's source must be **Website (Import from clicks)**[^6] |
| **Google Ads API** (`UploadClickConversions`) | Closed to new users since [[fact:google-ads#oci_api_cutoff]]. Existing importers may continue while they migrate[^7] |
| Zapier | For sources Data Manager does not support.[^2] Check what it does with personal data |

"Existing importer" means your Google Cloud project or developer token sent an upload in roughly the six months before the cutoff. Google's pages give three versions of that period: December 17, 2025 to June 15, 2026,[^8] December 2025 to May 2026,[^7] and January to June 2026.[^1] The announcement names no end date for those who qualify.[^7]

### How far back an import reaches

| Source | Data manager reads[^3] |
|---|---|
| Google Sheets, SFTP, HTTP, Google Cloud Storage, Amazon S3 | The last 90 days, every run |
| BigQuery, Redshift, Snowflake, MySQL, PostgreSQL | The last 14 days, every run |
| Salesforce, HubSpot | The last 14 days on the first run, then whatever changed since the last one |

### Find the gap after a failed import

A database connection that is broken for more than two weeks leaves a hole. If it misses 20 full days, the next successful run reads only the latest 14, and the first six are never picked up.[^3]

1. Note the last import before the fault and the first one after it. Any day more than 14 days before that first run is uncovered.
2. For those days, compare the number of sales you should have sent with **All conv. (by conv. time)** for the action. Google Ads does not report transaction IDs,[^4] so you cannot look up single orders there. See [reporting by conversion time](doc:google-ads/use/attribution#reported-on-the-day-of-the-click).
3. Send the missing rows another way, such as a Google Sheet or a file over SFTP, which Data manager reads 90 days back.[^3] Use the same order IDs.

Whatever the route, a conversion is refused if the click is older than the action's [click-through window](doc:google-ads/use/attribution#conversion-windows).[^8] A sale from yesterday is lost if the click came 40 days earlier and the window is 30.

## Avoid double counting

If the tag and an upload both report the same sale, give both the same transaction ID, character for character. Google requires the ID when a Data Manager source supplements a tag. For a plain offline import it is optional, but send it for purchases.[^4]

Through the Data Manager API, a second event with the same ID for the same action is not simply dropped: Google treats it as an adjustment to the first.[^6] A repeat with the wrong value can therefore change a correct conversion, so compare amounts before you replay an upload.

If the same order appears under two different conversion actions, check [which actions the campaign uses for bidding](doc:google-ads/setup/track-events#primary-or-secondary). Matching the order IDs alone does not combine those actions.[^6]

If you cannot share an ID, keep the imported action secondary, or import only stages the tag cannot see, such as "qualified lead" and "converted lead".

## Upgrade to enhanced conversions for leads

Click IDs are lost when cookies are blocked or the CRM drops the field. Sending a hashed email or phone with the import gives Google a second way to match, and Google recommends this over click IDs alone.[^1] It shares the single [enhanced conversions](doc:google-ads/setup/enhanced-conversions) setting.

- Scheduled uploads must be hashed by you. For a one-time manual upload Google can hash the file.[^2]
- If you upload files, they must go through Data Manager, not the older upload screen.[^2]
- In the Google Ads API, customer data is ignored on a conversion that has a `gbraid` or `wbraid` but no `gclid`.[^8]
- It cannot be combined with your own multi-touch attribution. Plain click-ID imports can, but then order IDs do not work.[^2]
