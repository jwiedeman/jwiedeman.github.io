---
title: Install
summary: Create a property and a web data stream, then put the Google tag on every page. Data appears in Realtime within about 30 minutes.
status: reviewed
checked: 2026-12-16
sources:
  - https://support.google.com/analytics/answer/9304153
  - url: https://developers.google.com/tag-platform/gtagjs/install
    quotes:
      - "Place the Google tag snippet immediately after the opening <head> HTML tag on every page you want to measure."
      - "is deprecated and no longer included in default installation snippets"
      - "will continue to work for backward compatibility"
  - url: https://developers.google.com/tag-platform/gtagjs/reference
    quotes:
      - "you do not need to retag your website"
  - https://support.google.com/tagmanager/answer/17079602
  - url: https://developers.google.com/tag-platform/security/guides/csp
    quotes:
      - "To use Google Analytics without any Ads features, the CSP must allow the following:"
      - "https://www.googletagmanager.com https://*.google-analytics.com https://*.google.com"
      - "There are several ways to do this, such as using a nonce or a hash."
  - https://firebase.google.com/docs/analytics/get-started
  - url: https://developers.google.com/analytics/devguides/collection/ga4/troubleshoot
    quotes:
      - "Data should start appearing in the Realtime report within minutes of the tag being correctly fired."
      - "Most data in standard reports takes 24-48 hours to be fully processed and available."
  - url: https://developers.google.com/analytics/devguides/collection/ga4/validate-ecommerce
    quotes:
      - "make sure you use the Google tag (gtag.js) or Google Tag Manager, but not both"
order: 2
---

## 1. Create the property and stream

1. Go to [analytics.google.com](https://analytics.google.com). In **Admin**, click **Create → Account** if you have none, otherwise **Create → Property**.
2. Enter a name, time zone and currency, then finish the questions about your business.
3. Choose **Web**, enter your site address and a stream name, leave **Enhanced measurement** on, and click **Create stream**.
4. Copy the **Measurement ID** (`G-XXXXXXX`). You can find it again in [[fact:google-analytics#streams_path]].

## 2. Add the tag

Use exactly one of these. Two at once count some events twice.[^8]

### A. Your site builder has a Google Analytics field

Paste the measurement ID there and stop. Do not add the code as well.

### B. Google Tag Manager

Add the measurement ID as a Google tag inside your container. The steps are in [Google Tag Manager: the Google tag](doc:google-tag-manager/setup/google-tag). Do not also paste the code below.

### C. Code on the page

In the stream's details, choose **View tag instructions → Install manually** and copy the snippet. Paste it directly after the opening `<head>` tag of every page.[^2]

There are two versions of the snippet in use. The current one, introduced with Google's 2026 merge of the Google tag and Tag Manager, has no `config` line:[^2]

```html
<!-- Google tag -->
<script async src="https://www.googletagmanager.com/gtm.js?id=G-XXXXXXX"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
</script>
```

Older sites have this one. Google has deprecated the `config` command but says existing snippets keep working, so there is no need to replace it:[^3]

```html
<!-- Google tag (gtag.js) -->
<script async src="https://www.googletagmanager.com/gtag/js?id=G-XXXXXXX"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'G-XXXXXXX');
</script>
```

Settings that used to go in `config` now belong in the tag's settings screen, or in `gtag('set', ...)` placed above `gtag('js', ...)`. The available settings are in [tag settings and cookies](doc:google-analytics/reference/tag-settings).

## 3. Check it

1. Open your site in a browser without an ad blocker.
2. In Analytics, open **Reports → Realtime**. Your visit should appear. Data usually shows within minutes of the tag firing,[^7] but collection can take up to 30 minutes to begin on a new stream.[^1]
3. If it does not, follow [Debugging](doc:google-analytics/troubleshoot/debugging).

Standard reports stay empty at first. That is normal: most of their data takes [[fact:google-analytics#processing_time]] to process.[^7]

## Content Security Policy

If your site sends a `Content-Security-Policy` header, allow these. Otherwise the browser blocks the tag, and only the developer console says so:[^5]

| Directive | Value |
|---|---|
| `script-src-elem` | `https://www.googletagmanager.com` |
| `img-src` | `https://www.googletagmanager.com https://*.google-analytics.com` |
| `connect-src` | `https://www.googletagmanager.com https://*.google-analytics.com https://*.google.com` |

The inline script needs a nonce or hash as well.[^5] Linking Google Ads or turning on advertising features needs more domains; Google's [CSP guide](https://developers.google.com/tag-platform/security/guides/csp) lists them.

## Apps

iOS and Android apps use the Google Analytics for Firebase SDK, not this tag. Add an app stream in the same property and follow [Firebase's guide](https://firebase.google.com/docs/analytics/get-started). Adding the stream creates a Firebase project and links it if you have none.

## Next

Plain installation records visits, not results. Add [events](doc:google-analytics/setup/track-events) and mark the important ones as [key events](doc:google-analytics/setup/key-events).
