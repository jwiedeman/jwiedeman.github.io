---
title: Install
summary: Copy the snippet with your project token from the Setup Guide, paste it before the closing head tag on every page, and run the installation check; single-page apps need automatic tracking turned off and manual track calls.
status: reviewed
checked: 2026-12-16
sources:
  - https://www.gosquared.com/support/articles/8158364706-getting-started-with-gosquared-analytics
  - https://www.gosquared.com/docs/javascript-tracking-code/configuration/
  - https://www.gosquared.com/docs/javascript-tracking-code/track-pageviews/
  - https://www.gosquared.com/support/articles/478214721-optimising-tracking-for-single-page-applications
  - https://www.gosquared.com/support/articles/2116887-using-gosquared-with-content-security-policy
  - https://www.gosquared.com/support/articles/64123764-troubleshooting-visitors-not-appearing
order: 1
---

## 1. Copy the snippet

In GoSquared, open **Setup Guide** in the sidebar and choose **Install on your site**. The code contains your project token. It looks like this:

```html
<script>
  !function(g,s,q,r,d){r=g[r]=g[r]||function(){(r.q=r.q||[]).push(
  arguments)};d=s.createElement(q);q=s.getElementsByTagName(q)[0];
  d.src='//d1l6p2sc9645hc.cloudfront.net/gosquared.js';q.parentNode.
  insertBefore(d,q)}(window,document,'script','_gs');

  _gs('GSN-123456-A');
  _gs('set', 'anonymizeIP', true);
</script>
```

Use the copy from your account; `GSN-123456-A` is a placeholder. The second line is optional and is explained in [Consent and privacy](doc:gosquared/setup/consent).

## 2. Add it to every page

Paste it just before `</head>` in a template that every page includes. It loads asynchronously and does not block the page. Plugins exist for WordPress, Webflow, Squarespace, Shopify and other platforms if you prefer not to edit code.

## 3. Check it

Save, load your site, then click **Check Installation** in the Setup Guide. Your visit should also appear in the **Now** dashboard within seconds. If it does not, turn off your ad blocker: Ghostery, uBlock and similar extensions stop the script.

Pages on `localhost` or `file://` are ignored unless you add `_gs('set', 'trackLocal', true)`, which keeps development out of your stats.

## Content security policy

Allow `https://d1l6p2sc9645hc.cloudfront.net` and `https://*.gosquared.com` in `script-src`. Live chat needs more hosts; GoSquared keeps the list in its CSP article and says it changes.

## Single-page apps

The tracker records one page view per page load. In an app that changes views without reloading, turn automatic tracking off and record each view yourself:

```js
_gs('GSN-123456-A', false);              // no automatic page view
_gs('track');                             // current URL and title
_gs('track', '/pricing', 'Pricing');      // or a path and title you choose
```

Call `_gs('track')` from your router after each view change. Without this, visitor feeds, Smart Groups based on viewed URLs, and chat messages tied to pages do not update. Samples follow GoSquared's documentation; we have not run them.
