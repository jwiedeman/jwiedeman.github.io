---
title: Masking
summary: LogRocket hides only password fields by default; mark elements with data-private, turn on the text, input and image sanitizers, and write separate sanitizer functions for network requests, responses and URLs.
status: proven
checked: 2026-12-22
sources:
  - url: https://docs.logrocket.com/reference/dom
    quotes:
      - 'The LogRocket SDK will not record input elements where type="password"; all other elements are captured by default.'
      - 'Sanitized data is excluded on the client side, and is never sent back to the LogRocket server.'
      - 'Sanitizing an input field will not automatically sanitize a network request that is populated with data from that field.'
      - 'Clicks on sanitized elements are not directly detected, but are sometimes visually recognizable in playback.'
      - 'Sanitized elements can also be hidden fully from playback (no zebra stripes) by setting data-private="delete".'
      - 'the SDK will record the number of characters typed by the user and render them in the playback as if the user were typing Lorem Ipsum characters'
      - 'LogRocket will automatically obfuscate all user-input elements like <input> and <select> from session recordings.'
      - 'when the inputSanitizer is configured with "lipsum", user input is replaced with Lorem Ipsum'
      - 'LogRocket will automatically obfuscate all text nodes from all session recordings.'
      - 'LogRocket will automatically redact all <img> elements from session recordings.'
      - 'mailto (in an href), alt, title, aria-label, and aria-description'
      - 'This attribute will not affect existing data-private privacy settings.'
      - 'These elements will be redacted, including all user input on them. They act just like data-private.'
      - 'Invalid CSS selectors in the lists are ignored.'
      - 'neither the attribute name nor value will be recorded by the SDK'
  - url: https://docs.logrocket.com/docs/data-collected
    quotes:
      - 'capture request and response data from your app, including status codes, headers, and bodies'
  - url: https://docs.logrocket.com/reference/network
    quotes:
      - 'To ignore a request/response pair return null from the requestSanitizer.'
      - 'Return null from the function to redact all response fields and only record timing data.'
      - 'we recommend using the requestSanitizer and responseSanitizer to remove all headers and bodies, instead of isEnabled: false'
      - 'will allow LogRocket to still detect failed network requests, network errors, and slow network requests'
  - url: https://docs.logrocket.com/reference/browser
    quotes:
      - 'Use urlSanitizer to scrub sensitive data from browser URLs.'
      - 'The modified URL will then be used for all dashboard searches and metrics.'
  - url: https://docs.logrocket.com/reference/console
    quotes:
      - 'Disable this boolean to prevent logging of console data to LogRocket.'
      - 'You can also disable specific console methods by setting the method name to be false.'
  - url: https://docs.logrocket.com/reference/redux-logging
    quotes:
      - 'This object can be used to sanitize the Redux state and/or Redux actions before they are logged.'
  - url: https://docs.logrocket.com/reference/vuex
    quotes:
      - 'you can pass a sanitizer function as the second argument to createPlugin'
  - url: https://docs.logrocket.com/reference/ngrx-middleware-1
    quotes:
      - 'createNgrxMiddleware() supports the same configuration options as reduxMiddleware().'
  - url: https://docs.logrocket.com/reference/shouldcaptureip
    quotes:
      - 'LogRocket captures IP addresses to enable reverse-IP lookups for location search'
      - 'If you''d like LogRocket to not store IP addresses, add this option to your configuration'
  - url: https://docs.logrocket.com/reference/disable-page-titles
    quotes:
      - 'LogRocket will capture and display the contents of document.title.'
      - 'If your page titles contain sensitive information, we recommend disabling this capture'
order: 3
---

LogRocket calls masking **sanitizing**. Sanitized data is removed in the browser and never sent. In the page, only `<input type="password">` is left out until you configure more. The page, the network and the URL are configured separately, and masking a form field does not mask the request that submits it.[^1]

## The page

All of these are described in LogRocket's DOM reference:[^1]

| To hide | Use | Effect in replay |
|---|---|---|
| One element and its children | `data-private` attribute | Striped box of the same size; clicks on it are not directly detected |
| One element, invisibly | `data-private="delete"` | Not shown at all |
| Typing, but show that it happened | `data-private="lipsum"` on an input or textarea | Lorem Ipsum, one character for each typed. This reveals the length |
| Elements by selector | `redactSelectors: ['.account', '#ssn']` | As `data-private` |
| Elements by selector, invisibly | `hideSelectors: ['.internal-note']` | As `data-private="delete"` |
| All inputs | `inputSanitizer: true` (or `"lipsum"`) | Inputs and selects hidden |
| All text | `textSanitizer: true` | Text hidden |
| All images | `imageSanitizer: true` | `<img>` elements hidden |
| One attribute | `hiddenAttributes: ['data-user-email']` | Attribute left out |

The three global sanitizers also cover `alt`, `title`, `aria-label` and `aria-description`, and the input and text ones cover `mailto:` links. With one of them on, add `data-public` to an element to record it anyway. `data-public` never overrides `data-private`.[^1]

```js
LogRocket.init('org-slug/app-slug', {
  dom: {
    inputSanitizer: true,
    textSanitizer: true,
    redactSelectors: ['.account-balance']
  }
});
```

This sample follows LogRocket's reference and was not run against a live project. An invalid selector is ignored,[^1] so a typo leaves the element recorded. Check a real replay after every change.

Older code may use options that LogRocket has [since replaced](doc:logrocket/history/timeline#old-code-you-may-find).

## Network data

Request and response headers and bodies are recorded by default.[^2] Sanitize them in functions you pass to `init`:

```js
LogRocket.init('org-slug/app-slug', {
  network: {
    requestSanitizer: (request) => {
      if (request.url.includes('/login')) return null;   // drop the pair
      return {
        ...request,
        body: null,
        headers: { ...request.headers, authorization: null }
      };
    },
    responseSanitizer: (response) => ({ ...response, body: undefined })
  }
});
```

Not run against a live project. Returning `null` from `requestSanitizer` drops the request and its response. From `responseSanitizer` it keeps only timing. LogRocket recommends removing bodies and headers over setting `network.isEnabled: false`, so that failed and slow requests are still detected.[^3]

The sample removes one header by its lowercase name. Check how your own app spells its token headers, since each spelling is a different key in the object.

## URLs, titles, logs, state and IP addresses

- **URLs**: `browser.urlSanitizer` receives each page URL and returns a cleaned one, which is then used for searches and metrics.[^4]
- **Page titles**: recorded by default; `dom.disablePageTitles: true` turns that off.[^10]
- **Console**: `console.isEnabled: false` stops console capture, or pass an object to turn off single methods.[^5] Logs often contain tokens and user data.
- **State**: the Redux middleware accepts `stateSanitizer` and `actionSanitizer`.[^6] The NgRx middleware takes the same options,[^8] and the Vuex plugin takes a function that cleans mutations.[^7]
- **IP addresses**: captured by default for location search; `shouldCaptureIP: false` stops LogRocket storing them.[^9]

Masking works in the browser at recording time, so it does nothing for sessions already captured. To remove those, [delete the sessions](doc:logrocket/admin/delete-data).
