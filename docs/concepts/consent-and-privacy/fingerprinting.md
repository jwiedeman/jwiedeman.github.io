---
title: "Browser fingerprinting"
group: "Personal data"
order: 3
terms: ["fingerprinting"]
summary: "Recognizing a browser by its settings and hardware instead of a cookie. How it works, how each browser fights it, and how to tell if a script on your site does it."
status: proven
checked: 2026-12-22
sources:
  - url: https://www.w3.org/TR/fingerprinting-guidance/
    quotes:
      - "browser fingerprinting is the capability of a site to identify or re-identify a visiting user, user agent, or device via configuration settings or other observable characteristics"
      - "a browser fingerprint typically cannot be cleared or re-set"
      - "without the use of any code executed on the client"
      - "accessing the window size, enumerating fonts or connected devices, evaluating performance characteristics, reading from device sensors, and rendering graphical patterns"
      - "the set of HTTP request headers and the IP address and other network-level information"
      - "active fingerprinting takes place in a way that is potentially detectable on the client"
      - "Browser fingerprinting can be used as a security measure"
  - url: https://webkit.org/blog/17333/webkit-features-in-safari-26-0/
    quotes:
      - "Safari 26.0 now prevents known fingerprinting scripts from reliably accessing web APIs that may reveal device characteristics"
      - "Safari additionally prevents these scripts from setting long-lived script-written storage such as cookies or LocalStorage"
      - "Safari prevents known fingerprinting scripts from reading state that could be used for navigational tracking, such as query parameters and document.referrer"
  - url: https://www.firefox.com/en-US/firefox/151.0/releasenotes/
    quotes:
      - "Firefox now strengthens protection against fingerprinting in Standard Enhanced Tracking Protection"
      - "This reduces the number of users uniquely identifiable by common fingerprinting techniques by an average of ~14%, and by ~49% on macOS."
  - url: https://blog.mozilla.org/security/2026/11/10/open-research-stronger-privacy-making-firefox-users-harder-to-fingerprint/
    quotes:
      - "together, they can enable trackers to single you out across websites"
      - "it can report processor counts as either 4 or 8 instead of exposing the exact count"
      - "Others are introduced first in Private Browsing and Strict Enhanced Tracking Protection (ETP) mode"
      - "These do not make fingerprinting impossible as trackers can surely adapt."
  - url: https://privacysandbox.google.com/overview/status
    quotes:
      - "Not launched in Chrome; prototype code removed from Chromium."
      - "User-Agent reduction completed across Chrome"
  - url: https://github.com/brave/brave-browser/wiki/Fingerprinting-Protections
    quotes:
      - "These randomization values are derived from a seed that changes per session, per site (eTLD+1) and per storage area."
  - url: https://github.com/fingerprintjs/fingerprintjs
    quotes:
      - "Unlike cookies and local storage, a fingerprint stays the same in incognito/private mode and even when browser data is purged."
      - "the accuracy is significantly lower than in the commercial version"
  - url: https://www.lewissilkin.com/insights/2025/01/16/google-adopts-new-stance-on-device-fingerprinting-102ju7b
    quotes:
      - "that prohibition has been dropped from the new policy which will apply from 16 February 2025"
  - url: https://privacymatters.dlapiper.com/2025/01/googles-u-turn-on-device-fingerprinting-icos-response-and-subsequent-guidance/
    quotes:
      - "the ICO criticized Google's decision to permit device fingerprinting for advertising purposes as “irresponsible”"
      - "it is subject to the usual consent requirements"
  - url: https://webkit.org/tracking-prevention-policy/
    quotes:
      - "Fraud prevention. Bot detection."
      - "We do not grant exceptions to our tracking prevention technologies to specific parties."
  - url: https://github.com/explainers-by-googlers/script-blocking
    quotes:
      - "This is a proposal for a Chrome feature in Incognito mode that will block the execution of known, prevalent techniques for browser re-identification"
  - url: https://www.google.com/about/company/user-consent-policy-help/
    quotes:
      - "Based on our understanding of applicable law in the EEA and the UK"
      - "this obligation will apply, for example, to the use of IP addresses for ads personalization or ads measurement, or fingerprinting for ads personalization or ads measurement"
---

Fingerprinting identifies a browser by what can be observed about it, such as its settings and hardware. Nothing is stored, so there is nothing for the visitor to clear.[^1] That is its appeal to trackers, and why browser makers fight it.

It is not a way around consent. EU regulators apply the cookie rule to it, as [ePrivacy Directive](doc:concepts/compliance/eprivacy-directive#it-covers-more-than-cookies) explains.

## Two kinds

**Passive** fingerprinting uses what every request already carries: the IP address, the headers and other network details. No code runs in the browser,[^1] so you cannot see it from the page.

**Active** fingerprinting runs a script that asks questions: the window size, the fonts installed, how fast a task runs, or how a hidden drawing comes out.[^1] No single answer identifies anyone. Together they can.[^4] Because it runs in the browser, it can be detected.[^1]

The open-source library FingerprintJS says its ID stays the same in private mode and after the visitor clears their data. It also says it is much less accurate than its maker's paid service.[^7]

## What browsers do about it

| Browser | Defense |
|---|---|
| Safari 26 and later | Known fingerprinting scripts cannot reliably read screen, canvas, audio and similar details. They also cannot set long-lived cookies or read the page's query parameters and referrer[^2] |
| Firefox 151 and later | Stronger protection in the default mode. Mozilla says it cuts the number of uniquely identifiable users by about 14% on average, and about 49% on macOS.[^3] More is on in Private Browsing and Strict mode[^4] |
| Brave | Adds random changes that differ by site and session[^6] |
| Chrome | Shares less in the user agent string. A plan to block known fingerprinting scripts in Incognito was never launched[^5][^11] |

Mozilla itself says these measures do not make fingerprinting impossible.[^4] They do make the result less stable, so numbers built on a fingerprint drift by browser.

They can also upset honest code. Firefox may report 4 or 8 processor cores instead of the real count.[^4] In Safari, a script on the known list loses campaign parameters along with everything else.[^2] If a vendor's figures fall in Safari alone, ask whether its script is on the list.

## Google's ad policy is not permission

Google's advertising platform policies used to prohibit device fingerprints. That ban was dropped from 16 February 2025, according to the law firm Lewis Silkin.[^8] The UK regulator called the decision irresponsible and said the usual consent rules still apply, as reported by DLA Piper.[^9] The policy decides what Google will accept from its customers. It does not change what the law asks of you, and Google's own consent policy still requires consent for fingerprinting used for ads in the EEA and the UK.[^12]

## Fraud prevention

This is the use with the best case. The W3C's guidance recognizes fingerprinting as a possible security measure.[^1] Two cautions:

- **The law is not uniform.** Whether it can run without consent depends on the country. The UK, for example, [names preventing fraud](doc:concepts/compliance/ico-gdpr-guidelines#cookies-that-no-longer-need-consent) as something that can be strictly necessary. Check before you label it "strictly necessary".
- **Safari may block it anyway.** Apple's WebKit team lists fraud prevention and bot detection among the uses its protections may harm, and it makes no exceptions for particular companies.[^10]

Run it only at login and checkout, never share the ID with marketing tools, and do not refuse a customer on the fingerprint alone.

## Find it on your site

Start with vendors: fraud tools, "cookieless" analytics, "identity resolution" and "visitor identification" products. Ask each one in writing which browser details it reads and whether it combines them into an ID.

Then look for yourself. Canvas reading is a common sign and easy to catch. Put this first in the `<head>` of a test copy of the site:

```html
<script>
  ['toDataURL', 'toBlob'].forEach(function (name) {
    var original = HTMLCanvasElement.prototype[name];
    HTMLCanvasElement.prototype[name] = function () {
      console.trace('canvas read by ' + name);
      return original.apply(this, arguments);
    };
  });
</script>
```

The console then shows which script did it. A hit is a question, not proof, since image editors and chart exports read canvases too. No hit is not a clean bill either, because a script can use other signals or work inside an iframe.
