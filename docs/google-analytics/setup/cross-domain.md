---
title: Track across domains
summary: List every domain in the tag settings so one visitor keeps one ID. Subdomains need nothing; payment providers need the unwanted referrals list instead.
status: reviewed
checked: 2026-12-16
sources:
  - https://support.google.com/analytics/answer/10071811
  - https://support.google.com/analytics/answer/10327750
  - https://developers.google.com/tag-platform/devguides/cross-domain
  - https://developers.google.com/analytics/devguides/collection/ga4/tag-options
order: 9
---

Cookies belong to one domain. When a visitor goes from `example.com` to `example-shop.com`, GA4 sees a new person who was referred by your own site, and the advert that brought them loses the credit.

| Situation | What to do |
|---|---|
| `www.example.com` and `shop.example.com` | Nothing. The cookie is set on `example.com` and covers both |
| `example.com` and `example-shop.com`, both yours | Cross-domain measurement |
| A payment page you cannot tag, such as PayPal | Unwanted referrals |

## Set up cross-domain measurement

1. Put the **same** measurement ID on every domain.
2. Open [[fact:google-analytics#tag_settings_path]].
3. Click **Configure your domains**. Accept the recommended domains or add each one, including the first.
4. Save.

Links between those domains now carry a `_gl` parameter with the visitor's ID. They also stop counting as outbound clicks.

If you must do it in code, put this above `gtag('js', ...)`. It replaces the list in Admin, so include every domain:

```javascript
gtag('set', 'linker', { domains: ['example.com', 'example-shop.com'] });
```

## Test it

1. Click a link from one domain to the other. Do not type the address.
2. The new address should contain `_gl=1*...`.
3. Compare the `_ga` cookie on both domains. The last two numbers must match.

## When it fails

- **A redirect drops the parameter.** Make the redirect keep the query string.
- **JavaScript moves the visitor.** The ID is added on a real click on a link, or on a form. Scripts that set `location.href`, or stop the click from reaching the document, skip it.
- **The link is old.** `_gl` expires after two minutes, so copied links do not merge strangers.
- **The destination rejects unknown parameters.** Some servers return an error. Test downloads too.
- **Consent was refused.** There is no cookie to pass.

## Stop payment providers taking the credit

In the same tag settings, click **Show all → List unwanted referrals** and add the provider's domain, such as `paypal.com`. You can list 50 per stream. GA4 then ignores that referrer and keeps the original source. Do not add real partners, or you lose sight of the traffic they send.

People who came through that domain before the change may stay credited to it until the [lookback window](doc:google-analytics/use/attribution) runs out.
