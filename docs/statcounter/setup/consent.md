---
title: Privacy and consent
summary: Statcounter sets a two-year first-party cookie and stores IP addresses. What it writes, how to mask addresses, how to hold it until consent, and where its own GDPR advice is weak.
status: proven
checked: 2026-12-22
sources:
  - url: https://statcounter.com/about/legal/
    quotes:
      - "The information that is recorded consists of the date and time of visit, ip address, browser (e.g. Firefox 3.5), operating system version (e.g. Windows XP), screen resolution (e.g. 800x600), referring link, the current page url and the current page title."
      - "We both own the data regarding visitors to your Web site that we collect."
  - url: https://www.statcounter.com/counter/counter.js
    quotes:
      - 's="is_visitor_unique"'
      - '63072e6:r!=="session"'
      - "; SameSite=Lax"
      - "statcounter.com/localstorage/"
      - "sc_medium_source"
      - "statcounter_config"
      - 'sessionStorage.setItem("statcounter_bounce","1")'
      - 'sessionStorage.setItem("statcounter_pending"'
      - 'p=o.update_cookie(e,A)'
      - 'typeof window.sc_first_party_cookie!="undefined"&&sc_first_party_cookie=="0"&&(ie="disabled")'
  - url: https://statcounter.com/about/set-refusal-cookie/
    quotes:
      - 'a 3rd pary Statcounter analytics cookie (called "is_unique") will usually be placed in your browser'
      - "Your decision to refuse/accept the Statcounter analytics cookie applies to all websites which use the Statcounter service"
  - url: https://statcounter.com/support/faq/314-statcounter-and-the-gdpr/
    quotes:
      - "an IP address should not be treated as personal data"
      - 'you can turn on the "mask ip address" setting available in project settings. This will remove the last octet of the ip address.'
      - "We will no longer allow any personal data to be stored in our IP labels or custom tags."
      - "This can be set at https://statcounter.com/log-quota/."
  - url: https://statcounter.com/cookiebot/
    quotes:
      - '<script data-cookieconsent="statistics" type="text/plain">'
      - "if (window.statCounterInitialized) return;"
  - url: https://unpkg.com/@statcounter/nextjs@0.1.9/README.md
    quotes:
      - "sc_manageConsent={true}"
      - 'import { StatCounter } from "@statcounter/nextjs";'
      - "<Statcounter project_id={1234567}"
      - "Supported values are : * ```vanillaconsent``` * ```cookieyes``` * ```cookiebot``` * ```react-cookie-consent```"
  - url: https://www.statcounter.com/counter/recorder.js
    quotes:
      - 'getSessionConfig("sc_unmask_"+e)==1&&(f=!1)'
      - 'maskAllInputs:f'
      - 'blockClass:"session-replay-block"'
  - url: https://statcounter.com/support/faq/316-what-to-include-in-your-privacy-policy/
    quotes:
      - "This is a template privacy policy extract to assist Statcounter members to comply with relevant data protection legislation."
      - 'a Statcounter cookie (called "is_unique") may be placed in your browser'
  - url: https://statcounter.com/features/
    quotes:
      - "Store notes, business names, customer IDs, and more."
  - url: https://statcounter.com/cookieyes/
    quotes:
      - "document.addEventListener('cookieyes_consent_update', handler);"
      - "if (allowed) initStatCounter();"
  - url: https://unpkg.com/@statcounter/nextjs@0.1.9/dist/index.js
    quotes:
      - "return parsed.categories.includes('analytics');"
      - "react-cookie-consent selected but sc_cmpCookieName is missing."
order: 3
---

In the EU, plan to ask before Statcounter loads. It writes to the visitor's device for analytics, which the [ePrivacy Directive](doc:concepts/compliance/eprivacy-directive#what-is-exempt) does not exempt, although a few countries allow narrow exceptions. The data includes an IP address and a visitor ID.

## What it collects and stores

Each page view sends the time, IP address, browser, operating system, screen size, referrer, page URL and page title.[^1] Anything personal in a URL or title goes along with them, so [clean those first](doc:concepts/consent-and-privacy/pii-exposure).

In the browser, the current script writes:[^2]

| Name | Where | What it is |
|---|---|---|
| `sc_is_visitor_unique` | First-party cookie on your domain, two years, `SameSite=Lax` | Project number, a random visitor ID and visit counts |
| `statcounter.com/localstorage/` | localStorage | The same value if the cookie cannot be set, or the part that does not fit in it |
| `sc_medium_source` | localStorage | Recent traffic sources |
| `statcounter_config` | sessionStorage | Project settings |
| `statcounter_bounce`, `statcounter_pending`, `statcounter_exit_domain` | sessionStorage | Whether the visit has one page so far, page views waiting to be confirmed, the last outside site clicked |

Statcounter's cookie page and privacy template name none of these. They describe only `is_unique`, a third-party cookie that a visitor can refuse on Statcounter's site for every site that uses the service.[^3] A cookie notice copied from [Statcounter's template](https://statcounter.com/support/faq/316-what-to-include-in-your-privacy-policy/)[^8] therefore misses the first-party cookie. Check your own site and list what you find.

## Statcounter's view of the GDPR

Statcounter argues that an IP address is not personal data in the hands of a site owner who cannot identify the person.[^4] Do not rely on that. The GDPR's own recitals list IP addresses and cookie identifiers as [personal data examples](doc:concepts/compliance/gdpr#cookie-ids-and-ip-addresses-are-personal-data), and here the address sits beside a visitor ID that lasts two years.

The terms also say that you and Statcounter both own the visitor data.[^1] Read that before you describe Statcounter as only a processor in your records. The legal page we read contains no data processing agreement; ask support for one.

## Hold it until consent

Set the variables, but load `counter.js` only after a yes. Statcounter publishes a version of its code for Cookiebot[^5] and one for CookieYes,[^10] both following this pattern:

```html
<script>
  var sc_project = 1234567;
  var sc_invisible = 1;
  var sc_security = "abcdef12";
  function initStatCounter() {
    if (window.statCounterInitialized) return;
    window.statCounterInitialized = true;
    var s = document.createElement('script');
    s.src = 'https://www.statcounter.com/counter/counter.js';
    s.async = true;
    document.head.appendChild(s);
  }
</script>
```

Call `initStatCounter()` from your banner's "analytics accepted" callback, and on later pages when the saved choice is yes. Leave out the `<noscript>` image, which cannot wait for consent. We did not run this sample against a live project.

The Next.js package has this built in: set `sc_manageConsent={true}` and name the consent tool in `sc_CMP`. It knows Cookiebot, CookieYes, vanilla CookieConsent and react-cookie-consent.[^6] Its README writes the tag as `<Statcounter>` in these examples, but the component you import is `<StatCounter>`, with a capital C.

With react-cookie-consent you must also give the cookie's name in `sc_cmpCookieName`, and the package expects that cookie to hold JSON with a `categories` list that includes `analytics`.[^11] A cookie that only says `true` never counts as consent, so nothing is recorded. We read this in the code of version 0.1.9 and did not run it.

## Reduce what is stored

- **Mask IP addresses.** The project setting **mask ip address** drops the last part, so `203.102.102.98` becomes `203.102.102.*`.[^4] It is weaker than it sounds, since the visitor ID stays.
- **Do not count on `sc_first_party_cookie`.** The script accepts `var sc_first_party_cookie="0";`, which is undocumented.[^2] In our test on 2026-12-22 the page view then set no cookie, but the first click on an exit link or download set `sc_is_visitor_unique` anyway. The page view itself was still sent, and sessionStorage was still used.
- **Keep names out of labels and tags.** Statcounter's GDPR page forbids personal data in both,[^4] while its features page suggests labels for customer IDs.[^9] Follow the GDPR page.
- **Shorten retention** at [[fact:statcounter#retention_setting]].[^4]

## Session replay

Recording masks everything typed into form fields unless a project setting turns that off. Text already on the page is not masked. Add the class `session-replay-block` to any element that shows personal details, such as an account page or order summary, and the recorder skips its contents.[^7] The class comes from the recorder's code; we found no help page about it, so watch a recording to confirm.
