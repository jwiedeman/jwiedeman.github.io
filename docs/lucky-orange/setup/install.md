---
title: Install
summary: Add the one-line lo.js script with your site ID just before the closing head tag on every page, allow it through your Content Security Policy, and confirm with Check Tracking Code Status.
status: reviewed
checked: 2026-12-16
sources:
  - https://developers.luckyorange.com/libraries/browser
  - https://developers.luckyorange.com/libraries/browser/content-security-policy
  - https://help-preview.luckyorange.com/article/272-how-to-place-your-tracking-code-standard-copy-paste
  - https://help-preview.luckyorange.com/article/284-how-to-check-if-lucky-orange-was-installed-correctly
  - https://help-preview.luckyorange.com/article/460-what-platforms-aren-t-compatible-with-lucky-orange
order: 1
---

## 1. Get the code

Account Owners and Admins can see the tracking code in three places: the code icon at the top right, the **Install Lucky Orange** card on **Overview**, and **Settings → Sites → View Details**. The Shopify app places it for you.

The code is one line:

```html
<script async defer src="https://tools.luckyorange.com/core/lo.js?site-id=YOUR-SITE-ID"></script>
```

`YOUR-SITE-ID` is a placeholder; copy the real line from your account. We have not run this sample.

## 2. Add it to every page

Paste it just before `</head>`. If your site uses a shared template, once is enough; hand-built pages need it on each page. The site builder picker on this page shows each builder's steps. An npm package for the browser is announced as "coming soon".

In Google Tag Manager, a Custom HTML tag with the line works. If you also call the API from GTM, use ES5 syntax (no `async` arrow functions), as Lucky Orange's developer guide shows.

## 3. Content Security Policy

| Directive | Add |
|---|---|
| `script-src` | `https://tools.luckyorange.com` and, for heatmaps, `https://lucky-orange-public.storage.googleapis.com` |
| `connect-src` | `https://*.luckyorange.com https://pubsub.googleapis.com wss://*.visitors.live` |
| `worker-src` | `blob:` |

If live chat, surveys, announcements or live visitors do not work, also add `wss://realtime.luckyorange.com/mqtt` to `connect-src`. The Google domain is a fallback for when Lucky Orange's own ingestion is down.

## 4. Check it

Click the code icon, then **Check Tracking Code Status**. It reports success, **Tracking code not detected**, or **No URL provided**, in which case add the site URL in **Settings → Sites** and check again.

For more detail, set `localStorage.setItem('debug', '*')` in your browser console and reload; the script logs `[LO]` messages.

## Where it does not work

AMP pages, native mobile apps, Cordova, Ionic, Electron, Flutter, Shadow DOM frameworks such as Lit and Polymer, and hosted platforms that forbid custom JavaScript, including Google Sites, Notion, Etsy and Canva. Tumblr accepts the code but its CSP blocks tracking.
