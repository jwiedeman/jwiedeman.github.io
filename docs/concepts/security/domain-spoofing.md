---
title: "Domain and email spoofing"
group: "Attacks and exposure"
order: 8
summary: "Others can pretend to be your domain in email, analytics and ad auctions. What stops each one, and what does not."
status: proven
checked: 2026-12-22
sources:
  - url: https://datatracker.ietf.org/doc/rfc9989/history/
    quotes:
      - "added RFC published event at 2026-05-19"
  - url: https://www.rfc-editor.org/rfc/rfc9989.txt
    quotes:
      - "This document obsoletes RFCs 7489 and 9091."
      - "it does not address the use of visually similar domain names or abuse of the RFC5322.From human-readable display name"
      - "The Domain Owner offers no expression of preference."
      - "The Domain Owner considers such mail to be suspicious."
      - "clear indication that the use of the domain name is not valid"
      - "first by publishing \"p=none\" for at least a month, followed by publishing \"p=quarantine\" for an equally long period of time"
      - "MUST NOT rely solely on SPF to secure a DMARC pass and MUST apply valid DKIM signatures to their messages"
      - "domains that host users who might post messages to mailing lists SHOULD NOT publish Domain Owner Assessment Policies of \"p=reject\""
      - "Removal of the \"pct\" Tag"
      - "Addresses to which aggregate feedback reports are to be sent"
  - url: https://senders.yahooinc.com/best-practices/
    quotes:
      - "Publish a valid DMARC policy with at least p=none - DMARC must pass"
  - url: https://ppc.land/google-analytics-filter-blocks-data-from-domains-not-on-an-approved-list/
    quotes:
      - "the measurement ID sits in tracking code that anyone viewing a page can read"
      - "Hostname Include filters will not be applied to events sent from the Measurement Protocol"
      - "Google Analytics on September 21, 2026 added an Include mode to its hostname data filters"
      - "their hostname rarely matches it"
  - url: https://developers.google.com/analytics/devguides/collection/protocol/ga4/sending-events
    quotes:
      - "Exposing the api_secret allows unauthorized parties to send arbitrary or spam data to your Google Analytics property"
  - url: https://cheatsheetseries.owasp.org/cheatsheets/CORS_Security_Cheat_Sheet.html
    quotes:
      - "Scripts can't change the Origin header"
      - "but any other client can send whatever Origin it likes"
  - url: https://iabtechlab.com/wp-content/uploads/2022/04/Ads.txt-1.1.pdf
    quotes:
      - "Typically the domain of the webpage, or the ID of the mobile app has been falsified"
      - "publicly declare their authorized advertising systems and identifiers within those systems"
  - url: https://developers.cloudflare.com/ssl/edge-certificates/additional-options/certificate-transparency-monitoring/
    quotes:
      - "CT Monitoring does not detect phishing attempts."
---

Nothing on the internet proves by itself that a message, an analytics event or an ad slot belongs to the domain it names. Each of these has its own check, and most are off until you set them up.

| What is faked | What helps |
|---|---|
| Email from your exact domain | DMARC with SPF and DKIM |
| Events in your analytics | A hostname filter, and secrets kept on the server |
| Ad space sold in your name | `ads.txt` |
| A similar-looking domain | Watching and takedown requests; no technical block |

## Email

DMARC is a DNS record that tells mail systems what to do with messages that use your domain and fail the checks. The current standard is RFC 9989. It was published in May 2026[^1] and replaces RFC 7489.[^2]

```text
_dmarc.example.com  TXT  "v=DMARC1; p=none; rua=mailto:dmarc@example.com"
```

`p=none` asks for nothing. With a `rua` address you still get reports. `quarantine` calls failing mail suspicious, and `reject` calls it invalid.[^2] A domain left at `none` is therefore watched and not protected. Yahoo demands at least `none` from bulk senders.[^3]

Marketing email is where the move to `reject` goes wrong. The newsletter tool, the shop's order mail, the CRM and the survey tool all send in your name, and each has to be set up to sign with your domain. Proceed in this order:

1. Publish `p=none` with a reporting address (`rua`), and list every legitimate sender that shows up.
2. Turn on DKIM signing with your own domain in each tool. The standard says that a domain with `p=reject` must not rely on SPF alone.[^2]
3. Go to `quarantine`, then to `reject`. If your staff write to mailing lists from the domain, the standard advises against `reject`, and asks for at least a month at each earlier step if you want it anyway.[^2] If marketing mail has a subdomain of its own, you can use `reject` there and keep a milder policy where staff write.

Do not plan a rollout by percentage. The `pct` tag that many guides mention was removed.[^2] A domain that never sends mail can go straight to `p=reject`.

DMARC protects only your exact domain. It does nothing about lookalike names or a false display name in front of a different address.[^2]

## Analytics

Your measurement ID is in the page source, where anybody can read it and send events to your property without visiting the site. Such events rarely carry your hostname.[^4]

- **Filter by hostname.** Since September 2026, Google Analytics can accept only the domains you list.[^4] [Filter internal and spam traffic](doc:google-analytics/setup/filter-traffic) explains the setup and the risk of forgetting a domain.
- **Protect the API secret.** The filter does not apply to the Measurement Protocol,[^4] and a leaked secret lets others send false data that way.[^5] See [exposed API keys](doc:concepts/security/api-exposure).
- **Do not rely on the hostname alone.** It is one more value in the request, and somebody who targets you can fill in the right one. Compare purchases in analytics with orders in the shop.

The same goes for your own collection endpoint. A browser script cannot falsify the `Origin` header, but any other program can.[^6] Checking it removes accidents and lazy spam, not a determined sender. Visits by automated browsers are a different problem, covered under [bot traffic](doc:concepts/tracking/bot-traffic).

## Advertising

A seller can offer ad space under a false domain. The `ads.txt` file lets a publisher declare in public which advertising systems and accounts may sell its space.[^7] If you show programmatic ads, publish it at `https://example.com/ads.txt` and remove former partners. If you buy ads, ask for inventory from authorized sellers only, and look at the list of domains where your ads ran.

## Lookalike domains

No setting prevents someone from registering `examp1e.com`. [Certificate Transparency](doc:concepts/security/certificate-transparency) logs can be searched for such names, but the ordinary alert for your domain does not report them.[^8] Report a copy to its host and registrar. Register the few variants that people really mistype, forward them over [HTTPS](doc:concepts/security/missing-https), and give each the DMARC record of a domain that sends no mail.
