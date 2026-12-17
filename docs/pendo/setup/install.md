---
title: Install
summary: Copy the install script from Install Settings, add it to every page (split in two for single-page apps), call pendo.initialize() with a stable visitor ID and account ID, and check with pendo.validateEnvironment().
status: reviewed
checked: 2026-12-16
sources:
  - https://support.pendo.io/hc/en-us/articles/17606624107931-Install-Pendo-on-a-multi-page-web-application
  - https://support.pendo.io/hc/en-us/articles/360031862272-Install-Pendo-on-a-single-page-web-application
  - https://support.pendo.io/hc/en-us/articles/21326198721563-Choose-IDs-and-metadata
  - https://support.pendo.io/hc/en-us/articles/18031691072667-Troubleshoot-installation-for-a-Pendo-implementation-that-uses-the-install-script
  - https://support.pendo.io/hc/en-us/articles/360041032971-Cookies-and-local-storage
  - https://support.pendo.io/hc/en-us/articles/23335876011803-Events-overview
order: 2
---

## 1. Decide the IDs first

Choose the **visitor ID** (a stable, unique user ID; an email works only if it never changes) and the **account ID** (the customer company) before installing. Changing either later creates new records with no history and no record of guides already seen. See [identify visitors and accounts](doc:pendo/setup/user-id).

## 2. Copy the install script

A subscription admin finds it at [[fact:pendo#install_path]]. It already contains the app's API key. The top half loads `pendo.js` from `cdn.pendo.io`; the bottom half calls `pendo.initialize()`.

## 3. Add it to the app

**Multi-page apps:** paste the whole script into the shared HTML template so it runs on every page, with the IDs filled in by your server-side template.

**Single-page apps:** put the loader half in `index.html`, then call initialize from your app code once the user is known:

```javascript
pendo.initialize({
  visitor: { id: user.id, email: user.email, full_name: user.name, role: user.role },
  account: { id: account.id, name: account.name, is_paying: account.paying },
});
```

Not run; field names follow Pendo's template. Never send `null` values or field names with spaces; leave a field out instead.

If you must start Pendo before log-in, call `pendo.initialize()` with no visitor ID (Pendo makes an anonymous one) and `pendo.identify({ visitor: {...}, account: {...} })` after log-in. Calling `initialize()` a second time with the real ID instead creates two unconnected visitors.

## 4. Check it

1. Sign in to your app and run `pendo.validateEnvironment()` in the browser console. It prints the visitor, account and metadata Pendo received.
2. In Pendo, open the app's **Raw Events** tab in Subscription settings. Events usually appear within a minute; reports can take up to two hours. On busy apps this tab shows a sample.

## Storage

Web SDK 2.28.0 and later store the visitor ID and state in localStorage and fall back to first-party cookies. To share an anonymous ID across subdomains, add `cookieDomain: '.example.com'` to the install script.

## Other ways in

Pendo also installs through a browser extension (for third-party apps you do not control), mobile SDKs, Twilio Segment, and integrations for Salesforce and other platforms. Use one method per app.
