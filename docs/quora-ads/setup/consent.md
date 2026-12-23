---
title: Privacy and advanced match
summary: The Quora Pixel has no consent setting and stores the ad click ID in a cookie as soon as it loads, so hold the script itself until consent; Advanced Match adds a hashed email, and a blank one breaks the pixel.
status: proven
checked: 2026-12-22
sources:
  - url: https://a.quora.com/qevents.js
    quotes:
      - 'document.cookie=g+"="+t+"; max-age="+w+"; path=/; SameSite=Lax; Secure"'
      - 'null==window.qp.qp&&(window.qp.qp=e.quoraPixelHelper,a(),h()'
      - 'return t=t.toLowerCase(),-1!=t.indexOf("+")&&-1==t.search(e)&&(t=t.replace(r,"@"))'
      - 't.endsWith("@gmail.com")&&(t=t.slice(0,-n).replace(/\./g,"")+"@gmail.com")'
      - '||!y.validateEmail(e))throw new Error("Quora Pixel Error: The third argument passed to qp is invalid.");e=y.sha256HexDigest(e)'
      - 't.hashed_email!==undefined&&("string"!=typeof(e=t.hashed_email)||!y.validateSHA256(e))'
      - 'throw new Error("Quora Pixel Error: Base pixel code is not installed properly.")'
  - url: https://github.com/quora/quora-capi-tag/blob/main/template.tpl
    quotes:
      - '"defaultValue": "optional"'
      - '"displayValue": "Always send"'
      - "Only send when ad_storage consent is granted"
  - url: https://business.quora.com/resources/quora-pixel-explained
    quotes:
      - "Advanced Match passes back hashed user emails to Quora's system to help us better match your conversion events to Quora users when a cookie is not present"
  - url: https://github.com/segmentio/action-destinations/blob/main/packages/destination-actions/src/destinations/quora/trackConversion/fields.ts
    quotes:
      - "User identifiers and attributes. Sent to Quora as plaintext (not hashed)."
order: 4
---

## Hold the script, not the event

The pixel has no consent mode. We read the script Quora serves on 22 December 2026 and found nothing in it that checks a consent signal. When it loads, it immediately stores a `quora_qclid` cookie if the page URL carries a Quora click ID, and starts listening for page changes.[^1]

Blocking only your conversion events is therefore not enough. Load the Base Pixel itself after the visitor accepts advertising cookies, through your consent tool or your tag manager's consent settings. The reason is on the page about the [ePrivacy Directive](doc:concepts/compliance/eprivacy-directive).

One cost to plan for: if the visitor accepts on a later page, the click ID is no longer in the URL and the pixel cannot store it. Loading the pixel as soon as consent is given, on the landing page, avoids that.

Quora's server-side Google Tag Manager tag does have a **Consent** field, but it is set to **Always send**. Change it to send only when `ad_storage` is granted.[^2]

## Advanced Match

Advanced Match sends a hashed email with each pixel event, so that Quora can match a conversion when there is no cookie.[^3] It is a third argument to the `init` call in the Base Pixel:

```js
qp('init', 'YOUR_PIXEL_ID', { email: 'person@example.com' });
// or, if you hash it yourself:
qp('init', 'YOUR_PIXEL_ID', { hashed_email: '<64-character SHA-256>' });
```

These calls follow the script's source; we did not run them against a live account.

**Never pass an empty value.** The script throws an error if `email` is not a valid address or `hashed_email` is not a 64-character hash. The pixel is then not set up at all, and every later event fails with "Base pixel code is not installed properly".[^1] A template that prints `email: ''` for logged-out visitors loses all of their data. Leave the third argument out unless you have an address.

**If you hash it yourself, clean the address the way the pixel does.** Before hashing, the script lowercases it, removes a `+tag` before the `@`, and removes dots from the name in `@gmail.com` addresses.[^1] A plain hash of `Jo.Smith+shop@gmail.com` will not equal the pixel's hash of the same person. Letting the pixel hash is simpler.

The [Conversion API](doc:quora-ads/setup/server-side) is different: Segment's integration sends emails and phone numbers there unhashed.[^4] Cover that in your privacy notice, and do not send them for visitors who declined.
