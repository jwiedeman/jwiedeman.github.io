---
title: "Permissions-Policy"
group: "Headers"
order: 4
summary: "How to switch off browser features for a page and its frames, and which directives matter to analytics and ads."
status: proven
checked: 2026-12-22
sources:
  - url: https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Permissions_Policy
    quotes:
      - "to control feature usage in received responses and any embedded content within the page"
      - "The feature is disabled in top-level and nested browsing contexts."
      - "The Permissions-Policy header allowlist for a feature defines the superset of origins that are potentially allowed to access the feature."
      - "the user won't even be asked for permission to use it"
      - "it is a good idea to specify the widest acceptable support for a feature in the HTTP header, and then specify the subset of support you need in each <iframe>"
  - url: https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Permissions-Policy
    quotes:
      - "This feature is not Baseline because it does not work in some of the most widely-used browsers."
      - "The autoplay attribute on <audio> and <video> elements will be ignored."
      - "the method will only return the brands, mobile, and platform low-entropy data"
  - url: https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Permissions-Policy/ch-ua-high-entropy-values
    quotes:
      - "The default allowlist for ch-ua-high-entropy-values is *."
  - url: https://experienceleague.adobe.com/en/docs/analytics/technotes/client-hints
    quotes:
      - "to maintain accuracy of operating system version in your reporting it is necessary to configure your collection library to collect these high-entropy hints"
  - url: https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Permissions-Policy/unload
    quotes:
      - "In Chrome, the default allowlist for unload is (), which means that unload handlers do not run unless a document opts in."
  - url: https://developer.mozilla.org/en-US/docs/Web/API/Navigator/sendBeacon
    quotes:
      - "The most reliable way to do this is to send the data on the visibilitychange event"
  - url: https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Permissions-Policy/browsing-topics
    quotes:
      - "Chrome decided to withdraw certain Privacy Sandbox features including the topics API"
  - url: https://groups.google.com/a/chromium.org/g/blink-dev/c/4K2RRt6VYCQ
    quotes:
      - "the permission policy will have no effect and its removal is not considered a breaking change"
      - "Deprecate the browser API surface in M144 and remove in M150."
---

`Permissions-Policy` is a response header that switches browser features off for your page and for anything embedded in it.[^1] It limits what a third-party script or frame can ask for: with the camera off, no tag can prompt your visitors for it.

It is not a complete defense. MDN lists the header as not working in some of the most widely used browsers.[^2] Treat it as an extra layer, and put a [Content Security Policy](doc:concepts/security/csp-violations) first.

## A reasonable starting point

```text
Permissions-Policy: camera=(), microphone=(), geolocation=(), payment=(self)
```

Empty parentheses turn a feature off everywhere, including in frames.[^1] `(self)` leaves it on for your own origin. Drop `geolocation=()` if you have a store finder, and check the payment form before you restrict `payment`: a provider's frame needs its own address in the list. When a feature is blocked, the visitor is not even asked,[^1] so the failure is silent.

For a frame, two settings must agree. The header sets the widest group of origins that may use a feature, and the `allow` attribute on the `<iframe>` picks from that group.[^1] An `allow="autoplay"` on a video embed does nothing if the header has already turned autoplay off.

## Directives that touch analytics and ads

**`ch-ua-high-entropy-values`** controls detailed device data such as the model and the exact system version. It is allowed for everyone by default.[^3] Turn it off, and scripts get only the browser brand, the platform and whether the device is mobile.[^2] Adobe says its libraries need these values to report the operating system version correctly.[^4] If device reports lose detail after a security review, look here. It is also one way to give scripts less material for [fingerprinting](doc:concepts/consent-and-privacy/fingerprinting).

**`unload`** decides whether old-style exit handlers run. Chrome now leaves them off unless a page opts in.[^5] A tag that still sends its last hit on `unload` loses it. You could opt back in, but the better fix is to send on `visibilitychange`, which MDN calls the most reliable way.[^6]

**`autoplay`** matters if you count video plays. With it off, the attribute on your `<video>` is ignored[^2] and no automatic play happens.

## Remove the Privacy Sandbox entries

Many copied headers contain `browsing-topics=()` or `attribution-reporting=()`. Chrome has withdrawn the Topics API,[^7] and planned to remove Attribution Reporting in version 150, after which its policy has no effect.[^8] These entries no longer protect anybody. They also do not stop ordinary tracking with cookies, which this header never covered.
