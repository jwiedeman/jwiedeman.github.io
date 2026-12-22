---
title: "Tracking before consent"
group: "Consent"
order: 3
summary: "How to find tags that run before the visitor has chosen, why the usual incognito test misses some, and how to hold them back."
status: proven
checked: 2026-12-22
sources:
  - url: https://developer.chrome.com/docs/devtools/network/reference
    quotes:
      - "To save requests across page loads, check the Preserve log checkbox on the Network panel."
      - "To filter out everything except the requests with origin that differs from page origin, in the Filters action bar, select More filters > check_box 3rd-party requests."
      - "To view the initiators and dependencies of a request, hold Shift and hover over the request"
  - url: https://developer.mozilla.org/en-US/docs/Web/Privacy/Guides/Third-party_cookies
    quotes:
      - "Google Chrome doesn't block third-party cookies by default, only in Incognito mode"
      - "Firefox enables Total Cookie Protection if Enhanced Tracking Protection is enabled, as it is by default."
  - url: https://developer.chrome.com/docs/devtools/application/cookies
    quotes:
      - "DevTools lists such cookies in Application > Storage > Cookies"
  - url: https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/script/type
    quotes:
      - "The embedded content is treated as a data block, and won't be processed by the browser."
      - "All of the other attributes will be ignored, including the src attribute."
  - url: https://developers.google.com/tag-platform/security/concepts/consent-mode?hl=en
    quotes:
      - "While consent is denied, the Google tags send measurements without cookies."
      - "If you create tags that don't have built-in consent checks, you can add checks in Tag Manager using configuration in Advanced > Consent Settings."
  - url: https://developer.mozilla.org/en-US/docs/Web/API/Navigator/globalPrivacyControl
    quotes:
      - "The value of the property reflects that of the Sec-GPC HTTP header."
      - "true if the user explicitly does not provide consent to sell or share their data."
      - "Since December 2026, this feature works across the latest devices and browser versions."
  - url: https://privacy.ca.gov/2026/11/vehicle-rental-services-company-hertz-to-pay-1-55-million-ccpa-fine-adjust-privacy-practices/
    quotes:
      - "Testing opt-out compliance, including testing both staging and production environments, on different browsers and mobile device platforms, and for all tag management containers."
  - url: https://cookiebot.com/en/developer/
    quotes:
      - "Defines if Cookiebot should automatically block all cookies until a user has consented"
      - "cookie-setting scripts should manually be marked up as described in our manual implementation guide"
      - "If you omit this attribute, behavior will equal value: \"none\"."
  - url: https://developer.mozilla.org/en-US/docs/Web/API/HTMLScriptElement
    quotes:
      - "These scripts will be asynchronously executed."
---

Load the site as a new visitor, touch nothing, and look at what leaves the browser. A banner on the screen says nothing about whether the tags are waiting for it. Whether a given request needed consent is a question for the [ePrivacy Directive](doc:concepts/compliance/eprivacy-directive#what-is-exempt), but you cannot ask it until you have the list.

## Run the test

1. Make a new Chrome profile. Do not use Incognito, because it blocks third-party cookies, which normal Chrome allows by default.[^2] An advertising cookie that most Chrome users would get never appears in the test. Firefox and Safari restrict those cookies too, so do the main test in Chrome.
2. Open DevTools, go to **Network** and tick **Preserve log**, so that requests survive a page change.[^1]
3. Load the page and do not touch the banner. Under **More filters**, choose **3rd-party requests**.[^1] Save the list.
4. Look at **Application → Storage → Cookies**,[^3] at your own domain as well as the others. Tags also set cookies on your domain.
5. Click **Reject**, visit three or four pages and compare. Then start again in another new profile, click **Accept**, and check that the tags do run.

Repeat it on a landing page, a page with an embedded video or map, and the checkout. Each can load different tags.

The third-party filter has a blind spot. Tracking sent through your own domain, by a [server-side setup](doc:concepts/tracking/server-side-tracking) for example, does not appear under it. Look through the first-party requests for those.

## Read the result

A request to Google before consent is not always a mistake. In advanced [consent mode](doc:concepts/consent-and-privacy/consent-mode-v2#basic-or-advanced) Google's tags load at once and send measurements without cookies.[^5] That is a choice someone should have made on purpose. Where consent is required, a `_ga` cookie at this point is a fault in either mode.

To see who loaded a request, hold Shift and move the pointer over it. DevTools marks the request that started it.[^1] Follow the chain up to a tag manager, a plugin or a line in your theme, and you know where to fix it.

## Usual causes

| What you find | Likely cause |
|---|---|
| One tag runs, the others wait | It is written into the theme or added by a plugin, outside the tag manager |
| A Custom HTML tag runs in Tag Manager | It has no built-in consent check, and nobody added one under **Advanced → Consent Settings**[^5] |
| Tags run on some loads only | The banner's script arrives after the tags, so it is a race |
| A video or map sets cookies | The iframe loads with the page |
| Requests go on after **Reject** | The banner saves the choice, but nothing reads it |

## Hold a tag back

**In a tag manager,** give each tag a consent condition. The steps are in [Tag Manager consent](doc:google-tag-manager/setup/consent#set-every-tag).

**In the page's code,** change the script's type. A browser does not run a `type` it does not recognize, and ignores the `src` as well,[^4] so nothing is requested:

```html
<script type="text/plain" data-consent="analytics" src="https://example.com/tracker.js"></script>
```

The `data-consent` label is our own invention; a consent platform looks for its own, so use the one in its documentation. After consent, something has to put a real script in its place:

```javascript
function release(category) {
  document.querySelectorAll('script[type="text/plain"][data-consent="' + category + '"]').forEach(function (old) {
    var script = document.createElement('script');
    Array.from(old.attributes).forEach(function (attribute) {
      if (attribute.name !== 'type') script.setAttribute(attribute.name, attribute.value);
    });
    script.textContent = old.textContent;
    old.replaceWith(script);
  });
}
```

It copies the other attributes because some vendors keep settings in them. Scripts loaded from a file this way run whenever they arrive, not in page order.[^9] If one depends on another, load the second from the first one's `load` event.

**Automatic blocking** in a consent platform saves this work, but check that it is on. Cookiebot's, for example, is off unless `data-blockingmode` is `auto`; otherwise you have to mark each script yourself.[^8]

**For embeds,** show an image with a play button and add the iframe after a click or after consent.

## Where the rule is opt-out

In California a tag may run until the visitor objects, and a browser can object on the first request. Test that separately. Turn on Global Privacy Control in the browser, type `navigator.globalPrivacyControl` in the console and check that it returns `true`. The same signal goes to your server in the `Sec-GPC` header. The property reached the current version of every major browser in December 2026.[^6] Then load the page and look for advertising requests. The rules are in [CCPA](doc:concepts/compliance/ccpa-cpra#what-the-site-must-do).

## Keep it fixed

Any new tag, plugin or theme update can undo the work. In the Hertz case, the California regulator ordered quarterly opt-out tests on staging and production, in different browsers and on mobile, for every tag manager container.[^7] That is a sensible schedule for any site that has more than one person adding tags.
