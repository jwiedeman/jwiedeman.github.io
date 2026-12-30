---
title: Install
summary: Put the Google tag with your AW- ID on every page, through Tag Manager, a site builder field or code, and turn on auto-tagging. Conversions are added on top of this base tag.
status: proven
checked: 2026-12-23
sources:
  - url: https://support.google.com/google-ads/answer/7548399
    quotes:
      - "You can use Tag Assistant to check the implementation of your tag and debug any issues."
      - "The Google tag isn't only used by Google Ads, but also by other Google products such as Google Analytics."
      - "The Google tag should be installed on every page of your website."
      - "On subsequent pages, your Google Ads tags will be able to use the click information from the new cookies"
      - "you shouldn't add the Google tag snippet again"
      - "you can configure it to send data to multiple Google Ads or Google Analytics accounts"
      - "Just add the event or phone snippet."
      - "add a new config command that contains the ID of the account"
      - "typically within the <head> section of your HTML pages"
      - "It may take up to 48 hours for the tag status to update in Google Ads after making corrections."
  - url: https://support.google.com/google-ads/answer/12216424
    quotes:
      - "Select + Create conversion action."
      - "Activate measurement with a Google tag if you don't already have one."
      - "ensure that you're not double-tagging your site, which can cause duplicate conversion reporting"
  - url: https://support.google.com/google-ads/answer/3095550
    quotes:
      - "Auto-tagging is turned on by default for new accounts."
      - "click to check or uncheck the box next to “Tag the URL that people click through from my ad”"
      - "Some browsers require auto-tagging to track conversions."
      - "you'll need to turn on auto-tagging in each of your child accounts manually"
  - url: https://support.google.com/google-ads/answer/7521212
    quotes:
      - "check for conflicts and consider consolidating to a single method, preferably Google Tag Manager"
  - url: https://support.google.com/google-ads/answer/9978556
    quotes:
      - "If your account has only one administrator, you may lose access to your tags if that user becomes unavailable."
  - url: https://support.google.com/tagmanager/answer/17079602
    quotes:
      - "Your Google tags will be upgraded to fully capable Google Tag Manager containers."
      - "This upgrade will not change the in-page behavior of the Google tags."
      - "they will not have the gtag config command"
  - url: https://support.google.com/tagmanager/answer/17326492
    quotes:
      - "Select Tag Configuration Google Ads Google Ads"
      - "At the “Tag setup” section, select Use Google Tag Manager."
      - "The Conversion ID is unique per Google Ads account, while the Conversion Label is unique per conversion action."
      - "it will default to “Initialization - All Pages”"
  - url: https://support.google.com/tagmanager/answer/7549390
    quotes:
      - "If a container loads a Google tag or a Destination tag for your destination in Google Tag Manager on every page, it does not also need a conversion linker tag."
      - "The conversion linker tag sets ad click information in cookies named _gcl_*, such as _gcl_aw"
      - "Deploy a conversion linker tag on any page where visitors may land after they click an ad or promotion."
  - url: https://developers.google.com/tag-platform/gtagjs/reference
    quotes:
      - "The gtag('config') command is deprecated. Use the Google Tag Manager UI to configure tag settings and destinations, or use gtag('set') for setting in-page parameters."
      - "you do not need to retag your website"
  - url: https://developers.google.com/tag-platform/security/guides/csp
    quotes:
      - "To use a Google Ads Conversion, Remarketing, or Conversion Linker tag, the CSP must allow the following:"
      - "https://www.googletagmanager.com https://www.googleadservices.com https://www.google.com"
      - "https://www.googletagmanager.com https://www.googleadservices.com https://googleads.g.doubleclick.net https://pagead2.googlesyndication.com https://www.google.com https://www.google.<TLD>"
  - url: https://support.google.com/analytics/answer/13367418
    quotes:
      - "Copy the URL from the table and paste it in your browser, but do not load the page."
      - "Attach the test parameter ?gclid=TesTER-123 to the URL and press Enter."
      - "remains in the URL in its original form with all symbols and capitalization unchanged."
order: 1
---

Google Ads measures results with the same Google tag that Google Analytics uses. The tag goes on every page, so that it can store the click ID when someone lands from an ad and use it on later pages.[^1] A [conversion](doc:google-ads/setup/track-events) then fires on the page or action you want to count.

## 1. Check auto-tagging

Open [[fact:google-ads#auto_tagging_path]] and make sure **Tag the URL that people click through from my ad** is ticked. It is on by default in new accounts. Some browsers cannot track conversions without it,[^3] because there is no [click ID](doc:google-ads/reference/click-ids) for the tag to store. If a manager account owns your conversion tracking, switch it on in each account below it by hand.[^3]

## 2. Find your conversion ID

Create your first website conversion action under [[fact:google-ads#conversions_path]]; the last step of the setup offers the tag.[^2] Later, open the action and look under **Tag setup → Use Google Tag Manager**. The conversion ID is the same for every action in the account. The label is different for each.[^7] In code the ID is written `AW-XXXXXXXXX`.

## 3. Add the tag

Use exactly one of these. Two at once can report the same conversion twice.[^2]

| Your site | Do this |
|---|---|
| Uses Google Tag Manager | **Tags → New → Tag Configuration → Google Ads → Google Ads**, enter the conversion ID and keep the trigger **Initialization - All Pages**.[^7] More in [Google Tag Manager: the Google tag](doc:google-tag-manager/setup/google-tag) |
| Has a site builder or shop field for Google Ads | Paste the ID there. Do not also add code |
| Already has a Google tag, for GA4 or another Ads account | Add your `AW-` ID to that tag. Do not paste a second snippet; you only need the conversion event code[^1] |
| None of these | Copy the snippet Google Ads gives you into the `<head>` of every page[^1] |

If you already run both Tag Manager and code on the page, Google suggests settling on Tag Manager.[^4]

The page snippet is the one shown in [Google Analytics: install](doc:google-analytics/setup/install), with your `AW-` ID in place of the `G-` ID.

A Tag Manager container needs a **Conversion Linker** tag only if it does not load a base tag for Google Ads on every page. In that case, fire it on every page an ad can lead to.[^8]

## What the 2026 change means for Ads

Google is turning every Google tag into a Tag Manager container. Tags already on a page keep behaving the same way, and new snippets have no `gtag('config', ...)` line.[^6]

- An older snippet with `gtag('config', 'AW-XXXXXXXXX')` keeps working. There is no need to replace it.[^9]
- The `config` command is deprecated. Settings now belong in the Tag Manager interface or in `gtag('set', ...)`.[^9]
- Google Ads help still tells you to add a second account with another `config` line.[^1] Treat that as the old way.

[Google Tag Manager: the Google tag](doc:google-tag-manager/setup/google-tag#what-the-2026-merge-means) covers the change in full.

## Content Security Policy

If your site sends a `Content-Security-Policy` header, Google Ads needs more hosts than Google Analytics does. Scripts must be allowed from `www.googletagmanager.com`, `www.googleadservices.com` and `www.google.com`. Images and requests also need `googleads.g.doubleclick.net`, `pagead2.googlesyndication.com` and Google's country domains.[^10] Copy the exact directives from [Google's list](https://developers.google.com/tag-platform/security/guides/csp), and see [content security policy](doc:google-tag-manager/setup/content-security-policy) for how to add them.

## 4. Check it

Test the landing page without clicking your own ad. Google's test uses a mixed-case click ID so you can spot a redirect that changes capitalization.[^11]

1. Copy the landing page URL and append `?gclid=TesTER-123`. If the address already has a query, append `&gclid=TesTER-123` instead. Put it before any `#` fragment.
2. Load the URL and check the address after all redirects. It should still contain `gclid=TesTER-123` exactly.[^11] If it disappears or changes case, check [where the click ID was lost](doc:google-ads/reference/click-ids#what-loses-the-click-id).
3. Open [Tag Assistant](https://tagassistant.google.com) and check that the intended `AW-` ID loads on the landing page and the conversion page.[^1]

The test parameter checks URL handling. It cannot establish that a real ad received credit. When investigating a real visit with advertising storage allowed, look for the Conversion Linker's `_gcl_*` cookies, such as `_gcl_aw`, on your domain.[^8]

Google Ads can take up to 48 hours to change a tag's status after you install or fix it.[^1]

## Who should hold the keys

Make at least two people Admin in Google Ads. Google warns that with a single administrator you can lose access to your tags if that person becomes unavailable.[^5] See [roles](doc:google-ads/admin/roles).
