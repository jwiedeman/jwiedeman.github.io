---
title: "Consent"
summary: "Make tags respect the visitor's choice, with consent mode for Google tags and additional consent checks for everything else."
status: reviewed
checked: 2026-12-16
sources:
  - https://support.google.com/tagmanager/answer/10718549
  - https://developers.google.com/tag-platform/security/guides/consent
  - https://developers.google.com/tag-platform/security/concepts/consent-mode
  - https://developers.google.com/tag-platform/security/guides/consent-debugging
  - https://developers.google.com/tag-platform/tag-manager/templates/consent-apis
  - https://support.google.com/tagmanager/answer/16054531
  - https://support.google.com/tagmanager/answer/17326492
order: 7
---

GTM does not show a consent banner. Your banner, usually a consent management platform (CMP), collects the choice. GTM holds it as a set of consent types, each `granted` or `denied`, and tags check them.

| Consent type | Covers |
|---|---|
| `ad_storage` | Advertising cookies |
| `ad_user_data` | Sending user data to Google for advertising |
| `ad_personalization` | Personalized advertising |
| `analytics_storage` | Analytics cookies |
| `functionality_storage` | Storage for site features, such as language |
| `personalization_storage` | Storage for recommendations and similar |
| `security_storage` | Sign-in, fraud prevention |

You can add your own types if your CMP uses them.

## Choose basic or advanced

| | Basic | Advanced |
|---|---|---|
| Before a choice | Google tags do not run | Google tags run without cookies and send limited pings |
| If refused | Nothing is sent | Cookieless pings continue |
| Modeled conversions | General model | Model built from your own data |
| Trade-off | More missing data | Requests leave the browser before consent |

This is a legal decision, not a technical one. Ask whoever is responsible for privacy.

## Set it up with a CMP

1. **Tags → New → Tag Configuration**, open the Community Template Gallery and add your CMP's template.
2. Set the default for each type, per region if you need to. Google expects at least the first four types in the table.
3. Use the trigger **Consent Initialization - All Pages**. It runs before everything else, and only consent tags belong on it.
4. Make sure the same banner is not also installed in the site's code.
5. Switch on the overview: [[fact:google-tag-manager#container_settings_path]] → **Enable consent overview**. Then click the Consent Overview icon on the Tags page to see every tag's setting and edit them in bulk.

## Set every tag

Open a tag, then **Advanced Settings → Consent Settings**.

**Built-in checks.** The Google tag, Google Analytics, Google Ads, Floodlight and Conversion Linker change their own behavior. Leave additional checks off for advanced mode. For basic mode, require the relevant type so that they do not fire at all.

**Everything else.** Custom HTML has no built-in checks and ignores consent, and so do tags that list none on this screen. Choose **Require additional consent for tag to fire** and add, for example, `ad_storage`.

The check is made at the moment the tag is triggered. Google describes no retry when consent arrives later, so give it a second trigger on the event your CMP pushes after a choice, and set firing to **Once per page**.

## Without a template

If you must set it from the page, this goes above the GTM snippet:

```html
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('consent', 'default', {
    ad_storage: 'denied',
    ad_user_data: 'denied',
    ad_personalization: 'denied',
    analytics_storage: 'denied',
    wait_for_update: 500
  });
</script>
```

When the visitor chooses, and on every later page, because consent mode remembers nothing:

```javascript
gtag('consent', 'update', {
  ad_storage: 'granted',
  ad_user_data: 'granted',
  ad_personalization: 'granted',
  analytics_storage: 'granted'
});
```

`wait_for_update` gives the banner that many milliseconds to answer before tags send data.

Do not run these commands from a Custom HTML tag. They join the back of the data layer queue, so tags for the current event can fire on the old state. A [custom template](doc:google-tag-manager/use/templates) using `setDefaultConsentState` and `updateConsentState` is processed ahead of the queue.

## Other controls

- **Set consent mode override** (Settings page) forces `denied` as the default in regions you pick, for sites where the page cannot set it early enough. It covers destination tags only.
- **Data transmission controls** (Settings page) limit or stop what Google tags send while consent is denied.
- `ads_data_redaction` strips ad click IDs when `ad_storage` is denied. `url_passthrough` carries them from page to page in the URL instead of a cookie.

## Check it

In Tag Assistant select the first **Consent** event and open the **Consent** tab: it shows the on-page default and the update. Test refusing as well as accepting, then look at the browser's cookies. If new marketing cookies appear after a refusal, look for a tag without a check, or a script outside GTM.

The consent types and the rules behind them are explained in [consent mode](doc:concepts/consent-and-privacy/consent-mode-v2).
