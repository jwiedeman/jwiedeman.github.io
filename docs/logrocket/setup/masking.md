---
title: Masking
summary: LogRocket hides only password fields by default; mark elements with data-private, turn on the text, input and image sanitizers, and write separate sanitizer functions for network requests, responses and URLs.
status: reviewed
checked: 2026-12-16
sources:
  - https://docs.logrocket.com/docs/privacy
  - https://docs.logrocket.com/reference/dom
  - https://docs.logrocket.com/reference/network
  - https://docs.logrocket.com/reference/browser
  - https://docs.logrocket.com/reference/shouldcaptureip
  - https://docs.logrocket.com/reference/console
order: 3
---

LogRocket calls masking **sanitizing**. Sanitized data is removed in the browser and never sent. Apart from `<input type="password">`, nothing is sanitized until you configure it, and the page, the network and the URL are configured separately. Masking a form field does not mask the request that submits it.

## The page

| To hide | Use | Effect in replay |
|---|---|---|
| One element and its children | `data-private` attribute | Zebra-striped box of the same size; clicks inside are not recorded |
| One element, invisibly | `data-private="delete"`, or `hideSelectors` | Not shown at all |
| Elements by selector | `redactSelectors: ['.account', '#ssn']` | As `data-private` |
| Typing, but show that it happened | `data-private="lipsum"` on an input | Fake Lorem Ipsum of the same length |
| All inputs | `inputSanitizer: true` (or `"lipsum"`) | Inputs and selects hidden |
| All text | `textSanitizer: true` | Text nodes hidden |
| All images | `imageSanitizer: true` | Images removed |
| One attribute | `hiddenAttributes: ['data-user-email']` | Attribute left out |

The global sanitizers also strip `alt`, `title`, `aria-label`, `aria-description` and `mailto:` links. With one of them on, add `data-public` to an element to record it anyway; `data-public` never overrides `data-private`.

```js
LogRocket.init('org-slug/app-slug', {
  dom: {
    inputSanitizer: true,
    textSanitizer: true,
    redactSelectors: ['.account-balance']
  }
});
```

This sample follows LogRocket's reference and was not run against a live project. If an element matches both `redactSelectors` and `hideSelectors`, it is hidden. `privateAttributeBlocklist`, `privateClassNameBlocklist` and the `_lr-hide` class are older ways to do the same and should be replaced.

## Network data

Request and response bodies and headers are recorded by default. Sanitize them in functions you pass to `init`:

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

Not run against a live project. Returning `null` from `requestSanitizer` drops the request and response entirely; from `responseSanitizer` it keeps only timing. LogRocket recommends removing bodies and headers rather than setting `network.isEnabled: false`, so failed and slow requests still show.

## URLs, logs and IP addresses

- **URLs**: `browser.urlSanitizer` receives each URL and returns a cleaned one, used everywhere including search.
- **Console**: `console.isEnabled: false` stops console capture. Logs often contain tokens and user data.
- **Redux**: the Redux middleware accepts sanitizers that drop or redact state keys and actions. Vuex and NgRx have their own plugins.
- **IP addresses**: captured by default for location search; `shouldCaptureIP: false` stops that.

Changes apply only to sessions recorded afterwards. To remove what was already captured, [delete the sessions](doc:logrocket/admin/delete-data).
