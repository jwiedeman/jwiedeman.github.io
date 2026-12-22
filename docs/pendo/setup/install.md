---
title: Install
summary: Copy the install script from Install Settings, load it on every page, call pendo.initialize() once the user is known, and check with pendo.validateEnvironment().
status: proven
checked: 2026-12-22
sources:
  - url: https://support.pendo.io/hc/en-us/articles/17606624107931-Install-Pendo-on-a-multi-page-web-application
    quotes:
      - "Navigate to Settings > Subscription settings from the top-right corner. Open the Applications tab. Find and open your application from the Applications list. Open the Install Settings tab"
      - "must be included on every page of your application"
      - "https://cdn.pendo.io/agent/static/"
      - "Type pendo.validateEnvironment() into the console and press enter"
  - url: https://support.pendo.io/hc/en-us/articles/360031862272-Install-Pendo-on-a-single-page-web-application
    quotes:
      - "The first part pulls in the Pendo Web SDK and needs to be included on your index.html file"
      - "is loaded with the page after the application has user-identifying information to share with Pendo"
      - "later identifying the visitor using the pendo.initialize() call creates two Visitor IDs in Pendo"
      - "After the end user (visitor) signs in, call pendo.identify()"
      - "it can take up to two hours for data to be processed"
      - "monthly_value: account.monthly_value"
  - url: https://support.pendo.io/hc/en-us/articles/21362607464987-Components-of-the-install-script
    quotes:
      - "Initialization must run on every window reload after a visitor has authenticated and in every frame"
      - "This isn't a secret key"
      - "passes through a 32-digit public app ID"
      - "All variables passed into the install script must be defined before"
  - url: https://support.pendo.io/hc/en-us/articles/17606930575387-Installation-options-for-a-direct-web-implementation-of-Pendo
    quotes:
      - "Re-initialize Pendo if using a multi-page framework"
      - "Automatically installs and initializes the web SDK in any child frames that share the same origin as the parent frame"
      - "updating to a new version requires deploying a new build"
      - "Pendo can be installed through the Twilio Segment integration"
      - "Pendo can be installed through Google Tag Manager"
      - "You must install the Pendo Web SDK using npm to ensure that no remote code is fetched"
  - url: https://support.pendo.io/hc/en-us/articles/18031691072667-Troubleshoot-installation-for-a-Pendo-implementation-that-uses-the-install-script
    quotes:
      - "Don't send null values for any fields. If you don't have data for a field, don't send that field"
  - url: https://support.pendo.io/hc/en-us/articles/10508118459035-Pendo-data-processing-and-visibility
    quotes:
      - "new usage data typically appears in Pendo within 1 minute"
  - url: https://support.pendo.io/hc/en-us/articles/23335876011803-Events-overview
    quotes:
      - "Pendo samples raw events displayed on the Raw Events page for high-volume apps"
      - "In this case, you see a banner at the top of the page with a Start Recording option"
  - url: https://web-sdk.pendo.io/
    quotes:
      - "control the web SDK's configuration and version through the Pendo UI without needing to redeploy your application"
      - "npm install @pendo/web-sdk"
      - "The web SDK typically releases a new version each week"
      - "pinning to a specific version"
  - url: https://web-sdk.pendo.io/config/core
    quotes:
      - "By default, the web SDK will wait until the document.readyState is set to complete"
  - url: https://support.pendo.io/hc/en-us/articles/21163862516507
    quotes:
      - "you can install the Pendo Launcher, which is a browser extension"
  - url: https://web-sdk.pendo.io/public/core
    quotes:
      - "Any subsequent calls, without first having called teardown, will be ignored"
order: 2
---

## 1. Settle the IDs

Choose the [visitor and account IDs](doc:pendo/setup/user-id) first. Everything else here can be changed later; those cannot.

## 2. Copy the script

Find it at [[fact:pendo#install_path]].[^1] The top half loads `pendo.js` from `cdn.pendo.io`; the bottom half calls `pendo.initialize()`. The 32-digit key in it is the app's Public App ID. It is not a secret.[^3]

## 3. Add it to the app

**Multi-page apps.** Put the whole script in the shared template so that it runs on every page,[^1] with the IDs filled in by the server.

**Single-page apps.** Put the top half in `index.html`, then call initialize from your own code once you know who the user is:[^2]

```javascript
pendo.initialize({
  visitor: { id: user.id, email: user.email, full_name: user.name, role: user.role },
  account: { id: account.id, name: account.name, is_paying: account.isPaying },
});
```

Not run; the field names follow Pendo's template. Every variable must have a value before the call.[^3] Leave out fields you have no data for, since `null` is not allowed.[^5]

**To record the log-in page too,** start with no visitor ID and Pendo makes an anonymous one. After log-in, a single-page app must call `pendo.identify({ visitor: {...}, account: {...} })`. Do not call `initialize()` a second time there: Pendo's install article says it leaves two unconnected visitors,[^2] and the SDK reference says the call is ignored.[^11] In a multi-page app the next page load initializes with the real ID, which is the expected way.[^4]

**Iframes** each need Pendo. For frames on the same origin, `autoFrameInstall` does it from the top page.[^4]

## 4. Check it

1. Sign in to your app and run `pendo.validateEnvironment()` in the browser console. It prints the IDs and metadata Pendo received.[^1]
2. In Pendo, open the app's **Raw Events** tab beside Install Settings. If a busy app shows nothing, select **Start Recording**. Busy apps show only a sample here.[^7]
3. Look for the visitor in reports. Pendo's processing page says data shows within a minute,[^6] while the install pages still allow two hours for the first data.[^2]

By default the SDK waits until the page has finished loading before it starts.[^9] A slow third-party script can therefore delay both tracking and guides.

## Other ways in

| Route | Choose it when |
|---|---|
| `npm install @pendo/web-sdk` | You must not load remote code, as in a Manifest V3 browser extension. SDK updates then wait for your own releases[^4] |
| Twilio Segment or Google Tag Manager[^4] | It already runs in the app and you cannot change the code |
| Pendo Launcher browser extension[^10] | You are measuring software you do not control |

With the script, you control the SDK version and settings in Pendo, without a deploy. A new version usually comes out every week, so on a release track the code on your pages changes without a release of yours. If that is not acceptable, pin a version in Pendo.[^8] Use one route per app.
