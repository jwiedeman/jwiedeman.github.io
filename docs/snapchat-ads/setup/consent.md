---
title: "Consent and opt-outs"
summary: "Snap's terms make you responsible for notice and consent; load the pixel only after consent, and flag opted-out server events with LMU on the web or advertiser_tracking_enabled 0 in apps."
status: proven
checked: 2026-12-22
sources:
  - url: https://www.snap.com/terms/personal-data
    quotes:
      - "in jurisdictions that require informed consent for storing and accessing cookies or other information of a data subject (including the European Union), you must ensure, in a verifiable manner, that each data subject provides you with the necessary consent"
      - "a clear and prominent notice on each webpage where you utilise the Business Services"
      - "will not contain any information collected from an online service directed to children"
      - "(ii) health information, including any health information further detailed in our Business Help Center"
      - "information about user's financial status, racial or ethnic origin, religious beliefs or preferences"
  - url: https://c15t.com/docs/integrations/snapchat-pixel
    quotes:
      - "sends no consent signal to Snapchat"
      - "c15t defines no snaptr function and loads nothing from Snapchat"
      - "After revocation window.snaptr still exists, so its presence does not mean marketing is allowed."
      - "removing a script element does not stop code that already ran"
      - "The reload does not delete cookies the vendor already set"
  - url: https://developers.snap.com/api/marketing-api/Conversions-API/Parameters
    quotes:
      - "Used to indicate an OPT_IN or OPT_OUT for WEB events. For users of iOS 14.5 and above that are OPT_OUT, set this parameter’s value to a list that has a single element of the value LMU. Otherwise, do not set this parameter."
      - "Set it to 1 or 0 to indicate an OPT_IN or OPT_OUT respectively for MOBILE_APP events."
      - "please set this parameter to the user’s ATT Authorization Status"
      - "Accepted values are:\nLMU\nDELETE"
  - url: https://developers.snap.com/api/marketing-api/Conversions-API/UsingTheAPI
    quotes:
      - "For WEB events, you can mark an event as an opt out event by setting the data_use parameter to a list that contains a single value of “lmu”."
      - "you will still be allowed to report MOBILE_APP opt outs using the data_use parameter"
  - url: https://www.snap.com/terms/ldu
    quotes:
      - "Snap agrees not to link off the user’s device any identifiable user or device data within that Event Data with any identifiable user or device data relating to that user collected by Snap’s mobile apps for targeted advertising or advertising measurement purposes"
  - url: https://www.snap.com/terms/us-privacy
    quotes:
      - "“CLA Personal Information” means personal information you provide to Snap via Customer List Audience of consumers in a U.S. State with an in force State Privacy Law."
      - "You will remove from the Business Services the Customer Personal Information of any consumers who have: (i) withdrawn consent; (ii) opted out of targeted advertising; or (iii) opted out of the sale or sharing of personal information."
      - "means personal information you provide to Snap of California consumers via Business Services other than Customer List Audience"
order: 6
---

## What Snap's terms require of you

By sending data you promise Snap several things.[^1]

- Where the law requires consent for cookies, including in the European Union, you have obtained it and can prove it. The rules are on the [GDPR](doc:concepts/compliance/gdpr) and [ePrivacy](doc:concepts/compliance/eprivacy-directive) pages.
- Every page that uses the pixel carries a clear notice that Snap collects data there.
- You send no data from services aimed at children, and no sensitive data, such as health, finances, ethnicity or religion. A page address or product name can give this away, so check what your events contain.

## The pixel

Snap's developer documentation describes no consent call for the pixel. The usual approach is to load the base code only after the visitor agrees, through your consent tool or a tag manager rule. The consent tool c15t, for example, defines no `snaptr` function and loads nothing from Snap until then, and passes no consent signal to Snap at all.[^2]

Withdrawal is the hard part. Code that has already run keeps running after its script tag is removed, and `snaptr` still exists, so its presence does not mean the visitor agrees. Reload the page after withdrawal and check consent before each of your own `snaptr` calls. The reload does not delete cookies already set.[^2] Delete `_scid` yourself.

## The Conversions API

Each server event can carry the visitor's choice:[^3]

| Event source | Field | Opted out |
|---|---|---|
| Web | `data_processing_options` | `["LMU"]`. Otherwise leave the field out |
| App | `advertiser_tracking_enabled`, inside `app_data` | `0`; `1` for opted in. On iOS 14.5 and later, send the App Tracking Transparency status |

Snap's pages disagree about the web field. The parameter reference names `data_processing_options`, as above, and describes it in terms of iOS users.[^3] The usage guide still says to set `data_use` to a list holding `lmu`, and accepts that older field for apps too.[^4] We follow the parameter reference; check a flagged event with the [validate endpoint](doc:snapchat-ads/setup/server-side#test) before relying on it. The reference also lists the value `DELETE` without explaining it.[^3]

For a flagged event that Snap honors, it agrees not to link the identifiable data in it, off the device, with what its own apps know about that person for ad targeting or measurement.[^5] Snap still receives the event. If a visitor refused tracking under a law that requires consent, do not send it at all.

## US opt-outs

Under Snap's US privacy terms you must remove people who withdraw consent or opt out of targeted advertising, sale or sharing. This covers customer lists for every state with a privacy law in force, and for Californians the data you send in other ways too, such as conversion events.[^6]
