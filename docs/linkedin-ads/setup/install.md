---
title: Install the Insight Tag
summary: Create the Insight Tag in Signals manager, put it on your pages once, by code or tag manager, keep enhanced conversion tracking on, and allow up to 24 hours for the status to turn Active.
status: proven
checked: 2026-12-22
sources:
  - url: https://www.linkedin.com/help/lms/answer/a415868
    quotes:
      - "Scroll to the Sources catalog section and click Insight Tag."
      - "Click Measure on the left menu, then click Signals manager."
      - "your tag's Javascript code by clicking I will install the tag myself and your partner ID by clicking I will use a tag manager"
  - url: https://www.linkedin.com/help/lms/answer/a418880
    quotes:
      - "preferably right before the end of the <body> tag in the global footer"
      - "Make sure the straight quotation marks are used instead of curly quotation marks."
      - "You can also choose to send the tag to a developer or use a tag manager."
  - url: https://www.linkedin.com/help/lms/answer/a416960
    quotes:
      - "Search for LinkedIn InsightTag 2.0."
      - "Add the partner ID from your Insight tag into the Partner ID field."
      - "To select all pages, click the checkbox next to All Pages."
      - "Pause the original LinkedIn Insight Tag."
  - url: https://learn.microsoft.com/en-us/linkedin/marketing/conversions/deduplication
    quotes:
      - "window._linkedin_data_partner_ids.push(_linkedin_partner_id);"
      - "https://snap.licdn.com/li.lms-analytics/insight.min.js"
      - "https://px.ads.linkedin.com/collect/?pid=5041322&fmt=gif"
  - url: https://www.linkedin.com/help/lms/answer/a423304
    quotes:
      - "LinkedIn automatically adds a click ID to the end of landing page URLs which allows the tag to use first-party cookie tracking"
      - "Click the Manage Insight Tag dropdown and select Settings."
      - "Select the Enable enhanced conversion tracking checkbox to activate the setting."
      - "your user role must be billing admin, account manager, or campaign manager"
      - "your account must have full access to the Insight Tag"
      - "If you haven't created an Insight Tag, review the LinkedIn Ads Agreement and click Agree & create."
  - url: https://learn.microsoft.com/en-us/linkedin/marketing/conversions/enabling-first-party-cookies
    quotes:
      - "This is enabled by default for all new Insight Tags that are recently created."
  - url: https://www.linkedin.com/help/lms/answer/a488323
    quotes:
      - "Active (green) Past seven days No recent activity (gray) More than seven days Unverified (red) Never received"
      - "at least one of the domains under your Insight Tag is receiving signal"
  - url: https://www.linkedin.com/help/lms/answer/a425696
    quotes:
      - "After someone visits your page, it may take up to 24 hours to see the status switch to Active."
      - "Altering the JavaScript code often leads to problems."
  - url: https://www.linkedin.com/help/lms/answer/a489169
    quotes:
      - "we recommend installing only one Insight Tag per website"
      - "Many browsers block the creation of third-party cookies by default"
      - "should not be included on consumer pages for certain types of medications or pages where users manage their financial accounts and transactions or medical appointments"
      - "the Insight Tag may be included on a generic homepage for a pharmacy or a bank"
      - "you can also send email addresses associated with the respective visits"
  - url: https://www.linkedin.com/help/lms/answer/a6241147
    quotes:
      - "Enhanced matching requires adding code to your website."
  - url: https://www.linkedin.com/legal/sas-terms
    quotes:
      - "including by way of installing the Insight Tag on a page that collects medical, financial, or other Sensitive Data about identified or identifiable individuals"
  - url: https://www.linkedin.com/help/lms/answer/a520008
    quotes:
      - "the Insight Tag can only track conversions or build audiences using third-party cookies and other probabilistic sources"
  - url: https://www.linkedin.com/help/lms/answer/a10820016
    quotes:
      - "When you set up the UET tag on your site, it will automatically appear on your Signals Manager page in Campaign Manager, and its data will be imported into Campaign Manager."
      - "In the Sources section, click MSFT Universal Event Tracking tag."
      - "In the Data connection information section, click the Disconnect button."
order: 1
---

## 1. Get the tag

1. Open **Measure → Signals manager** in your ad account and click **Insight Tag** under **Sources catalog**.[^1] If you are asked to review the LinkedIn Ads Agreement, click **Agree & create**.[^5]
2. Open **I will install the tag myself** for the code, or **I will use a tag manager** for the **partner ID**.[^1] You can also send the tag to a developer.[^2]

## 2. Add it to the site

Use one of these, not both. LinkedIn recommends a single Insight Tag per website.[^9]

### A. Google Tag Manager

1. Create a tag and search the Community Template Gallery for **LinkedIn InsightTag 2.0**.
2. Put your partner ID in the **Partner ID** field.
3. Add the **All Pages** trigger, save, and submit the container.

If the container still has the older LinkedIn Insight Tag template, pause it once the new one works.[^3]

### B. Code on the page

Paste the code on every page, preferably just before `</body>` in the site-wide footer. Check that the quotation marks are straight; a word processor turns them into curly ones and the script breaks.[^2] Do not edit the code in other ways.[^8]

This is the code as LinkedIn's developer docs show it, with a placeholder ID.[^4] Copy your own from Campaign Manager.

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

With this setting on, LinkedIn adds the click ID `li_fat_id` to landing page addresses, so the tag can use a first-party cookie.[^5] Without it the tag depends on third-party cookies and guesswork,[^12] and many browsers block those cookies.[^9] It is on by default for recently created tags,[^6] so check older ones.

Open [[fact:linkedin-ads#signals_path]], then **Manage Insight Tag → Settings**, and look at **Enable enhanced conversion tracking**. To change it you must be Billing admin, Account manager or Campaign manager, in an ad account with full access to the tag.[^5]

## 4. Check it

Visit a tagged page, then look at the status under **Signals manager → Insight Tag**. It can take up to 24 hours to turn Active.[^8]

| Status | Last signal[^7] |
|---|---|
| Active | Within 7 days |
| No recent activity | More than 7 days ago |
| Unverified | Never |

Active only means that at least one domain sent something.[^7] It does not show that every page or every domain has the tag. If it stays Unverified, see [common problems](doc:linkedin-ads/troubleshoot/common-problems).

## Pages to leave out

The Ads Agreement forbids the tag on pages that collect medical, financial or other sensitive data about people.[^11] LinkedIn's examples are consumer pages about certain medications, and pages where people manage bank accounts or medical appointments. The general homepage of a bank or pharmacy can be fine.[^9] Exclude the others in your tag manager or template.

## Two sources you may not expect

- **Microsoft's UET tag.** If your site has the Microsoft Advertising tag, LinkedIn imports its data by itself and uses it for conversions. To stop that, open **Signals manager → MSFT Universal Event Tracking tag** and click **Disconnect**.[^13]
- **Enhanced matching.** Optional extra code that sends a visitor's email address, hashed, with the tag's data.[^9][^10] Treat it as a [consent question](doc:linkedin-ads/setup/consent) before you add it.

To use the tag in a second ad account, [share it](doc:linkedin-ads/admin/account-structure#share-the-insight-tag-between-accounts). To count results, [create conversions](doc:linkedin-ads/setup/track-events).
