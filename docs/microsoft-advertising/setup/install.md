---
title: Install
summary: Create a UET tag, put its code on every page directly or through a tag manager, set consent, and check it with UET Tag Helper. One tag serves all conversion goals and audiences.
status: reviewed
checked: 2026-12-16
sources:
  - https://learn.microsoft.com/en-us/advertising/msa-help/hlp_ba_conc_uet_setup_master
  - https://learn.microsoft.com/en-us/advertising/msa-help/hlp_ba_proc_uetv2addtag
  - https://learn.microsoft.com/en-us/advertising/msa-help/hlp_ba_conc_uet_consent
  - https://learn.microsoft.com/en-us/advertising/msa-help/hlp_ba_conc_uet_faq
  - https://learn.microsoft.com/en-us/advertising/msa-help/hlp_ba_proc_microsoftclickid
order: 1
---

## 1. Create the tag

1. Open [[fact:microsoft-advertising#uet_path]] and select **Create UET tag**.
2. Enter a name and, optionally, a description such as the site's address.
3. Choose the site's **industry**. If you choose HealthWellness, Microsoft may exclude events from audience targeting; use a separate tag for health pages if the rest of the site needs audiences.
4. Decide on the **Microsoft Clarity** checkbox, which links the tag to Clarity session recording. Clear it if you do not use Clarity.
5. Optionally share the tag with manager accounts below yours, then **Save** and copy the code.

One tag is enough for every conversion goal and remarketing list on a site. Extra tags only add requests.

## 2. Add the code to every page

Paste it in the `<head>` or `<body>` of every page, or use your site builder's Microsoft Advertising field if it has one. Do not do both. The code, with your tag ID in place of `TAG_ID_HERE`, looks like this:

```html
<script>
(function(w,d,t,r,u){var f,n,i;w[u]=w[u]||[],f=function(){var o={ti:"TAG_ID_HERE", enableAutoSpaTracking: true};o.q=w[u],w[u]=new UET(o),w[u].push("pageLoad")},n=d.createElement(t),n.src=r,n.async=1,n.onload=n.onreadystatechange=function(){var s=this.readyState;s&&s!=="loaded"&&s!=="complete"||(f(),n.onload=n.onreadystatechange=null)},i=d.getElementsByTagName(t)[0],i.parentNode.insertBefore(n,i)})(window,document,"script","//bat.bing.com/bat.js","uetq");
</script>
```

This is Microsoft's published snippet with line breaks removed; copy your own from the interface rather than this page.

| Option inside `{ti: ...}` | Effect |
|---|---|
| `enableAutoSpaTracking: true` | Sends a page load on each history change in single-page apps. On by default in newer snippets. Set to `false` if you already send SPA page views yourself |
| `enableAutoConsent: false` | Stops UET reading consent from your banner or TCF automatically |
| `storeConvTrackCookies: false` | Stops UET writing first-party cookies. Conversions then depend on Microsoft's own cookie |
| `disableAutoPageView: true` | Turns off the automatic first page load, for sites that send every page view themselves |

### Through Google Tag Manager

Microsoft's instructions use its official UET template for Tag Manager, which can also pass consent. Enter the tag ID, fire it on all pages, and add separate UET event tags for conversions. Microsoft also documents Tealium, Adobe and other tag managers.

## 3. Set consent

For visitors from the EEA, the UK and Switzerland, Microsoft requires a consent signal and treats missing consent as denied. Add a default before or straight after the tag; see [consent](doc:microsoft-advertising/setup/consent).

## 4. Check it

1. Install **UET Tag Helper** for Edge or Chrome and load a page. It shows each event sent to `bat.bing.com`, with the tag ID and consent state (`asc`).
2. In [[fact:microsoft-advertising#uet_path]], the **Tracking status** moves from Unverified to **Tag active** within about 24 hours.

"Tag active" means one event arrived from anywhere on the site. It does not prove the tag is on every page, or that custom events and revenue work. Check those with Tag Helper.

Auto-tagging of the click ID is on by default; confirm it under [[fact:microsoft-advertising#auto_tagging_path]].

Next, create [conversion goals](doc:microsoft-advertising/setup/track-events).
