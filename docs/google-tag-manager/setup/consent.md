---
title: "Consent"
summary: "Make tags respect the visitor's choice, with consent mode for Google tags and additional consent checks for everything else."
status: proven
checked: 2026-12-23
sources:
  - url: https://developers.google.com/tag-platform/security/concepts/consent-mode?hl=en
    quotes:
      - "Enables storage, such as cookies (web) or device identifiers (apps), related to advertising."
      - "you prevent Google tags from loading until a user interacts with a consent banner"
      - "no data is transferred to Google at all"
      - "it provides an advertiser-specific model as opposed to a general model"
      - "Tags and SDKs for the following Google products contain built-in consent checks"
      - "If you create tags that don't have built-in consent checks, you can add checks in Tag Manager using configuration in Advanced > Consent Settings."
      - "Consent can be granted or denied for each type."
  - url: https://www.simoahava.com/analytics/consent-settings-google-tag-manager/
    quotes:
      - "You can actually add any consent types you like into the respective API calls and tag settings."
      - "Consent Initialization is a trigger that fires before any other trigger in the container."
      - "Check the box next to Enable consent overview."
      - "You can mass edit the consent check settings for tags"
      - "Built-in Consent Checks is only visible if the template is accessing consent state in its code."
      - "The tag will only fire if all the listed consent types have the granted state."
  - url: https://developers.google.com/tag-platform/security/guides/consent-debugging
    quotes:
      - "Search for your CMP provider's tag and click Add to workspace."
      - "In Triggering, select the Consent Initialization - All Pages trigger."
      - "Make sure that the tag loads consent defaults for at least these four parameters"
      - "In the Summary, select the earliest Consent event."
      - "select the Consent tab and check the On-page Default column"
  - url: https://developers.google.com/tag-platform/security/guides/consent
    quotes:
      - "The order of the code here is vital. If your consent code is called out of order, consent defaults won't work."
      - "Since consent mode doesn't save consent choices, update the consent status as soon as a user interacts with your consent management solution."
      - "call the update command accordingly on subsequent pages"
      - "to control how long to wait before data is sent"
      - "ad click identifiers sent in network requests by Google Ads and Floodlight tags will be redacted"
      - "you can optionally elect to pass information about ad clicks through URL parameters across pages using URL passthrough"
  - url: https://funnelysis.com/blogs/consent-mode-tested
    quotes:
      - "A signal that is left out of the default was treated as granted."
      - "ad_user_data and ad_personalization were set to granted by the global default"
      - "Google Override applies only to ad_storage, analytics_storage, ad_user_data, and ad_personalization."
      - "keeps them denied until the banner sends an update"
      - "In my tests, it needed both settings together on a first load"
      - "the Google tag had already fired before the default was applied"
      - "it fired while consent was denied"
      - "sets the four main consent signals to denied when the page loads"
      - "In GTM, it is called Override consent mode defaults."
      - "it does not change the consent state at all"
  - url: https://developers.google.com/tag-platform/tag-manager/templates/consent-apis
    quotes:
      - "gtag commands are queued after all other pending messages and may not be processed before the next event begins"
  - url: https://developers.google.com/tag-platform/tag-manager/templates/api
    quotes:
      - "The update is guaranteed to be processed in this container before any queued items in the data layer."
  - url: https://www.analyticsmania.com/post/tag-in-google-tag-manager-is-not-firing/
    quotes:
      - "If consent is given after the moment when the tag was supposed to fire, the tag *will NOT re-fire*."
order: 7
---

GTM does not show a consent banner. Your banner, usually a consent management platform (CMP), collects the choice. GTM holds it as a set of consent types, each `granted` or `denied`, and tags check them.[^1]

| Consent type | Covers |
|---|---|
| `ad_storage` | Advertising cookies |
| `ad_user_data` | Sending user data to Google for advertising |
| `ad_personalization` | Personalized advertising |
| `analytics_storage` | Analytics cookies |
| `functionality_storage` | Storage for site features, such as language |
| `personalization_storage` | Storage for recommendations and similar |
| `security_storage` | Sign-in, fraud prevention |

You can add your own types if your CMP uses them.[^2]

## Choose basic or advanced

Google offers two ways to run its tags:[^1]

| | Basic | Advanced |
|---|---|---|
| Before a choice | Google tags do not run | Google tags run without cookies and send limited pings |
| If refused | Nothing is sent | Cookieless pings continue |
| Modeled conversions | General model | Model built from your own data |
| Trade-off | More missing data | Requests leave the browser before consent |

This is a legal decision, not a technical one. Ask whoever is responsible for privacy.

## Set it up with a CMP

1. **Tags → New → Tag Configuration**, open the Community Template Gallery and add your CMP's template.[^3]
2. Set the default for each type, per region if you need to. Google expects at least the first four types in the table.[^3] List all four in every regional default as well. In Funnelysis's tests, a type left out of the default was treated as granted, and one left out of a regional default took its value from the global default.[^5]
3. Use the trigger **Consent Initialization - All Pages**.[^3] It runs before everything else,[^2] and only consent tags belong on it.
4. Make sure the same banner is not also installed in the site's code.
5. Switch on the overview: [[fact:google-tag-manager#container_settings_path]] → **Enable consent overview**. Then click the Consent Overview icon on the Tags page to see every tag's setting and edit them in bulk.[^2]

## Set every tag

Open a tag, then **Advanced Settings → Consent Settings**.[^1]

**Built-in checks.** The Google tag, Google Analytics, Google Ads, Floodlight and Conversion Linker change their own behavior.[^1] Leave additional checks off for advanced mode. For basic mode, require the relevant type so that they do not fire at all.

**Everything else.** Custom HTML has no built-in checks and fires even when consent is denied.[^5] The same goes for any tag that lists no built-in checks on this screen.[^2] Choose the option that requires additional consent and add, for example, `ad_storage`. With several types listed, all must be granted.[^2]

The check is made at the moment the tag is triggered. If consent comes later, the tag does not fire again by itself, according to Analytics Mania.[^8] Give it a second trigger on the event your CMP pushes after a choice, and set firing to **Once per page**.

## Without a template

If you must set it from the page, this goes **above** the GTM snippet. In Funnelysis's test, a default placed below it arrived after the Google tag had already fired.[^5]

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

When the visitor chooses, and on every later page, because consent mode remembers nothing:[^4]

```javascript
gtag('consent', 'update', {
  ad_storage: 'granted',
  ad_user_data: 'granted',
  ad_personalization: 'granted',
  analytics_storage: 'granted'
});
```

`wait_for_update` gives the banner that many milliseconds to answer before tags send data.[^4]

Do not run these commands from a Custom HTML tag. They join the back of the data layer queue,[^6] so tags for the current event can fire on the old state. A [custom template](doc:google-tag-manager/use/templates) using `setDefaultConsentState` and `updateConsentState` is processed ahead of the queue.[^7]

## Other controls

- **Override consent mode defaults** (Settings page) forces the first four types to `denied` until the visitor chooses, whatever default the site sets. The other three types keep their values. Do not combine it with a page default placed below the GTM snippet: in Funnelysis's tests, the two together lost the first page view.[^5]
- **Manage data transmission** (Settings page) limits or stops what Google tags send while consent is denied. It does not change the consent state itself.[^5]
- `ads_data_redaction` strips ad click IDs when `ad_storage` is denied. `url_passthrough` carries them from page to page in the URL instead of a cookie.[^4]

## Check it

In Tag Assistant select the first **Consent** event and open the **Consent** tab: it shows the on-page default and the update.[^3] Test refusing as well as accepting, then look at the browser's cookies. If new marketing cookies appear after a refusal, look for a tag without a check, or a script outside GTM.

### Check the event that matters

If a visitor changes their choice before submitting a form, inspect the consent state **on the lead event**. The final state at the end of the visit cannot tell you what was in force when the tag was triggered, and the tag does not run again when consent arrives later.[^8]

1. Start with a clean session and record the initial state.
2. Make a choice in the banner and locate the update in the event stream.
3. Submit a test form. Compare the lead event's state with that update and inspect which tags fired.
4. Repeat in a separate session with the opposite choice. For Google Analytics, compare the result with the [basic and advanced mode checks](doc:google-analytics/setup/consent#test-each-choice-separately).

The consent types and the rules behind them are explained in [consent mode](doc:concepts/consent-and-privacy/consent-mode-v2).
