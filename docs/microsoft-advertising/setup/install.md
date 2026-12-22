---
title: Install
summary: Create a UET tag, put its code on every page directly or through a tag manager, set consent, and check it with UET Tag Helper. One tag serves all conversion goals and audiences.
status: proven
checked: 2026-12-22
sources:
  - url: https://learn.microsoft.com/en-us/advertising/msa-help/hlp_ba_conc_uet_setup_master
    quotes:
      - "Select Create UET tag and then enter a name."
      - "Select the industry of the website associated with your UET tag."
      - "events from pages associated with that tag may not be eligible for use in audience targeting"
      - "(one tag for healthcare-related pages and another for non-healthcare pages)"
      - "We recommend that you, or your webmaster, add it to every page of your website in the head or body section."
      - "Microsoft Advertising UI and get the new event snippet with the above behavior enabled by default"
      - "This is accomplished by adding 'disableAutoPageView: true' to the initialization parameters"
      - "It can take up to 24 hours for Microsoft Advertising to verify."
      - "as long as at least one UET event was logged (from any part of your website)"
      - "Whether or not custom events/variable revenue values are being reported"
      - "//bat.bing.com/bat.js"
  - url: https://learn.microsoft.com/en-us/advertising/msa-help/hlp_ba_conc_uettechnicalsafeguards
    quotes:
      - "remarketing and audience features are automatically turned off"
      - "Do not place UET tags on pages subject to HIPAA regulations."
  - url: https://learn.microsoft.com/en-us/advertising/msa-help/hlp_ba_conc_uet_clarity
    quotes:
      - "New UET tags don't capture Clarity data by default."
      - "you can use a single UET tag for behavioral insights (heatmaps and session recordings)"
  - url: https://learn.microsoft.com/en-us/advertising/msa-help/hlp_ba_conc_uet_faq
    quotes:
      - "You can't change the scope of an existing UET tag."
      - "storeConvTrackCookies:false"
      - "you can modify your UET tag to mark first-party cookies as secure"
      - "This change will break UET functionality if any part of your site is not using the https protocol."
      - "digits and emails redacted) - Sampled for 1% of traffic."
      - "Scroll position and scroll depth"
  - url: https://learn.microsoft.com/en-us/advertising/msa-help/hlp_ba_conc_uetv2mutlitags
    quotes:
      - "A best practice for UET tags is - One tag per website."
  - url: https://learn.microsoft.com/en-us/advertising/msa-help/hlp_ba_conc_uet_consent
    quotes:
      - "you can do so by setting the following parameter during UET tag initialization: enableAutoConsent: false"
      - "In scenarios where Consent Mode is enforced, the default value is denied."
      - "The asc parameter within UET events indicates the status of user consent."
  - url: https://learn.microsoft.com/en-us/advertising/msa-help/hlp_ba_proc_uet_tms_gtm_di
    quotes:
      - "Select Automatically add the tracking tag through Google Tag Manager."
      - "It adds multiple UET tags by copying the setup for Universal Analytics or Google Analytics 4 tags."
      - "You have to create conversion goals in Microsoft Advertising after setting up UET with Google Tag Manager."
  - url: https://learn.microsoft.com/en-us/advertising/msa-help/hlp_ba_proc_uet_tms_gtm
    quotes:
      - "Search for Microsoft Advertising Universal Event Tracking."
      - "You need to add only one tag of this track type and you must trigger it on all pages."
      - "we recommend removing the tracking code before you add the UET tag for page view from Google Tag Manager"
      - "Select the Enable automatic tracking for page view events checkbox"
  - url: https://learn.microsoft.com/en-us/advertising/msa-help/hlp_ba_conc_uetv2csp
    quotes:
      - "script-src 'nonce-{NONCE-FROM-SERVER}' https://bat.bing.com https://bat.bing.net; img-src https://bat.bing.com https://bat.bing.net"
  - url: https://learn.microsoft.com/en-us/advertising/msa-help/hlp_ba_conc_uet_dashboard
    quotes:
      - "Your UET tag is automatically enabled to receive these insights"
      - "turn on or off the Insights toggle"
  - url: https://learn.microsoft.com/en-us/advertising/msa-help/hlp_ba_conc_uet_taghelper
    quotes:
      - "It is available in Microsoft Edge and Google Chrome."
      - "UET Tag Helper validates one webpage at a time."
  - url: https://learn.microsoft.com/en-us/advertising/guides/universal-event-tracking?view=bingads-13
    quotes:
      - "can update the customer account sharing scope of an audience or UET tag"
order: 1
---

## 1. Create the tag

1. Open [[fact:microsoft-advertising#uet_path]], select **Create UET tag** and enter a name.[^1]
2. Choose the site's **industry**. A healthcare choice turns off audience features for the tag.[^2] If only part of the site is about health, use a second tag for those pages.[^1] Pages covered by HIPAA must not carry UET at all.[^2]
3. Look at the **Enable Microsoft Clarity** checkbox. It feeds heatmaps and session recordings from the same tag. Microsoft says new tags leave it off, but check it yourself.[^3]
4. If you run several manager accounts, choose which ones share the tag. Decide now: Microsoft's FAQ says this cannot be changed later,[^4] although the API guide lets a Super Admin change it.[^12]
5. Select **Save** and copy the code.

One tag per website is enough for every goal and list.[^5]

## 2. Add the code to every page

Put it in the `<head>` or `<body>` of every page.[^1] With your tag ID in place of `TAG_ID_HERE`, it looks like this:

```html
<script>
(function(w,d,t,r,u){var f,n,i;w[u]=w[u]||[],f=function(){var o={ti:"TAG_ID_HERE", enableAutoSpaTracking: true};o.q=w[u],w[u]=new UET(o),w[u].push("pageLoad")},n=d.createElement(t),n.src=r,n.async=1,n.onload=n.onreadystatechange=function(){var s=this.readyState;s&&s!=="loaded"&&s!=="complete"||(f(),n.onload=n.onreadystatechange=null)},i=d.getElementsByTagName(t)[0],i.parentNode.insertBefore(n,i)})(window,document,"script","//bat.bing.com/bat.js","uetq");
</script>
```

This is Microsoft's published snippet, without its line breaks. Copy your own from the interface.

| Option inside `{ti: ...}` | Effect |
|---|---|
| `enableAutoSpaTracking: true` | Counts page changes in single-page apps. New snippets have it; old ones do not. Set `false` if you send those views yourself[^1] |
| `disableAutoPageView: true` | Stops the automatic first page load, for sites that send every view themselves[^1] |
| `enableAutoConsent: false` | Stops UET looking for consent signals by itself[^6] |
| `storeConvTrackCookies: false` | Stops UET writing first-party cookies[^4] |
| `cookieFlags: "SameSite=None;Secure"` | Marks the cookies as secure. Breaks UET if any page is not on https[^4] |

### Through Google Tag Manager

There are two ways. Remove any UET code already in the site first, or pages count twice.[^8]

- **By hand.** Add a tag of the type **Microsoft Advertising Universal Event Tracking**, set it to page view, enter the tag ID and fire it on all pages. Tick **Enable automatic tracking for page view events** for a single-page app.[^8]
- **Automatic.** After creating the tag, choose **Automatically add the tracking tag through Google Tag Manager** and sign in with Google. Unless you clear a checkbox, this also makes a UET copy of every Google Analytics event tag in the container. You still have to create the conversion goals.[^7]

### With a content security policy

Allow both `https://bat.bing.com` and `https://bat.bing.net` in `script-src` and `img-src`, and give the inline script a nonce.[^9]

## 3. Set consent

For visitors in the EEA, the UK and Switzerland, a page that sends no consent signal is treated as refused.[^6] Set up [consent](doc:microsoft-advertising/setup/consent) before you judge any numbers.

## 4. Check it

1. Install **UET Tag Helper** in Edge or Chrome and load your pages. It checks one page at a time,[^11] and shows the consent state of each event as `asc`.[^6]
2. In [[fact:microsoft-advertising#uet_path]], the **Tracking status** goes from Unverified to **Tag active** within 24 hours.[^1]

"Tag active" only means that one event arrived from somewhere on the site. It does not show that every page has the tag, or that events and revenue work.[^1]

## Know what it collects

Microsoft says it switches **UET Insights** on for tags automatically.[^10] Insights adds clicks, scrolling, time on page and, for 1% of traffic, a copy of the page's structure and text with digits and emails removed.[^4] Cover this in your privacy notice, or turn it off: open the tag in [[fact:microsoft-advertising#uet_path]], go to the **Insights** tab, select the pencil and switch it off.[^10]

Next, create [conversion goals](doc:microsoft-advertising/setup/track-events).
