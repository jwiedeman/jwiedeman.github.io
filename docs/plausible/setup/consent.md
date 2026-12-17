---
title: Consent and privacy
summary: Plausible sets no cookies and keeps no IP addresses, so its vendor says it can run outside your consent banner; the work is making sure your banner does not block it, excluding your own traffic, and keeping personal data out of URLs and properties.
status: reviewed
checked: 2026-12-16
sources:
  - https://plausible.io/data-policy
  - https://plausible.io/docs/consent-management-platforms
  - https://plausible.io/docs/compliance
  - https://plausible.io/docs/excluding
  - https://plausible.io/docs/excluding-localstorage
  - https://plausible.io/docs/custom-props/introduction
order: 3
---

## What Plausible collects

From each request Plausible reads the IP address and user agent, uses them to build a daily visitor hash and to look up country, region, city, browser, operating system and device type, and then discards them. It stores the page hostname and path, the referrer and campaign tags, engagement measures such as scroll depth and time, and the derived fields, plus any events, properties and revenue you send. Other query parameters are discarded. The hash's salt is deleted every 24 hours. Nothing is written to the visitor's device.

Plausible's position is that this needs no consent under the GDPR and ePrivacy rules and that it can run outside a cookie banner. That is the vendor's view; whether it holds for your site is a question for your own legal advice, and it stops holding if you put personal data into what you send.

## Keep personal data out

The things that break the "no personal data" claim are on your side:

- **URL paths** with emails, names or tokens in them, such as `/users/jane@example.com`. Plausible drops most query parameters but stores the path as sent. Rewrite such paths before the event leaves, with `transformRequest`.
- **Custom properties.** Plausible requires that no personally identifiable information goes into them: no names, emails, user IDs or pseudonymous IDs.
- **UTM tags** that contain an email address or customer number.

## Don't let your banner block it

Many consent tools block every analytics script until the visitor accepts, including cookieless ones. To check, open the site in a private window, ignore the banner and look for your visit in the realtime view. If it is missing, exempt only the Plausible script:

| Consent tool | How |
|---|---|
| Cookiebot (auto-blocking) | Add `data-cookieconsent="ignore"` to the Plausible script tag, and to the inline init script if still needed |
| Usercentrics | Add `data-uc-allowed`, mark the service Essential, or whitelist `plausible.io` |
| OneTrust | Categorize the script as Strictly Necessary |
| Google Tag Manager | In the Plausible tag, **Consent Settings → No additional consent required** |

If you choose to keep Plausible behind your banner anyway, you lose every visitor who does not accept, which removes most of the reason to use it.

## Exclude your own visits

Under **Site settings → Shields** you can block by IP address, country, page and hostname. Blocked hits are dropped before storage and do not count toward your bill. To exclude one browser instead (useful with changing IPs), run `localStorage.plausible_ignore=true` in that browser's console on your site (`delete localStorage.plausible_ignore` undoes it). The WordPress plugin skips logged-in admins on its own.

## Data protection paperwork

Plausible publishes a data processing agreement and says all visitor data is processed and stored in the EU on European-owned infrastructure. Bots are filtered automatically.
