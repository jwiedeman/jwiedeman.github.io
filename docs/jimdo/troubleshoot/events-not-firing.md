---
title: Events not firing
summary: Find out why analytics or pixel events do not arrive from a Jimdo site, starting with which of the two Jimdo products it uses.
status: proven
checked: 2026-12-22
sources:
  - url: https://support.jimdo.com/hc/en-us/articles/50475369210385-Which-Jimdo-product-am-I-using-Creator-or-Website-Builder
    quotes:
      - "Editor URL starts with: https://cms.e.jimdo.com/"
      - "Editor URL starts with: https://builder.e.jimdo.com/"
  - url: https://support.jimdo.com/hc/en-us/articles/45335436020753-How-do-I-connect-Google-Analytics-to-my-Jimdo-website
    quotes:
      - "You have a Premium Plan for your website."
      - "You have published your website"
      - "your Measurement ID needs to start with G- followed by a combination of 10 characters"
      - "Choose the tab Google Analytics"
  - url: https://support.jimdo.com/hc/en-us/articles/45335463059601-What-user-activity-can-I-measure-with-Google-Analytics-or-Google-Ads
    quotes:
      - "This will be for all visitors who have given their consent via the cookie banner."
      - "you will need to create a link to your phone number or email account via a button or as a text link"
      - "such as bookings via an external booking tool, cannot be measured as Google Analytics goals or conversions"
      - "Our Support Team does not offer support for Google Analytics or Google Ads"
      - "The following key actions are measured automatically"
  - url: https://support.jimdo.com/hc/en-us/articles/50475505635601-Find-your-Google-Ads-Destination-ID-and-connect-it-to-Jimdo
    quotes:
      - "First data usually appears within a few hours"
      - "It may take up to 24 hours for all data to be fully available."
      - "Changes were not saved"
      - "It always starts with AW- followed by numbers"
  - url: https://support.jimdo.com/hc/en-us/articles/45335133049745-How-to-use-Google-Ads-for-my-Jimdo-Website
    quotes:
      - "You can no longer create or manage campaigns inside your Jimdo dashboard"
      - "Conversion tracking only works if your Tracking ID is connected"
  - url: https://support.jimdo.com/hc/en-us/articles/50475367517073-Adding-custom-code-or-external-widgets-in-Jimdo-Website-Builder
    quotes:
      - "No, adding custom code is not supported in the Jimdo Website Builder."
  - url: https://www.iubenda.com/en/help/10777-cookie-solution-jimdo-integration-guide
    quotes:
      - "The Edit Head option is available on paid Jimdo Creator plans only."
  - url: https://www.consentmanager.net/?p=114151
    quotes:
      - "paste it into the field for the complete website"
  - url: https://support.jimdo-creator.com/hc/en-us/articles/45493805978385-How-do-I-edit-my-Cookie-Policy
    quotes:
      - "Use the following code to allocate the choices presented in the cookie banner to your own cookies"
  - url: https://support.jimdo-creator.com/hc/en-us/articles/45493852347537-How-do-I-connect-Google-Analytics
    quotes:
      - "Only paid plans have access to the Google Analytics feature."
      - "Click Menu and go to SEO › Settings › Google Analytics"
      - "after about 24 hours"
  - url: https://support.jimdo-creator.com/hc/en-us/articles/45493864159121-How-do-I-use-Facebook-Pixel-with-my-Creator-website
    quotes:
      - "In the menu, go to SEO > Facebook Pixel"
order: 2
---

Look at the address of the editor first. `builder.e.jimdo.com` is the Website Builder and `cms.e.jimdo.com` is Creator.[^1] The causes have almost nothing in common.

## Website Builder

There is no place for code,[^6] so tags cannot be in the wrong position. Go through these in order:

1. **Have you accepted the cookie banner?** Jimdo measures only visitors who consent.[^3] Open a private window, accept, and test again. Rule this out first if events arrive for some people and not for others.
2. **Is the site published, on a paid plan?** Google Analytics needs both.[^2]
3. **Is the right ID in the right field?** A measurement ID is `G-` and ten characters, and belongs under **[[fact:jimdo#ga_path]]**.[^2] A Google Ads ID starts with `AW-` and belongs under **Marketing → Google Ads**.[^4] Reload the page to see that it was saved. Jimdo lists unsaved changes among the usual causes.[^4]
4. **Has enough time passed?** For Google Ads, Jimdo says a few hours for the first data and up to 24 hours for all of it.[^4]
5. **Is the action one that Jimdo sends?** There is a [fixed list](doc:jimdo/with/google-analytics#what-the-website-builder-records), and you cannot add to it.

Two gaps look like faults and are not. A phone number or email address typed as plain text is not counted, because only links are.[^3] An action in another company's tool, such as an outside booking service, cannot be measured.[^3]

If you ran Google Ads campaigns inside the Jimdo dashboard, that editor is gone.[^5] Campaigns continue in Google Ads, and conversions are counted only while the ID is still connected in Jimdo.[^5]

## Creator

1. **Is the site on a paid plan?** The Google Analytics field needs one,[^10] and so does Edit Head, according to iubenda.[^7] The first Analytics results take about 24 hours.[^10]
2. **Is the code in the field for the complete website?**[^8] Then it runs on every page. Code in an HTML element runs only where that element is.
3. **Is it in the page?** View the source of the public site and search for your ID. If it is missing, paste it again and save.
4. **Is consent holding it back, or not holding it back?** Jimdo's banner controls your own scripts only if you set that up with [extra code](doc:jimdo/setup/add-scripts#make-a-creator-script-wait-for-consent).[^9] A tag that ignores the banner fires for everybody, so your events arrive but your [cookie consent](doc:concepts/consent-and-privacy/cookie-consent) does not work.
5. **Are events doubled?** You may have filled in a field and pasted the same tag as well. Look at **SEO → Settings → Google Analytics**[^10] and **SEO → Facebook Pixel**.[^11]

From there, the problem is in the tag and not in Jimdo. Continue with [events not firing](doc:concepts/tracking/events-not-firing).

## Who can help

Jimdo's support does not help with Google Analytics or Google Ads.[^3] Ask Jimdo only whether the connection is active, and take event questions to Google's or Meta's own tools.
