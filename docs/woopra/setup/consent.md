---
title: Consent and privacy
summary: Woopra's script sets a two-year cookie as soon as it loads, so load the whole snippet only after consent. Then limit what it sends, hide IP addresses and mark sensitive fields.
status: proven
checked: 2026-12-22
sources:
  - url: https://github.com/Woopra/browser-tracker/blob/0e4aea7e785b0dfa1856874014717c18bc0bb67b/src/tracker.js
    quotes:
      - "this._processQueue('config'); this._setupCookie();"
      - "new Date().setDate(new Date().getDate() + 730)"
      - "// set cookie if configured if (this.config(KEY_USE_COOKIES)) { o.cookie = this.getCookie() || this.cookie; }"
      - "eventData.uri = eventData.uri || this.getURI();"
      - "augmentAction.call(this, eventName, eventData);"
      - "[KEY_SAVE_URL_HASH]: true"
      - "referer: document.referrer"
      - "url: clickTarget.href"
  - url: https://docs.airis.appier.com/docs/consent-management
    quotes:
      - "If you are using a CMP, you can pass the consent status of your users to AIRIS."
      - "cookie_consent: {{OnetrustActiveGroups}}"
  - url: https://docs.woopra.com/docs/hide-ip-addresses
    quotes:
      - "Click the toggle switches to enable the settings."
  - url: https://docs.airis.appier.com/docs/tracking
    quotes:
      - "these options can be toggled on to hide IP addresses or geolocation data"
      - "To manage tracking settings, go to Configure, then navigate to Admin > Tracking."
  - url: https://docs.woopra.com/docs/exclusions
    quotes:
      - "by providing an IP address, user name, user ID, user email, user agent, or event property"
      - "Start by clicking 'Add new exclusion'"
  - url: https://docs.woopra.com/docs/hide-sensitive-data
    quotes:
      - "You can either send us encoded data, or you can hide the data in post-processing."
      - "all reports, exports, and API calls will hide sensitive data for that user"
  - url: https://www.woopra.com/terms
    quotes:
      - "You hereby agree to not transfer, or cause to be transferred, to Company any of the following types of data: Social Security number"
      - "credit card number or financial account number; date of birth"
      - "Hetzner Online GmbH, Gunzenhausen"
      - "OVH Group S.A."
      - "Google Cloud"
      - "Amazon Web Services Inc."
      - "If you do not object in writing within five days of receipt of the notice, you are deemed to have accepted the new subprocessor."
      - "medical information; biometric data"
  - url: https://github.com/Woopra/browser-tracker/blob/0e4aea7e785b0dfa1856874014717c18bc0bb67b/src/constants.js
    quotes:
      - "[REGION_EU]: 'www.woopra.com/track/', [REGION_KR]: 'kr.track.airis.appier.net/track/'"
  - url: https://www.woopra.com/privacy
    quotes:
      - "Woopra and the recipients of the information described in this Policy are located in the United States"
      - "our participation in the EU-U.S. Data Privacy Framework"
  - url: https://www.woopra.com/gdpr
    quotes:
      - "have been Privacy Shield-certified since July 2017"
      - "Woopra acts as a “processor” for the services that it provides to its customers."
      - "If you are a customer and would like a copy of our DPA, please contact us"
order: 6
---

Where the law requires [consent for cookies](doc:concepts/consent-and-privacy/cookie-consent), do not load Woopra until you have it. Woopra has no setting that waits.

## Hold back the whole snippet

It is not enough to delay `woopra.track()`. The tracker writes its `wooTracker` cookie, valid for two years, as soon as the script loads.[^1] We ran the live script in a simulated page on December 22, 2026 with no calls at all: it sent nothing, but the cookie was set.

The undocumented option `use_cookies: false` does not help either. It stops the cookie's value from being sent[^1] but the cookie is still written. Events then arrive with no identifier, so each one lands on [a profile you cannot connect to anyone](doc:woopra/setup/server-side#always-send-an-identifier).

So put the snippet, `config` and `track` in one block, and let your consent tool or tag manager run it after the visitor agrees. If someone withdraws consent, delete `wooTracker` yourself and stop loading the script.

Appier's help has a guide for consent platforms, but it does something else. It passes the visitor's choice to `woopra.identify()` as a user property, so that you can build segments from it.[^2] Its sample also calls `woopra.track()` whatever the choice was. It records consent. It does not enforce it.

## Keep personal data out of addresses

Every page view sends the full address as `uri`.[^1] Setting `ignore_query_url: true` cleans only the `url` property. A password reset token or an email in a query string still reaches Woopra. This removes both the query and the part after `#` from page views:

```js
woopra.config({
  domain: 'mybusiness.com',
  ignore_query_url: true,
  save_url_hash: false,
  augment_action: (name, data) => {
    if (data.uri) data.uri = data.uri.split(/[?#]/)[0];
  }
});
```

`augment_action` and `save_url_hash` come from the tracker's source,[^1] not Woopra's help. We ran this configuration in the simulated page and `uri` arrived clean. Campaign tags are read separately and still work.

Two addresses get past it. Every request also carries the page's referrer,[^1] which for a visitor moving within your site can be the previous page's full address, token included. Send the header `Referrer-Policy: strict-origin` on pages with secrets in their address, so that the next page sees only your domain. And with `click_tracking` on, the click event holds the full address of the link in `url`.[^1] Clean that in `augment_action` too if your links carry personal data.

## Settings in the app

| Need | Setting |
|---|---|
| Do not show IP addresses | The **Hide IP Addresses** switches.[^3] In AIRIS they are under **Configure → Admin → Tracking** and can hide location too[^4] |
| Leave out staff and test accounts | **Add new exclusion**, by IP address, name, ID, email, user agent or event property[^5] |
| Hide emails from some colleagues | Mark the property sensitive, then [restrict a group](doc:woopra/admin/roles) |

Hiding a sensitive property changes only what people see. The data is still stored, so if you do not want Woopra to have it, encode it or do not send it.[^6]

## Data you may not send

The terms forbid sending Social Security, tax and government ID numbers, card and account numbers, dates of birth, login credentials, and medical or biometric data.[^7] A date of birth is an easy one to send by accident with a signup form.

## Where the data goes

Woopra acts as a processor and sends a data processing addendum on request.[^10] Ask in the same message where your project is stored, because the public documents do not say:

- The tracker's default region is called `eu`, and the only other one is Korea.[^8] That names an address, not a storage promise.
- The cloud providers among the sub-processors in the terms are Amazon Web Services and Google Cloud from the US, Hetzner from Germany and OVH from France. You have five days to object to a new one.[^7]
- The privacy policy says Woopra is in the United States and relies on the EU-U.S. Data Privacy Framework.[^9] The older GDPR page still cites Privacy Shield,[^10] which the policy does not mention, so rely on the policy.

To erase a person, see [Delete data](doc:woopra/admin/delete-data).
