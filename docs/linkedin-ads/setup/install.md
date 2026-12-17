---
title: Install the Insight Tag
summary: Copy the Insight Tag from Signals manager in Campaign Manager, put it on every page before the closing body tag, keep enhanced conversion tracking on, and wait up to 24 hours for it to verify.
status: reviewed
checked: 2026-12-16
sources:
  - https://www.linkedin.com/help/lms/answer/a418880
  - https://www.linkedin.com/help/lms/answer/a415868
  - https://www.linkedin.com/help/lms/answer/a423304
  - https://learn.microsoft.com/en-us/linkedin/marketing/conversions/deduplication
  - https://learn.microsoft.com/en-us/linkedin/marketing/conversions/enabling-first-party-cookies
  - https://www.linkedin.com/help/lms/answer/a489169
order: 1
---

## 1. Get the tag

1. Open [[fact:linkedin-ads#signals_path]].
2. If the account has no tag yet, review the LinkedIn Ads Agreement and click **Agree & create**.
3. Choose how to install: **I will install the tag myself**, **send to a developer**, or **I will use a tag manager**. The tag manager option shows the **partner ID**, a number, which is all a tag manager needs.

## 2. Add it to the site

Use exactly one of these.

### A. A tag manager or platform integration

In Google Tag Manager, use LinkedIn's **LinkedIn Insight Tag 2.0** template from the gallery with your partner ID, firing on all pages. Other tag managers and site builders have similar fields. Do not also paste the code.

### B. Code on the page

Copy the code from Signals manager and paste it on every page, preferably just before `</body>` in the site-wide footer. Check that the quotation marks are straight; code pasted through a word processor gets curly quotes and fails silently.

The code sets your partner ID and loads LinkedIn's library. This is how it looks in LinkedIn's developer docs; copy your own rather than this one.

```html
<script type="text/javascript">
  _linkedin_partner_id = "1234567";
  window._linkedin_data_partner_ids = window._linkedin_data_partner_ids || [];
  window._linkedin_data_partner_ids.push(_linkedin_partner_id);
</script>
<script type="text/javascript">
  (function(l) {
    if (!l){window.lintrk = function(a,b){window.lintrk.q.push([a,b])};
    window.lintrk.q=[]}
    var s = document.getElementsByTagName("script")[0];
    var b = document.createElement("script");
    b.type = "text/javascript";b.async = true;
    b.src = "https://snap.licdn.com/li.lms-analytics/insight.min.js";
    s.parentNode.insertBefore(b, s);})(window.lintrk);
</script>
<noscript>
  <img height="1" width="1" style="display:none;" alt="" src="https://px.ads.linkedin.com/collect/?pid=1234567&fmt=gif" />
</noscript>
```

## 3. Keep enhanced conversion tracking on

**Enhanced conversion tracking** makes LinkedIn add `li_fat_id` to landing page URLs, so the tag can store it in a first-party cookie. Without it, the tag relies on third-party cookies that many browsers block, and conversions are undercounted. It is on by default for recently created tags. Check it under **Manage Insight Tag → Settings → Enable enhanced conversion tracking**.

## 4. Check it

LinkedIn marks the tag as verified once a page with it is visited. That takes a few minutes to 24 hours. If it stays **Unverified**, look for curly quotes, visit a tagged page yourself, and see [common problems](doc:linkedin-ads/troubleshoot/common-problems).

## Pages to leave out

LinkedIn's terms forbid the tag on pages that collect or show sensitive data, for example consumer pages about certain medications, or pages where people manage financial accounts or medical appointments. Exclude them in your tag manager or template.

## More than one ad account

Share the tag with the other account under **Manage Insight Tag → Manage sharing** instead of adding a second tag. The `_linkedin_data_partner_ids` array can hold several IDs if you must.

## Next

The tag alone records visits for audiences and website demographics. To count results, [create conversions](doc:linkedin-ads/setup/track-events).
