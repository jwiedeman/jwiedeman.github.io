---
title: Consent
summary: Choose the AdRoll banner or connect an existing consent tool. Check the regional rules before selecting No Banner.
status: proven
checked: 2026-12-30
sources:
  - url: https://help.adroll.com/hc/en-us/articles/360007485291-Choose-how-you-gather-Visitor-Consent
    quotes:
      - "Navigate to Settings > Data Collection > Visitor Consent."
      - "will appear in the bottom right corner when a visitor lands on your site"
      - "covers cookies directly related to NextRoll's (AdRoll's parent company) services"
      - "Selecting Use your existing Consent Banner ensures only your own banner is shown."
      - "is selected by default"
      - "Decline All or Allow All"
      - "visitors will see two banners"
      - "You target EU, UK, BR, or CAD visitors in your campaigns."
      - "You accept any EU, UK, BR, or CAD currency on your website."
      - "we will not track any traffic from EU, UK, BR, or CAD visitors"
      - "Your business is located in the EU, UK, BR, or CAD."
      - "Your business is located outside of the EU, UK, BR, or CAD"
      - "In the EU, UK, BR, or CAD."
      - "If you are based in EEA country, Brazil, or Quebec, you cannot choose the No Banner option."
      - "We will not track any traffic from EU, UK, BR, and Quebec visitors"
      - "Only visitors with an EU, UK, BR, or Quebec IP address."
      - "All your website traffic, regardless of visitor location, will be presented with the Cookie Consent Banner."
      - "10% or more of your website traffic is from EU, UK, BR, or CAD visitors."
      - "You translate your website into languages spoken in the EU, UK, BR, or CAD."
      - "integrates with the IAB Europe Transparency & Consent Framework"
      - "Cookie Control by Civic"
      - "Any visitors that are presented with the banner but that do not grant consent will not be tracked by the pixel, therefore you will not see any page views tracked in the platform, even if they click on an ad."
  - url: https://apidocs.nextroll.com/crud-api/reference.html
    quotes:
      - "custom_pending: advertisable has opted to use their own consent solution and it is pending AdRoll approval"
      - "custom_rejected: advertisable's own consent solution was rejected by AdRoll admins"
      - "GET /api/v1/consent_banner/retrieve"
  - url: https://www.nextroll.com/terms
    quotes:
      - "Customer must deploy a consent and transparency mechanism"
      - '"European Territories" mean the European Economic Area, United Kingdom and Switzerland.'
      - "directed (in whole or in part) to children under the age of sixteen (16)"
      - "Hashed Emails are considered Service Data and stored as a persistent part of NextRoll's cross-device graph."
      - "NextRoll will combine Hashed Emails with Service Data from other customers"
      - "any email addresses provided will be hashed, stored, and combined with other identifiers"
      - "Includes instructions on how End Users can control the collection of data and opt-out"
  - url: https://raw.githubusercontent.com/AdRoll/gtm-smart-pixel/HEAD/template.tpl
    quotes:
      - '"displayName": "AdRoll Smart Pixel - Official"'
      - "adroll.track(\"pageView\");"
      - '"publicId": "access_globals"'
  - url: https://help.adroll.com/hc/en-us/articles/7286000097805-Email-Data-Collection-Opt-in-How-does-AdRoll-collect-emails
    quotes:
      - "Go to Data Collection > Opt-Ins"
      - "Collect email addresses customers enter on your site for forms you approve for collection."
      - "We also collect a hashed version of the email which we do store permanently"
      - "use to help us better target ads to benefit all of our advertisers"
      - "the Granular Conversions Report will not display email addresses for your conversions"
  - url: https://www.nextroll.com/privacy
    quotes:
      - "Effective as of June 10, 2026"
      - "Hashed email addresses collected from Customer site visitors are deleted 12 months from the last date the hashed email was collected."
      - "we will automatically treat it as a valid request to opt-out"
      - "this opt-out function is browser-specific and relies on an opt-out cookie"
  - url: https://help.adroll.com/hc/en-us/articles/211846018-What-is-the-AdRoll-Pixel
    quotes:
      - "If you haven't yet, select a cookie consent banner option and Save."
  - url: https://plugins.svn.wordpress.org/adroll-for-woocommerce-stores-dev/trunk/adroll-for-woocommerce.php
    quotes:
      - "$global_vars['adroll_email'] = (string)$order->get_billing_email();"
      - "$global_vars['adroll_email'] = md5($email);"
order: 4
---

AdRoll asks for a consent choice before you can copy the pixel code.[^7] It is under [[fact:adroll#consent_path]].[^1]

| Option | Effect[^1] |
|---|---|
| **NextRoll's banner** (default) | A box at the bottom right with **Decline All** and **Allow All**. No code to add. It covers only NextRoll's own cookies, not your other tags |
| **Custom banner** | Your own consent tool does the asking. The option is called **Use your existing Consent Banner**. Until you choose it, visitors see both banners |
| **No banner** | AdRoll does not track visitors from the EU, UK, Brazil or Quebec, and you cannot advertise to them. Unavailable to businesses based in the EEA, Brazil or Quebec |

Where your company is located changes who sees the banner. If it is in the EU, UK, Brazil or Canada, every visitor is asked, wherever they are. If it is elsewhere, only visitors with an EU, UK, Brazilian or Quebec IP address are asked.[^1]

AdRoll's page is not consistent about Canada. One passage says that without a banner it ignores all Canadian visitors, and its table says only those in Quebec.[^1] Ask AdRoll if you sell to the rest of Canada.

## When AdRoll requires a banner

A company in the EU, UK, Brazil or Canada always needs one. For a company elsewhere, AdRoll requires one if any of these is true:[^1]

- 10% or more of the traffic comes from the EU, UK, Brazil or Canada
- campaigns target visitors there
- the site accepts one of their currencies
- the site is translated into a language spoken there

The contract is broader than this checklist. It requires a consent mechanism wherever a site attracts visitors from the European Economic Area, the UK or Switzerland.[^3] Switzerland is missing from the regions the dashboard setting names, so do not count on AdRoll's banner to cover Swiss visitors. What the law itself asks is on the [cookie banner](doc:concepts/consent-and-privacy/cookie-consent) page.

The contract also bans the pixel from any site directed, even in part, at children under 16.[^3]

## Use your own banner

1. Hold the pixel until the visitor accepts advertising cookies. AdRoll's Google Tag Manager template does no consent check of its own: it fires a page view as soon as its trigger does.[^4] Put the condition on the trigger, or use the tag's consent settings.
2. In your privacy notice, explain how people can control the data and opt out of interest-based ads, which the contract requires.[^3]
3. Prefer a tool that supports the IAB Transparency and Consent Framework, as AdRoll recommends. It lists Civic Cookie Control, Cookiebot, OneTrust, TrustArc and Evidon as supported.[^1]

Approval has states. In AdRoll's API a custom banner is pending, approved or rejected, and `GET /api/v1/consent_banner/retrieve` returns the current one.[^2] Check it if European audiences stay empty after you switch, and ask support whether your banner still needs approval.

People who refuse stay invisible even when they click one of your ads, because the pixel records no page view for them.[^1] Your analytics tool may count that click, so expect a gap.

## Email collection

Under **Settings → Data Collection → Opt-Ins** you can let the pixel pick up email addresses from forms you approve. Without it, the granular conversion report shows no email addresses.[^5]

Weigh this one carefully. AdRoll says it uses the hashed addresses to improve targeting for all its advertisers, not only for you.[^5] If you opt in to cross-device tracking or use AdRoll ABM, the contract lets it combine them with data from other customers, and you must disclose this in your privacy notice.[^3]

On WooCommerce, check this even if you never opened that screen. AdRoll's plugin writes the buyer's billing email address, unhashed, into the page the first time the order confirmation is shown, and an MD5 hash of a logged-in user's address on other pages.[^8]

AdRoll's pages disagree on how long the hashes are kept. The email collection guide says permanently.[^5] The privacy notice in force since June 2026 says they are deleted 12 months after they were last collected.[^6] Ask AdRoll to confirm the retention period in writing before describing it to visitors.

## Visitors who opt out

NextRoll treats a Global Privacy Control signal as an opt-out for that browser. Its own opt-out page works through a cookie, so clearing cookies undoes it.[^6]
