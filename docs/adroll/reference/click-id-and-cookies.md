---
title: Click ID and cookies
summary: AdRoll adds adct to every ad's landing URL and the pixel sets __adroll, __adroll_fpc, _adroll_shared and __ar_v4; keep adct intact through redirects or click-through conversions are lost.
status: reviewed
checked: 2026-12-22
sources:
  - url: https://web.archive.org/web/20250808035401/https://help.adroll.com/hc/en-us/articles/15849206955277-Future-proofing-attribution-and-conversion-measurement-using-a-URL-query-string-parameter
    quotes:
      - "to the landing page URL for every ad at the moment the ad is served"
      - "the adct parameter is not visible in the AdRoll platform"
      - "The parameter value is an internal AdRoll identifier of 140 characters or less."
      - "Redirects that strip or alter the query string parameter in any way must be avoided"
      - "The Pixel must fire in all your landing pages to capture the adct query string parameter value."
      - "https://landingpage.com/url?utm_campaign=display&adct=[value]"
      - "we are not currently using this parameter to calculate click-through attribution, instead, we continue using 3PC-based attribution"
      - "Can the adct parameter be used for custom reporting?"
      - "we cannot provide value translation"
      - "Adobe Analytics will only track query string parameters if the implementation is configured to expressly capture them"
  - url: https://apidocs.nextroll.com/server-to-server-api/overview.html
    quotes:
      - "If you use a third-party click tracker in your ad click URLs, ensure you pass the adct to the final landing page URL."
      - "At minimum, every event must include at least one of these identifiers"
  - url: https://www.nextroll.com/privacy
    quotes:
      - "is named \"__adroll\", \"__ar_v4\", \"_adroll_shared\" and \"__adroll_fpc.\""
      - "We may drop a __adroll cookie with value opt-out if you opt-out"
      - "We may drop a __consent cookie that stores the consent choices you have made"
      - "GDPR consent parameters for recording via ad server callbacks"
      - "for users redirected through Safari bounce"
      - "Cookies we set expire (and are then deleted) 13 months from the last time your device accessed a Digital Property using NextRoll Technology."
      - "We delete personal data associated with mobile and cookie identifiers after 12 months"
      - "recognize and honor Opt-Out Preference Signals such as the Global Privacy Control (GPC)"
  - url: https://s.adroll.com/j/roundtrip.js
    quotes:
      - 'extract_query_param("adct",window.location.search.substr(1))'
      - '_set_global("adct",q)'
      - 'this.set("__adroll_fpc",d,8766,b||c)'
      - "e.setTime(e.getTime()+36E5*c)"
  - url: https://webkit.org/tracking-prevention/
    quotes:
      - "ITP deletes all cookies created in JavaScript and all other script-writeable storage after 7 days of no user interaction with the website."
  - url: https://web.archive.org/web/20251006002821/https://help.adroll.com/hc/en-us/articles/212013988-Audience-Duration
    quotes:
      - "from 1 to 120 days, determines how long a visitor remains in that audience"
      - "Each time that same user revisits your site, the cookie duration is reset."
      - "we recommend a duration of 90 days"
  - url: https://apidocs.nextroll.com/audience-api/reference.html
    quotes:
      - "Number of days (1 to 540) members are valid in a segment"
---

## The `adct` parameter

AdRoll adds `adct` to the landing page address when it serves the ad, so you will not see it in the ad's settings:[^1]

```text
https://example.com/page               becomes  https://example.com/page?adct=VALUE
https://example.com/page?utm_source=x  becomes  https://example.com/page?utm_source=x&adct=VALUE
```

The value is an internal ID of up to 140 characters. AdRoll will not translate it, so it is no use in your own reports.[^1]

Three things break it:

- a redirect that drops or changes the query string[^1]
- a click tracker that does not pass `adct` to the final address[^2]
- a landing page without the pixel, which is what reads the value[^1]

The pixel reads `adct` from the address of the page it is on and keeps it in a page variable.[^4] Your own code cannot find it there on a later page. If you plan to use the [server API](doc:adroll/setup/server-side), store the value yourself on arrival, because each event sent there needs the click ID or the first-party cookie.[^2]

Do not assume that `adct` already replaces third-party cookies. The latest copy of AdRoll's article that we could read, from August 2025, says click-through attribution still relied on those cookies and that `adct` was a preparation.[^1]

In analytics tools that report full addresses, `adct` splits one page into many rows. Exclude the parameter there. Adobe Analytics ignores it unless you set it up to capture it.[^1]

## Cookies

NextRoll's privacy notice names four advertising cookies: `__adroll`, `__ar_v4`, `_adroll_shared` and `__adroll_fpc`. It does not say what each is for.[^3] A few points can be established:

| Name | What we know |
|---|---|
| `__adroll_fpc` | The first-party cookie on your own domain. The pixel sets it with a lifetime of 8,766 hours, one year[^4] |
| `__adroll` | Holds the value `opt-out` if the person opted out[^3] |
| `__consent`, `__adroll_consent_params` | Store consent choices and the details sent with them[^3] |
| `__adroll_bounced3` | Set for visitors sent through a redirect in Safari[^3] |

The privacy notice gives cookies a life of 13 months, restarted at each visit to any site that uses NextRoll. Browsing data tied to them is deleted after 12 months.[^3] Safari is stricter. It deletes cookies made in JavaScript, as `__adroll_fpc` is, after 7 days in which the person does not interact with your site.[^5]

NextRoll treats a Global Privacy Control signal as an opt-out.[^3]

## How long a visitor stays in an audience

That is a separate setting on each audience: [[fact:adroll#audience_duration]], restarted at each visit. AdRoll recommends 90 days.[^6] The API documents a wider range, up to 540 days.[^7] In Safari the cookie can be gone long before either limit.
