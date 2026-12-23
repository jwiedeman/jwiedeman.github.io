---
title: Track across domains
summary: List every domain in the tag settings so one visitor keeps one ID. Subdomains need nothing; payment providers need the unwanted referrals list instead.
status: reviewed
checked: 2026-12-16
sources:
  - https://support.google.com/analytics/answer/10071811
  - https://support.google.com/analytics/answer/10327750
  - url: https://developers.google.com/tag-platform/devguides/cross-domain
    quotes:
      - "a user who arrives to your online store and then proceeds to your third-party shopping cart is counted as two separate users"
      - "The linker parameter is identified in URL query parameters with the key _gl"
      - "Setting the linker parameter overrides any domains configured in Google Analytics Admin"
      - "The linker will listen for clicks on links that point to destination domains"
      - "Linker parameters expire after two minutes"
      - "To measure form data that is sent between multiple domains, set the decorate_forms property to true."
      - "we recommend configuring cross-domain measurement on the Admin page of Google Analytics"
      - "add the set commands above the js command"
  - url: https://developers.google.com/analytics/devguides/collection/ga4/tag-options
    quotes:
      - "Setting cookies on the highest level domain possible lets measurement occur across subdomains without extra configuration."
order: 9
---

Cookies belong to one domain. When a visitor goes from `example.com` to `example-shop.com`, GA4 counts a second user[^3] who was referred by your own site, and the advert that brought them loses the credit.

| Situation | What to do |
|---|---|
| `www.example.com` and `shop.example.com` | Nothing. The cookie is set on `example.com` and covers both[^4] |
| `example.com` and `example-shop.com`, both yours | Cross-domain measurement |
| A payment page you cannot tag, such as PayPal | Unwanted referrals |

## Set up cross-domain measurement

1. Put the **same** measurement ID on every domain.
2. Open [[fact:google-analytics#tag_settings_path]].
3. Click **Configure your domains**. Accept the recommended domains or add each one, including the first.
4. Save.

Links between those domains now carry a `_gl` parameter with the visitor's ID.[^3] They also stop counting as outbound clicks.

Google recommends the Admin screen. If you must do it in code, put this above `gtag('js', ...)`. It replaces the list in Admin, so include every domain:[^3]

```javascript
gtag('set', 'linker', { domains: ['example.com', 'example-shop.com'] });
```

If visitors cross over by submitting a form, add `decorate_forms: true`. It is off by default.[^3]

## Test it

1. Click a link from one domain to the other. Do not type the address.
2. The new address should contain `_gl=1*...`.
3. Compare the `_ga` cookie on both domains. The last two numbers must match.

## When it fails

- **A redirect drops the parameter.** Make the redirect keep the query string.
- **JavaScript moves the visitor.** The ID is added when someone clicks a link.[^3] Scripts that set `location.href`, or stop the click from reaching the document, skip it.
- **The link is old.** `_gl` expires after two minutes,[^3] so copied links do not merge strangers.
- **The destination rejects unknown parameters.** Some servers return an error. Test downloads too.
- **Consent was refused.** There is no cookie to pass.

## Stop payment providers taking the credit

In the same tag settings, click **Show all → List unwanted referrals** and add the provider's domain, such as `paypal.com`. You can list 50 per stream. GA4 then ignores that referrer and keeps the original source. For a single page, the [`ignore_referrer` setting](doc:google-analytics/reference/tag-settings#settings) does the same in code. Send it only when it is `true`: Google warns that any value, even `false`, switches it on.[^2] Do not add real partners, or you lose sight of the traffic they send.

People who came through that domain before the change may stay credited to it until the [lookback window](doc:google-analytics/use/attribution) runs out.
