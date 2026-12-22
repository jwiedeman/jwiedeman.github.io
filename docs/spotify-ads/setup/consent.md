---
title: Consent mode and cookies
summary: 'Call spdt(''consent'', ''pending'') before the pixel''s conf line, then ''granted'' or ''denied'' from your consent banner on every page. Until granted, the pixel sends and stores nothing.'
status: proven
checked: 2026-12-22
sources:
  - url: https://pixel.byspotify.com/ping.min.js
    quotes:
      - 'Use ''pending'', ''granted'' or ''denied''.'
      - 'F=["pending","granted","denied"],q="granted"'
      - 'return i.length>=100?'
      - '"denied"===u&&(r=i,i=[]'
      - '"denied"===q?Promise.resolve():e(t)'
      - '?"__pdst":"__spdt"'
      - 't||(t=s(),k(I,t,365),t=P(I))'
      - 'sessionStorage.setItem(I,s())'
      - 'sessionStorage.setItem("click_id",r)'
      - 'localStorage.setItem(n,JSON.stringify(r))'
      - '"spdt_opt_out"===t[0]'
      - '(k(Se,"1",3650),!0)'
      - 'Se="__spdt_opt_out"'
      - '; SameSite=Strict; path=/'
      - '"granted"===u?(n(),a=i,i=[],a.forEach('
      - 'localStorage.setItem("user_hashed_email",o)'
      - 'this.time=l()'
      - '[Automated Matching] Form submission detected!'
      - '$e=new Set(["email","phone","firstName","city","state","postalCode","country"])'
      - 'aam_geo_country:(m=n.country,m?m.trim().toLowerCase():null)'
      - 'localStorage.setItem(i,a)'
      - 'partner_user_id",a)'
      - 'Non-form submission button clicked'
      - 'aam_user_hashed_email:a,aam_user_hashed_phone_number:u,aam_user_hashed_first_name:c,aam_user_hashed_last_name:s'
      - 'crypto.subtle.digest("SHA-256",r)'
  - url: https://developer.spotify.com/documentation/ads-api/reference/v3.0/createPixelInBusiness
    quotes:
      - 'Whether AAM is enabled for this pixel. If false, no fields will be used for matching'
      - 'Whether 1p cookie tracking is enabled for this pixel. When false, no first-party cookies will be used for tracking.'
      - 'Allowed values: "EMAIL", "PHONE", "FIRST_NAME", "LAST_NAME", "DATE_OF_BIRTH", "GENDER", "CITY", "STATE", "ZIP", "COUNTRY", "EXTERNAL_ID"'
  - url: https://developer.spotify.com/documentation/ads-api
    quotes:
      - 'Pixel and dataset responses now include optional cookie_opt_in'
order: 3
---

The pixel has its own consent switch. It is granted by default, so without the call below the pixel tracks from the first page view.[^1]

```javascript
spdt('consent', 'pending');          // first, before spdt('conf', ...)
spdt('conf', { key: 'YOUR_PIXEL_KEY' });
spdt('view');
// later, from your consent banner's callback:
spdt('consent', 'granted');          // or 'denied'
```

Not run against a live dataset. It follows the code of Spotify's `ping.min.js`, version 2.6.1, which is also the source for the table.[^1]

| State | What the pixel does |
|---|---|
| Never set | Works normally |
| `pending` | Sends and stores nothing. Holds up to 100 calls in memory and drops the rest |
| `granted` | Runs the held calls in order, then works normally |
| `denied` | Throws away the held calls and ignores later ones |

Four things follow from how it is written:

- **It is not remembered.** Your banner's code must set the state again on every page load.
- **Order matters.** Calls made before the first consent call run at once.
- **Held events can be lost.** They live in memory, so a visitor who leaves before answering is never counted. Released events carry the time of release, not the time of the action.[^1]
- **`denied` does not clean up.** Cookies and stored values from an earlier `granted` stay until you delete them.

The script file itself is still downloaded from Spotify while consent is pending. If your rules forbid even that request, load the pixel only after consent instead. The script contains nothing that reads Google consent mode or an IAB string, so the banner has to make this call itself. For the choice between the two approaches see [cookie consent](doc:concepts/consent-and-privacy/cookie-consent).

## What the pixel stores

| Name | Where | Holds | Lasts |
|---|---|---|---|
| `__spdt` | First-party cookie, `SameSite=Strict` | Random visitor ID | 365 days |
| `__spdt` | Session storage | Session ID | The session |
| `click_id` | Session storage | Spotify's click ID, from `spclid` in the address | The session |
| `spdt-` and a number | Local storage | An event waiting to be sent | Until sent |
| `alias_id`, `user_hashed_email`, `user_hashed_phone_number`, `partner_user_id` | Local storage | IDs you passed with `alias` | Until cleared |
| Names starting `aam_` | Local storage | Form values picked up by [automated matching](#automated-matching-reads-your-forms) | Until cleared |
| `__spdt_opt_out` | Cookie | Opt-out flag | 10 years |

On a site with old Podsights code the first two are called `__pdst`.[^1] List both names in your cookie notice.

Opening any page with `spdt_opt_out` in the query string sets the opt-out cookie, and the pixel then stays off in that browser whatever the consent state. That makes it useful for a "do not track me" link. The pixel has to be running to set it, so the link does nothing while consent is `pending` or `denied`.[^1]

Pixels also have a cookie opt-in setting, `cookie_opt_in` in the Ads API.[^3] When it is off, Spotify says no first-party cookies are used for tracking.[^2] We found no check for it in version 2.6.1 of the script, so do not rely on it to keep the cookie off the page.

## Automated matching reads your forms

If automated matching is on for the pixel, the script watches form submissions, and buttons outside forms, and sends what the visitor typed. It hashes everything but the country, keeps the values in local storage and adds them to later events. Version 2.6.1 acts on email, phone, first name, city, state, postal code and country.[^1] The setting (`aam_opt_in`) also lists last name, date of birth and gender as allowed fields,[^2] so a later version could collect more. Check it before you describe the pixel in a privacy notice. A SHA-256 hash of an email address still identifies a person to anyone who holds the same address.
