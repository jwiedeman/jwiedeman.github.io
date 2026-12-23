---
title: "Attribution problems"
group: "Identity and attribution"
order: 1
summary: "Why visits show up as direct, or credited to the wrong source: lost referrers, dropped parameters, stripped click IDs and payment pages, with a test for each."
status: proven
checked: 2026-12-22
sources:
  - url: https://plausible.io/docs/top-referrers
    quotes:
      - "These are typically clicks from emails, documents, instant messengers, mobile apps or bookmarks."
      - "the redirect must keep the query string"
      - "shows as Direct / None when there's no referrer"
      - "If a visitor spends more than 30 minutes on the payment page, their return starts a new visit."
      - "Referral sources are counted only when they start a new visit on your site."
      - "pageviews with UTM parameters will not update the attribution"
  - url: https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Referrer-Policy
    quotes:
      - "This is the default policy if no policy is specified"
      - "Send only the origin for cross-origin requests"
      - "Don't send the Referer header to less secure destinations (HTTPS→HTTP)."
      - "Alternatively, you can set a noreferrer link relation"
  - url: https://webkit.org/blog/15697/private-browsing-2-0/
    quotes:
      - "Safari removes a subset of query parameters that have been identified as being used for pervasive cross-site tracking granular to users or clicks."
      - "a parameter that's only used for campaign attribution, as opposed to click or user-level tracking. Safari allows such parameters to pass through."
      - "all third-party scripts that attempt to read the full URL"
      - "All of the new privacy protections in Private Browsing are also available in regular browsing."
  - url: https://firefox-source-docs.mozilla.org/toolkit/components/antitracking/anti-tracking/query-stripping/index.html
    quotes:
      - "Query stripping is enabled in release in ETP strict with an initial list"
      - "vero_id _hsenc mkt_tok fbclid"
      - "mc_eid oly_anon_id oly_enc_id"
      - "Brave also has a list-based query parameter stripping mechanism."
  - url: https://docs.stripe.com/payments/checkout/analyze-conversion-funnel
    quotes:
      - "Add checkout .stripe .com to your referral exclusion list."
  - url: https://matomo.org/faq/general/faq_106/
    quotes:
      - "Matomo uses Last Non-Direct attribution by default"
  - url: https://matomo.org/faq/general/faq_36/
    quotes:
      - "A visitor arrives through a new campaign source, including updated campaign parameters or advertising click IDs."
  - url: https://webkit.org/blog/17333/webkit-features-in-safari-26-0/
    quotes:
      - "Safari prevents known fingerprinting scripts from reading state that could be used for navigational tracking, such as query parameters"
---

An analytics tool learns where a visit came from in two ways: the referrer the browser sends, and the parameters in the landing page address. Every wrong source is a failure of one of those, or a visit that started again halfway. Start from the symptom.

| Symptom | Likely cause |
|---|---|
| Too much direct traffic | [Links without a referrer or tags](#visits-that-arrive-with-no-source) |
| A campaign has clicks in the ad account but few visits | [A redirect dropped the parameters](#parameters-lost-in-a-redirect) |
| Click IDs missing while campaign names arrive | [The browser stripped them](#click-ids-removed-by-the-browser) |
| Sales credited to PayPal, Stripe or a bank | [The payment page became the source](#payment-pages-that-take-the-credit) |
| Your own site listed as a source | [Tagged internal links or a second domain](#your-own-site-as-a-source) |

## Visits that arrive with no source

"Direct" means unknown. Clicks from email programs, documents, messaging and mobile apps usually send no referrer, and are counted with typed addresses and bookmarks.[^1] A link marked `rel="noreferrer"` sends none either, and by default neither does a link from an HTTPS page to an HTTP one.[^2]

When a referrer does arrive from another site, the browser default is to send only the domain, not the page.[^2] A partner's link shows as `partner.example`, and no setting on your side reveals which article it was in.

The cure is to tag every link you control with campaign parameters. The names and rules are in [campaign links](doc:google-analytics/use/campaign-links).

## Parameters lost in a redirect

If the tagged address redirects, for example to `www` or to a language version, the redirect must carry the query string along. Otherwise the parameters never reach the page where the tag runs, and the visit falls back to its referrer or to direct.[^1] Test with the real campaign address:

```bash
curl -sIL "https://example.com/sale?utm_source=test&gclid=TeSt123" | grep -i "^location"
```

Every `location` line should still contain both parameters, with capitals intact. No output means there is no redirect. Test each short link, country redirect and tracking template you use. This command does not follow redirects made by JavaScript, so also click the link and look at the final address.

## Click IDs removed by the browser

Some browsers delete parameters that identify a person or a single click, and leave campaign parameters alone.

- **Safari** does this in Private Browsing, and in normal browsing if the user turns on the advanced protection setting. Parameters used only for campaign names stay in the address, but scripts loaded from another company's domain are shown the address with no parameters at all.[^3]
- **Firefox** does it when tracking protection is set to Strict, from a published list that includes `fbclid` and `mc_eid`.[^4]
- **Brave** also strips parameters from a list.[^4]

Since version 26, Safari also stops scripts it knows to be used for fingerprinting from reading the address parameters at all.[^8]

Send `utm_` parameters as well as click IDs. When only the ID is removed, you still know the campaign, although the ad platform cannot match the individual click. Where Safari hides the whole query from the script, neither arrives that way, but your own server still receives the campaign parameters.

## Payment pages that take the credit

A buyer leaves for a payment page and returns to your "thank you" page with the payment company as the referrer. Tools differ in what happens next. In Plausible, a source counts only when it starts a new visit, so the original keeps the credit unless the buyer spends more than 30 minutes on the payment page.[^1] Stripe's guide for Google Analytics tells you to add its checkout domain to the referral exclusion list.[^5]

If your tool needs such a list, add every payment, login and booking domain your visitors pass through. In Google Analytics the setting is called [unwanted referrals](doc:google-analytics/setup/cross-domain).

## Your own site as a source

Campaign parameters on links between your own pages can replace the real source. Matomo starts a new visit, credited to the new campaign.[^7] Plausible ignores them while a visit is active, but a visitor who clicks one after 30 idle minutes is credited to it.[^1] Search your templates and banners for `utm_` and remove them; measure those clicks with an event.

If the source is another domain you own, the visitor's ID is not crossing over. Set up [cross-domain tracking](doc:concepts/tracking/cross-domain-tracking).

## When nothing is broken

- **Direct looks too small.** Some tools skip direct visits when giving credit. Matomo by default credits the last source that was not direct.[^6]
- **Two platforms claim one sale.** Each uses its own [attribution window](doc:concepts/tracking/attribution-windows) and sees only its own ads.
- **One visit has two sources.** It was probably [split into two sessions](doc:concepts/tracking/session-stitching).

Fixes apply to new visits only. Note the date you made them, or the drop in direct traffic will look like a change in your audience.
