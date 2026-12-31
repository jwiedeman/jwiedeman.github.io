---
title: Configuration variables
summary: The documented _sf_async_config settings for Chartbeat's web snippet, with type, default and limits; only uid and domain are required.
status: proven
checked: 2026-12-22
sources:
  - url: https://docs.chartbeat.com/cbp/tracking/standard-websites/configuration-variables
    quotes:
      - "These variables must be set in your snippet for data to appear in your dashboard."
      - "three to six digits in length"
      - "10 sections max per page, 63 characters per section"
      - "10 authors max per page, 63 characters per author"
      - "Chartbeat uses the \"|\" character for a splitting process"
      - "set the variable to \"no section\", \"no author\", or a blank string"
      - "useCanonicalDomain boolean false N/A true"
      - "Use this variable only if your team is unable or prefers to not use canonical URL variables above."
      - "title text None 100 characters My Title"
      - "type text None 64 characters video page"
      - "sponsorName text None 64 characters Mercedes"
      - "pageVariantID text None (reported as \"Default\") 64 characters intl-homepage"
      - "Page variant is used by the Journeys feature to filter Next Pages data by the version of the page a reader was on"
      - "mobileApp should be set to true for users of your webview mobile app"
      - "disabling these will prevent headline testing functionality in addition to other Chartbeat measurements like visitor frequency"
      - "This should only be needed to resolve missing pin issues in our Heads Up Display tool."
      - "You will also need to need to add a special attribute to your scrollable div so our tracker can find it on the page: data-cb-scroll-element=\"1\""
      - "when you want visitor cookies to be assigned to the subdomain and not the root domain"
      - "point traffic to our proxy layer that de-identifies IP addresses within the EU"
      - "Note that this variable only accepts one value. It does not parse on commas like our section and author variables."
      - "tells our tracker to collect the path portion of your canonical URL for the Chartbeat page path"
  - url: https://docs.chartbeat.com/cbp/feature-integrations/testing/homepage-testing-code
    quotes:
      - "If this value is not set, we'll automatically set flickerControl to true when chartbeat_mab.js loads."
      - "This variable must be set to the top-level domain of your website in order to run tests on headlines or images that link to articles pages under unique subdomains."
      - "Note: If using our image testing flicker control settings, set flickerControl to false."
      - "you will need to set this variable ​to list the names of these lazy load attributes"
      - "By default, this variable will be set to article"
  - url: https://docs.chartbeat.com/cbp/feature-integrations/testing/flicker-and-flicker-control
    quotes:
      - "automatically hide all elements contained within the <body> tags of your website until our code has completed changing headline text"
  - url: https://docs.chartbeat.com/cbp/tracking/standard-websites/subscriber-engagement
    quotes:
      - "Always push _acct as the first element in the array"
      - "Guest anon Registered lgdin Subscriber paid"
      - "it's best practice to declare _cbq and perform your _cbq.push() right after your _sf_async_config setup"
  - url: https://docs.chartbeat.com/cbp/tracking/mobile-app-sdks
    quotes:
      - "Chartbeat tracking for mobile apps is included with the Essentials plan or any higher plan."
  - url: https://static.chartbeat.com/js/chartbeat.js
    quotes:
      - '"pingServer","ping.chartbeat.net"'
---

Chartbeat's web snippet is configured with variables on the `_sf_async_config` object. Set them before `chartbeat.js` loads. Only `uid` and `domain` are required.[^1]

| Variable | Type | Default | Limit | Purpose |
|---|---|---|---|---|
| `uid` | integer | none | 3 to 6 digits | **Required.** Organization account ID |
| `domain` | text | none | | **Required.** Site ID in your account |
| `sections` | text | none | 10 per page, 63 characters each | Comma-separated sections |
| `authors` | text | none | 10 per page, 63 characters each | Comma-separated authors |
| `useCanonical` | boolean | `false` | | Take the page path from the canonical link |
| `useCanonicalDomain` | boolean | `false` | | Take the domain from the canonical link too |
| `path` | text | none | | Custom page path, only if you cannot use canonical links |
| `title` | text | page title | 100 characters | Override the page title |
| `type` | text | none | 64 characters | One content type, such as `video page`, for Advanced Queries and Data Lab |
| `sponsorName` | text | none | 64 characters | One sponsored-content campaign, for the same two tools |
| `pageVariantID` | text | reported as "Default" | 64 characters | Which version of a page this is, for the Journeys feature |
| `mobileApp` | boolean | `false` | | Set in an app's web views to separate app readers from mobile web |
| `noCookies` | boolean | `false` | | Run without cookies. See [consent](doc:chartbeat/setup/consent) |
| `cookieDomain` | text | none | | Keep cookies on a subdomain instead of the root domain. See [cookies](doc:chartbeat/reference/cookies#which-domain-they-belong-to) |
| `alias` | text | none | | On an article, its URL as linked from the homepage, if the two differ. Fixes missing Heads Up Display pins |
| `scrollElement` | boolean | `false` | | For articles in their own scrolling container, which also needs the attribute `data-cb-scroll-element="1"` |
| `pingServer` | text | `'ping.chartbeat.net'` | | Set to `'pong.chartbeat.net'` for the [EU proxy](doc:chartbeat/setup/consent#ip-addresses-and-location-of-data) |

Chartbeat's table gives `'pong.chartbeat.net'` as the default for `pingServer`, but describes it as a value that EU clients add.[^1] The script itself falls back to `ping.chartbeat.net`.[^6] The mobile apps section on the same page calls app tracking an add-on, while a newer page includes it in every current plan.[^5]

## Values that go wrong

- Avoid `|` in sections and authors. Chartbeat uses it as a separator.[^1]
- A page with no section or author should send `""`.[^1]
- `sections` and `authors` split on commas; `type` and `sponsorName` do not and take one value.[^1] An author written as "Doe, Jane" becomes two authors.

## Headline testing

| Variable | Default | Purpose[^2] |
|---|---|---|
| `flickerControl` | `true` | Hides content until test headlines are in place |
| `topStorageDomain` | none | The root domain, set on article pages that live on subdomains, so homepage tests can follow clicks to them |
| `lazyLoadImageAttributes` | none | Image tests: your lazy-load attribute names, comma-separated, if they are not `data-src` or `data-srcset` |
| `articleBlockSelector` | `article` | Image tests: the elements that wrap each story, if they are not all `<article>` |

Set `flickerControl` to `false` unless you have added Chartbeat's flicker code for headlines. Its separate flicker code for image tests needs `false` too. Left out, it counts as `true`[^2] and `chartbeat_mab.js` hides the whole `<body>` until the headlines are swapped.[^3]

## Subscriber status

This does not go in `_sf_async_config`. Push it to `_cbq` right after the configuration:[^4]

```js
var _cbq = window._cbq = (window._cbq || []);
_cbq.push(['_acct', 'paid']); // 'anon' guest, 'lgdin' registered, 'paid' subscriber
```

From Chartbeat's docs; not run. Your own code has to choose the value on each page.
