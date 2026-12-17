---
title: Consent
summary: In Settings → Data Collection → Visitor Consent choose AdRoll's banner, your own banner, or no banner; with no banner AdRoll does not track visitors from the EU, UK, Brazil or Quebec at all.
status: reviewed
checked: 2026-12-16
sources:
  - https://help.adroll.com/hc/en-us/articles/360007485291-Choose-how-you-gather-Visitor-Consent
  - https://help.adroll.com/hc/en-us/articles/360003797191-Custom-Existing-Cookie-Consent-Banners
  - https://help.adroll.com/hc/en-us/articles/211846018-What-is-the-AdRoll-Pixel
  - https://help.adroll.com/hc/en-us/articles/41884863792525-Opt-In-to-Cross-Device-Tracking-for-AdRoll
  - https://help.adroll.com/hc/en-us/articles/7286000097805-Email-Data-Collection-Opt-in-How-does-AdRoll-collect-emails
  - https://help.adroll.com/hc/en-us/articles/21402369325069-AdRoll-Cookies-and-Opt-Out-Options
order: 4
---

AdRoll makes you pick a consent option before it shows the pixel code. Set it in [[fact:adroll#consent_path]].

| Option | What visitors see | Effect |
|---|---|---|
| **AdRoll's banner** (default) | A NextRoll-branded box, bottom right, with **Decline All** and **Allow All**, shown only to visitors from the EU, UK, Brazil and Quebec | Free, no code. Registered with the IAB Europe Transparency and Consent Framework. Covers only NextRoll's cookies, not your other tags |
| **Use your existing banner** | Only your own consent tool | Takes effect at once. You must hold the pixel until the visitor agrees |
| **No banner** | Nothing | AdRoll does not track or target any visitor from those regions. Not allowed if your company is based there |

If you already run a consent tool and leave the default selected, visitors see two banners.

## When AdRoll expects a banner

AdRoll requires one if your company is in the EU, UK, Brazil or Canada, or if any of these is true: at least 10% of your traffic comes from those regions, you target them, you accept their currencies, or your site is translated into their languages. This is AdRoll's contractual rule, not legal advice; your own law may ask for more.

## Using your own banner

AdRoll's conditions for a custom banner:

1. Do not load the pixel until the visitor clicks accept. In Tag Manager, fire the AdRoll tag on your consent tool's "advertising allowed" trigger.
2. Name AdRoll in the banner or the page it links to, and link to the NextRoll privacy notice.
3. Say the cookies are for advertising and personalization.
4. AdRoll recommends a consent tool registered with the IAB TCF v2.2.

AdRoll names Cookiebot, OneTrust, TrustArc, Civic Cookie Control and Evidon as supported tools.

## Data you can switch on

Two options in **Settings → Data Collection → Opt-ins** send more personal data and need a line in your privacy notice:

- **Email collection.** The pixel picks up email addresses typed into forms you approve. AdRoll keeps a hashed copy permanently and uses it for all its advertisers' targeting. Without it, AdRoll says conversion reporting is less accurate and the granular conversion report has no emails.
- **Cross-device tracking.** AdRoll hashes collected emails to link one person's devices.

People can opt out of AdRoll's ads through the AdChoices icon on its ads and through the NAI, DAA, DAAC and EDAA opt-out pages.
