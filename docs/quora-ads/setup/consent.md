---
title: Privacy and advanced match
summary: Quora acts as a data controller for pixel data and offers no consent mode, so gate the pixel yourself; Advanced Match adds an email, hashed in the browser, to recover conversions without cookies.
status: reviewed
checked: 2026-12-16
sources:
  - https://quoraadsupport.zendesk.com/hc/en-us/articles/360037863471-How-does-Quora-comply-with-European-data-privacy-regulations-like-GDPR
  - https://quoraadsupport.zendesk.com/hc/en-us/articles/360039502671-Advanced-Match
  - https://quoraadsupport.zendesk.com/hc/en-us/articles/360051020592-Why-are-there-discrepancies-between-Quora-and-Google-Analytics
  - https://quoraadsupport.zendesk.com/hc/en-us/articles/46220613643789-How-Quora-counts-conversions
order: 4
---

## Who controls the data

Quora says it is the **controller** of data collected through its ad services, not your processor, and relies on legitimate interest under GDPR. The one exception is List Match Audiences: for customer lists you upload, Quora acts as processor and provides data processing terms with EU standard contractual clauses in Ads Manager. Quora users can opt out of tracking by its pixels and of targeted advertising.

Being a controller does not remove your own duty to get consent for the cookies the pixel sets on your site where the law requires it. Quora documents no way to hold the pixel until consent, so load it only after the visitor accepts, through your consent tool or tag manager.

## Cookies

Quora says its pixel matches visitors with third-party cookies, and that blockers and browser limits lose conversions as a result. We did not find a published list of cookie names and lifetimes.

## Advanced Match

Advanced Match sends the visitor's email so Quora can match a conversion when no cookie is present. Email is the only field supported, and it does not work with the image (noscript) pixel.

Add it as a third argument to the init call in the Base Pixel. Quora's examples, with placeholders:

```js
qp('init', 'YOUR_PIXEL_ID', { 'email': 'person@example.com' });
// or, if you hash it yourself:
qp('init', 'YOUR_PIXEL_ID', { 'hashed_email': '<sha256 of the lowercase email with all whitespace removed>' });
```

The pixel hashes plain emails with SHA-256 in the browser before sending. Quora says it deletes the hashed emails once matching is complete. In Google Tag Manager, fill the Quora tag's **Customer Email** field with a variable; GTM supports only unhashed emails, so hashed values need the manual code.

Quora's help pages print these examples with a missing closing quote after the key (`'email:`); the versions above are corrected. Not run by us.
