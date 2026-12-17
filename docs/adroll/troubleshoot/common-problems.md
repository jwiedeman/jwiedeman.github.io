---
title: Common problems
summary: AdRoll faults by symptom, with cause and fix, covering pixel not detected, no visitors, empty EU audiences, missing revenue, lost click-throughs, numbers that disagree with GA4, and how to remove the pixel.
status: reviewed
checked: 2026-12-16
sources:
  - https://help.adroll.com/hc/en-us/articles/211846028-Pixel-Troubleshooting
  - https://help.adroll.com/hc/en-us/articles/360049390691
  - https://help.adroll.com/hc/en-us/articles/360049189612-The-pixel-is-firing-on-the-website-but-why-am-I-not-able-to-see-any-tracked-visitors-on-the-dashboard
  - https://help.adroll.com/hc/en-us/articles/6964547103629-Pixel-Troubleshooting-CSP-Errors
  - https://help.adroll.com/hc/en-us/articles/212629938-Enhanced-Conversion-Tracking
  - https://help.adroll.com/hc/en-us/articles/15849206955277-Future-proofing-attribution-and-conversion-measurement-using-a-URL-query-string-parameter
  - https://help.adroll.com/hc/en-us/articles/360016661011-Discrepancies-in-Traffic-and-Conversion-Tracking
  - https://help.adroll.com/hc/en-us/articles/360044626592-Remove-the-AdRoll-Pixel-from-your-website
  - https://help.adroll.com/hc/en-us/articles/360007485291-Choose-how-you-gather-Visitor-Consent
---

## AdRoll says the pixel is not installed

| Cause | Fix |
|---|---|
| Too soon | Activation takes up to an hour; the **Verify Connection** check up to 24 hours |
| Code was edited or reformatted | Paste it again exactly as copied. Some site builders and minifiers alter scripts |
| Pixel from another advertiser profile | Compare `adroll_adv_id` and `adroll_pix_id` in your page source with [[fact:adroll#pixel_path]] |
| Blocked by Content Security Policy | Errors in the browser console name `adroll.com`. Allow the domains in [install](doc:adroll/setup/install#content-security-policy) |
| Consent tool holds it | Accept the banner and reload; the pixel should then load |

## The pixel fires but no visitors appear

Visitors show under **Analytics → Insights → Website** for the selected dates, after a processing delay. Check that the date range includes today and that the visits came from people, not from you with an ad blocker on.

## Audiences from Europe stay empty

With **No banner** selected, AdRoll ignores visitors from the EU, UK, Brazil and Quebec. With your own banner selected, the pixel loads only after consent; if your consent tool never fires the AdRoll tag, those visitors are never added. See [consent](doc:adroll/setup/consent).

## Conversions show no revenue, or $0

- The conversion is a URL rule, which carries no value. Send `purchase` with `conversion_value`, as in [track conversions](doc:adroll/setup/track-events).
- The value is under $1, which AdRoll shows as $0.
- `conversion_value` is empty or text, and the audience has no default value.

## Click-through conversions are missing

A redirect or link tracker dropped the `adct` parameter, or the landing page has no pixel. Click an ad and check the address bar on the landing page. See [click ID and cookies](doc:adroll/reference/click-id-and-cookies).

## AdRoll and GA4 disagree

Expected. AdRoll counts view-through conversions, uses its own windows, sees only pixel-tracked conversions on your site, and loses some visitors to browser tracking limits. GA4 credits the last non-direct click. Compare AdRoll click-throughs with GA4 sessions from AdRoll's UTM tags for a fair view. See [attribution](doc:adroll/use/attribution).

## Pages load slowly

The pixel is asynchronous, but it loads further partner pixels for cookie matching. If a performance test blames them, check which networks are on in your account.

## Remove the pixel

Cancelling a plan leaves the code on your site. Remove it the way it was added:

- **Pasted code:** delete it from the header template.
- **Google Tag Manager:** delete the AdRoll tag and publish the container.
- **Shopify and other shops:** uninstall the AdRoll app, which removes the pixel and the integration. Check the theme for a hand-pasted copy too.

Confirm with PixelPal or the network panel that nothing loads from `s.adroll.com`.
