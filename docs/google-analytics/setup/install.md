---
title: Install
summary: Create a property and a web data stream, then put the Google tag on every page. Visits usually show in Realtime within minutes.
status: proven
checked: 2026-12-23
sources:
  - url: https://support.google.com/analytics/answer/9304153
    quotes:
      - "In Admin, click Create, then select Account."
      - "Click Next to add the first property to the account."
      - "Enter a name for the property (e.g. \"My Business, Inc website\") and select the reporting time zone and currency."
      - "Click Next. Select your industry category and business size."
      - "Enter the URL of your primary website, e.g., \"example.com\", and a Stream name"
      - "we recommend that you enable enhanced measurement now"
      - "Click Create stream."
      - "Under Stream Details, copy the Measurement ID"
      - "paste it into the Google Analytics field that your CMS provides"
      - "Under Google tag, click View tag instructions."
      - "On the Installation instructions page, select Install manually"
      - "Data collection may take up to 30 minutes to begin."
      - "Analytics creates a corresponding Firebase project and app data stream, and automatically links the Firebase project to your property"
      - "add the Google Analytics for Firebase SDK to your app"
  - url: https://developers.google.com/tag-platform/gtagjs/install
    quotes:
      - "Place the Google tag snippet immediately after the opening <head> HTML tag on every page you want to measure."
      - '<script async src="https://www.googletagmanager.com/gtm.js?id=TAG_ID"></script>'
      - "We have upgraded all the Google tags (gtag.js) to include the capabilities of Google Tag Manager."
      - "is deprecated and no longer included in default installation snippets"
      - "Configure settings and destinations in the Google Tag Manager UI, or use gtag('set') for in-page parameters."
      - "will continue to work for backward compatibility"
  - url: https://developers.google.com/tag-platform/gtagjs/reference
    quotes:
      - "you do not need to retag your website"
  - url: https://developers.google.com/tag-platform/devguides/cross-domain
    quotes:
      - "To ensure set values are available for config commands and available to any dynamically loaded containers, add the set commands above the js command."
  - url: https://developers.google.com/tag-platform/security/guides/csp
    quotes:
      - "To use Google Analytics without any Ads features, the CSP must allow the following:"
      - "script-src-elem https://www.googletagmanager.com img-src https://www.googletagmanager.com https://*.google-analytics.com connect-src https://www.googletagmanager.com https://*.google-analytics.com https://*.google.com"
      - "There are several ways to do this, such as using a nonce or a hash."
      - "The preceding includes endpoints specifically required for advertising features used by Google Ads-linked properties"
      - "Tag Assistant will display the list of resources that are blocked by your Content Security Policy."
  - url: https://developers.google.com/analytics/devguides/collection/ga4/troubleshoot
    quotes:
      - "Data should start appearing in the Realtime report within minutes of the tag being correctly fired."
      - "Most data in standard reports takes 24-48 hours to be fully processed and available."
      - "Some browser extensions can block Google Analytics scripts from running."
  - url: https://developers.google.com/analytics/devguides/collection/ga4/validate-ecommerce
    quotes:
      - "make sure you use the Google tag (gtag.js) or Google Tag Manager, but not both"
      - "Using both options will double count certain events"
order: 2
---

## 1. Create the property and stream

1. Go to [analytics.google.com](https://analytics.google.com). In **Admin**, click **Create → Account** if you have none, otherwise **Create → Property**.[^1]
2. Enter a name, time zone and currency, then answer the questions about your business.[^1]
3. Choose **Web**, enter your site address and a stream name, leave **Enhanced measurement** on, and click **Create stream**.[^1]
4. Copy the **Measurement ID** (`G-XXXXXXX`). You can find it again in [[fact:google-analytics#streams_path]], under your stream.[^1]

## 2. Add the tag

Use exactly one of these. Google warns that the code and Tag Manager together count some events twice.[^7]

### A. Your site builder has a Google Analytics field

Paste the measurement ID there and stop.[^1] Do not add the code as well.

### B. Google Tag Manager

Add the measurement ID as a Google tag inside your container. The steps are in [Google Tag Manager: the Google tag](doc:google-tag-manager/setup/google-tag). Do not also paste the code below.

### C. Code on the page

In the stream's details, choose **View tag instructions → Install manually** and copy the snippet.[^1] Paste it directly after the opening `<head>` tag of every page.[^2]

Use the snippet from your own stream. These two examples show how to recognize existing installations. They use placeholder IDs and have not been tested against a live property.

The newer snippet uses `gtm.js` with a `G-` ID and has no `config` line.[^2] If you see that combination, a missing `config` line alone does not indicate a broken installation.

```html
<!-- Google tag -->
<script async src="https://www.googletagmanager.com/gtm.js?id=G-XXXXXXX"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
</script>
```

Older sites have this one. Google has deprecated the `config` command but says existing setups keep working, so there is no need to replace it:[^3]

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

Settings that used to go in `config` now belong in the Google Tag Manager interface or in `gtag('set', ...)`,[^2] placed above `gtag('js', ...)`.[^4] The available settings are in [tag settings and cookies](doc:google-analytics/reference/tag-settings).

## 3. Check it

Choose a landing page, a second page with a different template and a confirmation page. A successful homepage test can miss a checkout that uses a separate layout.

1. Open your site in a browser without an ad blocker, which can stop the tag.[^6]
2. In Analytics, open the **Realtime** report. Your visit should appear within minutes of the tag firing,[^6] but collection can take up to 30 minutes to begin on a new stream.[^1]
3. If it does not, follow [Debugging](doc:google-analytics/troubleshoot/debugging).

Standard reports stay empty at first. That is normal: most of their data takes [[fact:google-analytics#processing_time]] to process.[^6]

## Content Security Policy

If your site sends a `Content-Security-Policy` header, allow these. Otherwise the browser blocks the tag:[^5]

| Directive | Value |
|---|---|
| `script-src-elem` | `https://www.googletagmanager.com` |
| `img-src` | `https://www.googletagmanager.com https://*.google-analytics.com` |
| `connect-src` | `https://www.googletagmanager.com https://*.google-analytics.com https://*.google.com` |

The inline script needs a nonce or hash as well.[^5] Linking Google Ads or turning on advertising features needs more domains; Google's [CSP guide](https://developers.google.com/tag-platform/security/guides/csp) lists them. Tag Assistant shows what your policy is blocking.[^5]

## Apps

iOS and Android apps use the Google Analytics for Firebase SDK, not this tag. Add an app stream in the same property and follow [Firebase's guide](https://firebase.google.com/docs/analytics/get-started). Adding the stream creates a Firebase project and links it if you have none.[^1]

## Next

Plain installation records visits, not results. Add [events](doc:google-analytics/setup/track-events) and mark the important ones as [key events](doc:google-analytics/setup/key-events).
