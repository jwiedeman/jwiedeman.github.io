---
title: Privacy, consent and identity
summary: Umami's tracker sets no cookies but hashes IP and user agent into a session ID that lasts a calendar month by default; Distinct IDs and session data link visits to your users, which brings personal data and consent back into scope.
status: reviewed
checked: 2026-12-16
sources:
  - https://umami.is/docs/faq
  - https://umami.is/docs/distinct-ids
  - https://umami.is/docs/tracker-configuration
  - https://umami.is/docs/environment-variables
  - https://github.com/umami-software/umami/blob/master/src/lib/crypto.ts
  - https://github.com/umami-software/umami/blob/master/src/lib/collection-session.ts
order: 4
---

## What the tracker does

The script sets no cookies. It sends the URL, title, referrer, screen size, language and hostname with each hit. The server derives browser, operating system, device and approximate location, and computes a session ID as a hash of the website ID, IP address, user agent and a salt. Umami's FAQ says GDPR compliance depends on how you configure and use it, and leaves the cookie-notice question to the rest of your site.

## How long one browser keeps the same ID

That depends on the salt:

| Setting | Session ID changes |
|---|---|
| Default | At the start of each calendar month |
| `SALT_ROTATION=day` or `week` (self-hosted) | Daily or weekly |
| `data-salt-rotation="hourly"` or `"daily"` on the tag (Cloud, or self-hosted with `ENABLE_CLIENT_SALT`) | That often; a client salt can only split sessions further |
| `SALT_ROTATION` set to any other string | Never; the salt is fixed |

Separately, a visit inside a session ends after 30 minutes without activity.

Shorter rotation means less linkage and fewer recognized returning visitors. If your legal basis depends on not keeping a persistent identifier, choose daily rotation and say so in your notice.

## Distinct IDs

A Distinct ID is your own identifier for a logged-in user, up to 50 characters. It links sessions across visits and devices and enables user-level journeys and retention.

```html
<script defer src="https://analytics.example.com/script.js" data-website-id="WEBSITE_ID" data-distinct-id="USER_ID"></script>
```

In a single-page app, call `umami.identify('USER_ID')` after login; `umami.identify('USER_ID', { plan: 'pro' })` also stores session data. Umami's own examples use email addresses, but the value appears in your page's HTML and in the dashboard: use an internal ID or a hash instead. Once you identify users, the analytics data is personal data, and consent rules for your visitors apply to it.

## Other controls

- `data-do-not-track="true"` honors the browser's Do Not Track signal where it still exists.
- `data-exclude-search` and `data-exclude-hash` keep query strings and fragments, which often carry emails or tokens, out of stored URLs.
- `data-before-send` can rewrite or drop any payload before it leaves the browser.

## Consent banners

If you decide Umami may run without consent, check that your consent tool does not auto-block the script. If you decide it needs consent, load the script only after the visitor agrees. We found no built-in consent mode in Umami's documentation.
