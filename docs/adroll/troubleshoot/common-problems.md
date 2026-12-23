---
title: Common problems
summary: AdRoll faults by symptom, with cause and fix, covering a pixel that is not detected, missing visitors, empty EU audiences, missing revenue, lost click-throughs, and how to remove the pixel.
status: reviewed
checked: 2026-12-22
sources:
  - url: https://web.archive.org/web/20250715100441/https://help.adroll.com/hc/en-us/articles/211846028-Pixel-Troubleshooting
    quotes:
      - "It can take up to an hour for your AdRoll Pixel to activate."
      - "Altering your AdRoll Pixel, including changing formatting affects the script's ability to fire."
      - "make sure the AdRoll Pixel you placed is linked to the corresponding advertiser profile"
      - "still not firing after 24 hours, please email your Account Manager or the Customer Support team"
  - url: https://web.archive.org/web/20251006020612/https://help.adroll.com/hc/en-us/articles/6964547103629-Pixel-Troubleshooting-CSP-Errors
    quotes:
      - "A quick way to check if a pixel is being restricted by a CSP is to view your browser's development console."
  - url: https://web.archive.org/web/20251114021304/https://help.adroll.com/hc/en-us/articles/360007485291-Choose-how-you-gather-Visitor-Consent
    quotes:
      - "We will not track any traffic from EU, UK, BR, and Quebec visitors"
      - "you will not see any page views tracked in the platform, even if they click on an ad"
      - "we may require a review period and approval before your banner can go live"
  - url: https://web.archive.org/web/20261104060144/https://help.adroll.com/hc/en-us/articles/212629938-Enhanced-Conversion-Tracking
    quotes:
      - "If you want granular attribution insight, you'll need to add our enhanced conversion tracking JavaScript code to your conversion page(s)."
      - "anything below $1 will be printed as $0"
      - "it will only be applied to events where the incoming conversion_value is null or non-numeric (invalid)"
  - url: https://web.archive.org/web/20250808035401/https://help.adroll.com/hc/en-us/articles/15849206955277-Future-proofing-attribution-and-conversion-measurement-using-a-URL-query-string-parameter
    quotes:
      - "If the pixel is absent the query string cannot be read and click-through conversions cannot be attributed."
      - "if you strip or modify the adct query string parameter from your landing page URL"
  - url: https://raw.githubusercontent.com/AdRoll/gtm-smart-pixel/HEAD/README.md
    quotes:
      - "you will start seeing traffic being tracked in AdRoll under Website Audiences within a few hours"
  - url: https://apidocs.nextroll.com/guides/ecommerce-integration.html
    quotes:
      - "If the user wants to disconnect the integration from their store, you can simplify remove the Pixel from their website."
---

## AdRoll says the pixel is not installed

| Cause | Fix |
|---|---|
| Too soon | The pixel can take up to an hour to become active. Contact support if it still does not fire after 24 hours[^1] |
| Code was edited or reformatted | Paste it again exactly as copied. AdRoll says even formatting changes can stop it.[^1] Exclude it from script minifiers |
| Pixel from another advertiser profile | Compare `adroll_adv_id` and `adroll_pix_id` in your page source with [[fact:adroll#pixel_path]][^1] |
| Blocked by Content Security Policy | Look for errors in the browser console.[^2] Allow the domains listed under [install](doc:adroll/setup/install#content-security-policy) |
| Consent tool holds it | Accept your banner and reload. If the pixel then loads, it is working |

## The pixel fires but no visitors appear

New visitors take a few hours to show.[^6] After that, check that the date range includes today and that the visits did not all come from your own browser with an ad blocker on.

## Audiences from Europe stay empty

- With **No banner** selected, AdRoll ignores visitors from the EU, UK, Brazil and Quebec.[^3]
- With your own banner, AdRoll may need to approve it first, according to its guide as archived in November 2025.[^3] After that, check that accepting it really fires the AdRoll tag.
- People who do not consent are never recorded, even if they came from one of your ads.[^3]

See [consent](doc:adroll/setup/consent).

## Conversions show no revenue, or $0

- The conversion is only a URL rule. To pass an order value you need extra code on the confirmation page,[^4] as in [track conversions](doc:adroll/setup/track-events#send-the-order-value).
- The value is under $1, which AdRoll shows as $0.[^4]
- `conversion_value` is empty or is text such as `$49.90`, and the audience has no default value to use instead.[^4] Send digits and a decimal point only.

## Click-through conversions are missing

A redirect or link tracker dropped the `adct` parameter, or the landing page has no pixel to read it.[^5] Open an ad's landing address with `?adct=test` added and see whether it is still in the address bar when the page has loaded. See [click ID and cookies](doc:adroll/reference/click-id-and-cookies).

## AdRoll and your analytics disagree

This is expected. The reasons are under [attribution](doc:adroll/use/attribution#why-adroll-and-your-analytics-differ).

## Remove the pixel

[Cancelling a plan](doc:adroll/admin/plans#cancel) leaves the code on your site. Remove it the way it was added:

- **Pasted code:** delete it from the header template.
- **Google Tag Manager:** delete the AdRoll tags, including any Custom HTML tag that calls `adroll`, and publish the container.
- **Shop integration:** disconnect or uninstall it, then check the theme for a copy pasted by hand. AdRoll's guide for shop platforms treats taking the pixel off the site as the whole of disconnecting.[^7]

Then open the browser's network panel and confirm that nothing loads from `s.adroll.com`.
