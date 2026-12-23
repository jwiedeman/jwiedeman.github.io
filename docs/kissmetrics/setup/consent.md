---
title: Consent and privacy
summary: Kissmetrics sets first-party cookies as soon as it loads and documents no consent mode, so load the snippet only after consent; do not rely on its Do Not Track setting.
status: proven
checked: 2026-12-22
sources:
  - url: https://scripts.kissmetrics.io/68e287cb2aee6731962a534de77239262a73deac.2.js
    quotes:
      - "Generated: 2025-09-22"
      - "KM.sc(\"ai\",KM._i);return KM._i"
      - "KM.sc(\"ni\",a);KM._i=a"
      - "KM.sc(\"abi\",KM._abi)"
      - "KM.sc(\"vs\",\"1\",a,!0)"
      - "KM.sc(\"lv\",KM.ts())"
      - "KM.sc(\"uq\",b.join(\"|\"))"
      - "document.cookie=\"kvcd=\"+b+\"; domain=\"+a+\"; path=/;\""
      - "b._t=b._t||KM.ts()"
      - "15768E7<c&&(c=15768E7)"
      - "var a=document.navigator;if(a&&a.doNotTrack)return 1"
      - "b.InPrivateFilteringEnabled()||b.msTrackingProtectionEnabled()"
      - "\"undefined\"!=typeof KMDNTH&&KMDNTH"
  - url: https://github.com/kissmetrics/km-installer/blob/main/skills/SKILL.md
    quotes:
      - "_kms('//scripts.kissmetrics.io/' + _kmk + '.2.js');"
      - "68e287cb2aee6731962a534de77239262a73deac"
  - url: https://support.kissmetrics.io/docs/ip-blocking-and-filtering
    quotes:
      - "if(!document.cookie.toString().match(/km_ignore/)) {"
      - "This applies to your own site's tracking as well as anyone else who is using Kissmetrics."
      - "prefer to set up a separate Kissmetrics site for their staging/development environment"
  - url: https://support.kissmetrics.io/reference/introduction-1
    quotes:
      - "This also lets you queue events to be triggered when the library finishes loading."
  - url: https://support.kissmetrics.io/docs/user-privacy
    quotes:
      - "First-party cookies only"
      - "The Respect Do Not Track header option is available to customers under Javascript Settings."
      - "Kissmetrics can not always detect if a user has Do Not Track enabled"
      - "modifying your server-side code to not include the Kissmetrics Javascript if you detect the HTTP header"
      - "Disables all Kissmetrics persistent storage technologies and requires you to manually identify a person on each individual visit."
  - url: https://support.kissmetrics.io/docs/form-fields-we-do-not-track
    quotes:
      - "with a class km_ignore"
  - url: https://kissmetrics.io/terms
    quotes:
      - "have posted privacy policies disclosing cookie use and obtained required consents"
      - "Will not collect sensitive information such as health data or political beliefs"
      - "Post privacy policies containing links to the Kissmetrics Privacy Policy"
      - "Disclose third-party service providers and opt-out features"
  - url: https://kissmetrics.io/privacy
    quotes:
      - "When you submit a query, relevant data necessary to process your request is securely transmitted to these providers."
      - "We rely on Standard Contractual Clauses (SCCs) or other legally recognized transfer mechanisms"
      - "For privacy-related inquiries, please contact us"
      - "privacy@kissmetrics.io"
  - url: https://support.kissmetrics.io/docs/gdpr-compliance
    quotes:
      - "Kissmetrics would be a 'processor' of that data"
      - "Generally, this is accomplished with a data processing addendum or agreement."
order: 7
---

The snippet starts tracking as soon as it loads. Kissmetrics' help center describes no consent mode or banner integration, so your control is over when it loads.

Some of this page comes from reading the library itself: the copy Kissmetrics serves for the example key in its own installer,[^2] generated in September 2025.[^1] Yours is built from your own settings and may differ in detail.

## Cookies it sets

All are first-party.[^5] The names, and a default life of five years, come from the library code:[^1]

| Cookie | Holds |
|---|---|
| `km_ai` | The anonymous ID |
| `km_ni` | The named ID you passed to `identify`. If you identify by email, the address sits here in readable form |
| `km_abi` | A separate ID for A/B tests, set only when a test runs |
| `km_vs` | Marks the current visit; expires 30 minutes after the last page load |
| `km_lv` | Tells new visitors from returning ones |
| `km_uq` | Requests waiting to be sent, when the browser cannot use `sendBeacon` |
| `kvcd` | A test to find which domain accepts cookies; ends with the browser session |

## Wait for consent

Create the queue on every page but load the two scripts only after the visitor agrees:

```html
<script>
  var _kmq = _kmq || [];
  var _kmk = _kmk || 'YOUR_API_KEY';
  function _kms(u) {
    var s = document.createElement('script');
    s.async = true;
    s.src = u;
    document.head.appendChild(s);
  }
  function loadKissmetrics() {
    _kms('//i.kissmetrics.io/i.js');
    _kms('//scripts.kissmetrics.io/' + _kmk + '.2.js');
  }
  if (/(^|; )analytics_consent=yes/.test(document.cookie)) loadKissmetrics();
</script>
```

Call `loadKissmetrics()` from your banner's accept button too, and replace `analytics_consent` with your banner's own cookie. Calls pushed to `_kmq` earlier on the same page wait and are sent once the library loads,[^4] stamped with the time of sending.[^1] If nothing from before consent may be recorded, do not push it. The pattern follows Kissmetrics' example of skipping the loader when a cookie is present.[^3] We have not run it against a live account.

If someone withdraws consent, delete the `km_` cookies yourself, stop loading the scripts and reload the page. The library sets the cookies on your top-level domain, such as `.example.com`,[^1] so name that domain when you delete them.

## Do Not Track is weak

There is a **Respect Do Not Track Header** switch in [[fact:kissmetrics#js_settings_path]]. Kissmetrics warns that it cannot always detect the signal and advises leaving the snippet out on your server when the header is present.[^5]

Take that advice. In the library copy we read, the browser check looks at `document.navigator`, which browsers do not have (the object is `window.navigator`), so it can never match. A second check uses a function from old Internet Explorer. What is left is a flag, `KMDNTH`, that something else has to set.[^1] When we requested `i.js` with a `DNT: 1` header on December 22, 2026, the reply was the same as without it and set no flag. The library also contains no check for Global Privacy Control.

## Collect less

| Need | How |
|---|---|
| Keep a form field out | Add the class `km_ignore`[^6] |
| No cookies at all | Track only from the server and identify people yourself on each visit[^5] |
| Exclude staff | Do not load the snippet for them, or send staging traffic to a separate site[^3] |
| Let one person opt out everywhere | Kissmetrics' opt-out page, which covers every site using its JavaScript[^3] |

## Contract and personal data

Kissmetrics' terms make you responsible for cookie notices and consent. They bar sending sensitive information such as health data or political beliefs, and require your privacy policy to link to theirs and to disclose the opt-out.[^7]

Under GDPR Kissmetrics is a processor, which calls for a data processing agreement.[^9] Its privacy contact is privacy@kissmetrics.io, and it relies on standard contractual clauses "or other legally recognized transfer mechanisms" for transfers to the United States. Questions typed into its AI chat are sent, with the data needed to answer them, to outside language-model providers.[^8]

To erase a person, see [Delete data](doc:kissmetrics/admin/delete-data#one-person).
