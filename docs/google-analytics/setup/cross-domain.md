---
title: Track across domains
summary: List every domain in the tag settings so one visitor keeps one ID. Subdomains need nothing; payment providers need the unwanted referrals list instead.
status: proven
checked: 2026-12-23
sources:
  - url: https://support.google.com/analytics/answer/10071811
    quotes:
      - "The tag on each page must use the same tag ID (i.e., the same \"G-\" ID) from the same web data stream."
      - "In the Settings section, click Configure your domains."
      - "To accept a recommendation, click Add."
      - "Add each domain you want to include in cross-domain measurement."
      - "Outbound clicks that would ordinarily trigger an event via enhanced measurement are ignored when the outbound link leads to a domain that you've listed"
      - "Self-referrals may mean that traffic to your site is being attributed incorrectly."
      - "the cookies retain the same IDs as they are passed from one domain to another via a URL parameter (_gl)"
      - "when the user navigates between domains through a link or a form"
      - "You must be an Editor or above"
      - "Verify that the URL in the destination domain contains the linker parameter _gl. For example: https://www.example.com/?_gl=1*abcde5*."
      - "To fix this issue, configure your site to preserve the parameter _gl in redirects."
      - "When the navigation is triggered by JavaScript as opposed to a direct response to a user action."
      - "When competing scripts in the page stop the event propagation before it reaches the document node"
      - "your web server might run into an error, such as returning a 5xx error response code or failing to start a download"
      - "When there is consent, Analytics uses first-party cookies to set IDs"
  - url: https://support.google.com/analytics/answer/10327750
    quotes:
      - "You can configure a maximum of 50 unwanted referrals per data stream."
      - "In the Settings section, click Show all to see all available settings. Click List unwanted referrals."
      - "Third-party payment processors: An ecommerce site that uses a third-party payment processor, and users return to your site after checking out"
      - "This parameter indicates to Analytics that the referrer should not be displayed as a traffic source."
      - "Setting the ignore_referrer parameter to any value (for example: true, false, yes, no, 1, 0) will result in the same behavior"
      - "Because of the last-non-direct-click attribution model, this second session is also attributed to Domain B."
      - "The key event lookback window you choose also applies to session attribution."
  - url: https://developers.google.com/tag-platform/devguides/cross-domain
    quotes:
      - "a user who arrives to your online store and then proceeds to your third-party shopping cart is counted as two separate users"
      - "can only be accessed by pages on the same domain"
      - "The linker parameter is identified in URL query parameters with the key _gl"
      - "Setting the linker parameter overrides any domains configured in Google Analytics Admin"
      - "The linker will listen for clicks on links that point to destination domains"
      - "Linker parameters expire after two minutes"
      - "To measure form data that is sent between multiple domains, set the decorate_forms property to true."
      - "decorate_forms boolean true, false (default)"
      - "we recommend configuring cross-domain measurement on the Admin page of Google Analytics"
      - "add the set commands above the js command"
  - url: https://developers.google.com/analytics/devguides/collection/ga4/tag-options
    quotes:
      - "Setting cookies on the highest level domain possible lets measurement occur across subdomains without extra configuration."
      - "_ga 2 years Used to distinguish users."
order: 9
---

Cookies belong to one domain. When a visitor goes from `example.com` to `example-shop.com`, GA4 counts a second user.[^3] Your own site can then show up as the source of that second visit, in place of the advert that really brought them.[^1]

| Situation | What to do |
|---|---|
| `www.example.com` and `shop.example.com` | Nothing. The cookie is set on `example.com` and covers both,[^4] unless you changed the cookie domain |
| `example.com` and `example-shop.com`, both yours | Cross-domain measurement |
| A payment page you cannot tag, such as PayPal | Unwanted referrals |

## Set up cross-domain measurement

You need the Editor role.[^1]

1. Put the **same** measurement ID on every domain.[^1]
2. Open [[fact:google-analytics#tag_settings_path]].[^1]
3. Click **Configure your domains**. Accept the recommended domains or add each one, including the first.[^1]
4. Save.

Links and forms that lead from one of those domains to another[^1] now carry a `_gl` parameter with the visitor's ID.[^3] They also stop counting as outbound clicks.[^1]

Google recommends the Admin screen. If you must do it in code, put this above `gtag('js', ...)`. It replaces the list in Admin, so include every domain:[^3]

```javascript
gtag('set', 'linker', { domains: ['example.com', 'example-shop.com'] });
```

This configuration example has not been tested on a live property. In code, forms are left out by default. If visitors cross over by submitting one, add `decorate_forms: true`.[^3]

## Test it

1. Click a link from one domain to the other. Do not type the address.
2. The new address should contain `_gl=1*...`.[^1]
3. Compare the `_ga` cookie, which identifies the visitor,[^4] on both domains. The ID in it must match.[^1]

### Check the return trip

Run the test in both directions with analytics storage allowed. Start on a product page, follow the checkout link and return through the order confirmation link. Record the result for each hop separately.[^1][^3]

| Observation | Next check |
|---|---|
| Link works, but the checkout form starts a new visitor | If you set the linker in code, check that it includes `decorate_forms: true`.[^3] |
| The first destination URL contains `_gl`, but the final URL loses it | Inspect each redirect and find the first one that drops the parameter.[^1] |
| The shop and checkout use different visitor IDs even on a fresh click | Compare the measurement IDs, consent state and linker settings on both domains.[^1][^3] |

Removing a payment provider from referral reports changes which source receives credit.[^2] A clean referral report alone cannot confirm that both sites recognized the same visitor.

## When it fails

- **A redirect drops the parameter.** Make the redirect keep `_gl`.[^1]
- **JavaScript moves the visitor.** The ID is added when someone clicks a link. Scripts that navigate by themselves, or stop the click from reaching the document, skip it.[^1]
- **The link is old.** `_gl` expires after two minutes.[^3] Test with a fresh click each time.
- **The destination rejects unknown parameters.** Some servers return an error or fail to start a download, so test downloads too.[^1]
- **Consent was refused.** GA4 sets its cookies only with consent,[^1] so there is no ID to pass.

## Stop payment providers taking the credit

In the same tag settings, click **Show all → List unwanted referrals** and add the provider's domain, such as `paypal.com`. You can list 50 per stream. GA4 then does not show that referrer as a traffic source.[^2] For a single page, the [`ignore_referrer` setting](doc:google-analytics/reference/tag-settings#settings) does the same in code. Send it only when you mean it: any value, even `false`, switches it on.[^2] Do not add real partners, or you lose sight of the traffic they send.

People who came through that domain before the change may stay credited to it until the [lookback window](doc:google-analytics/use/attribution) runs out.[^2]
