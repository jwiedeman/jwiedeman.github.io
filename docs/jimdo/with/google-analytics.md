---
title: Google Analytics on Jimdo
summary: Both Jimdo products take a GA4 measurement ID on a paid plan. The Website Builder sends sales, form and booking events by itself and allows no others.
status: proven
checked: 2026-12-22
sources:
  - url: https://support.jimdo.com/hc/en-us/articles/45335436020753-How-do-I-connect-Google-Analytics-to-my-Jimdo-website
    quotes:
      - "You have a Premium Plan for your website."
      - "You have published your website"
      - "Click on Statistics on the left side"
      - "Choose the tab Google Analytics"
      - "Paste your Measurement ID into the empty field"
      - "Click on Activate"
      - "you need to use the Punycode version of your domain in Google Analytics"
      - "xn--cafonline-9za.com"
  - url: https://support.jimdo.com/hc/en-us/articles/45335463059601-What-user-activity-can-I-measure-with-Google-Analytics-or-Google-Ads
    quotes:
      - "This will be for all visitors who have given their consent via the cookie banner."
      - "Sales in your Online Store"
      - "Inquiries via your contact form"
      - "Clicks on your WhatsApp button"
      - "Appointment bookings in the Jimdo booking tool"
      - "Marketing consent in your contact form or sales"
      - "you will need to create a link to your phone number or email account"
      - "such as bookings via an external booking tool, cannot be measured"
  - url: https://support.jimdo.com/hc/en-us/articles/50475367517073-Adding-custom-code-or-external-widgets-in-Jimdo-Website-Builder
    quotes:
      - "You cannot add HTML, CSS, or JavaScript"
  - url: https://support.jimdo.com/hc/en-us/articles/45335432284305-What-s-the-meaning-of-the-statistics-numbers
    quotes:
      - "our statistics will count this as 5 visitors"
      - "our function counts every visitor, whereas Analytics only counts those who have given their consent using the cookie notice"
  - url: https://support.jimdo.com/hc/en-us/articles/45335435390737-How-do-I-disconnect-Analytics-from-my-Jimdo-website
    quotes:
      - "Click on Disconnect"
  - url: https://support.jimdo-creator.com/hc/en-us/articles/45493852347537-How-do-I-connect-Google-Analytics
    quotes:
      - "Only paid plans have access to the Google Analytics feature."
      - "Click Menu and go to SEO › Settings › Google Analytics"
      - "after about 24 hours"
      - "a Google Analytics notice is added to your website's privacy policy"
---

The menus differ between the two Jimdo products. If you are not sure which one you have, [look at the editor's address](doc:jimdo/setup/add-scripts).

## Connect the Website Builder

You need a paid plan and a published site.[^1]

1. In the dashboard, go to **[[fact:jimdo#ga_path]]**.[^1]
2. Paste the measurement ID (`G-XXXXXXXXXX`) and click **Activate**.[^1]

To remove it, click **Disconnect** on the same tab.[^5]

## Connect Creator

You need a paid plan here too. Open **Menu → SEO → Settings → Google Analytics**, enter the measurement ID and save. The first results appear after about 24 hours, and Jimdo adds a notice about Google Analytics to your privacy policy.[^6]

Jimdo's article does not say which events this sends, or whether it waits for the cookie banner. Test with cookies refused. If you need events of your own, leave the field empty and [paste the full Google tag](doc:jimdo/setup/add-scripts#creator) instead. With both, visits may be counted twice.

## What the Website Builder records

Jimdo lists these actions as measured automatically:[^2]

- sales in the online shop
- contact form enquiries
- clicks on the WhatsApp button
- appointments made with Jimdo's booking tool
- marketing consent given in a contact form or with a sale
- clicks on phone numbers and email addresses, if you have set them up as links

That help page does not give the event names. Open GA4's Realtime report, trigger each action and note what arrives before you mark key events.

## What the Website Builder cannot do

- **No custom events.** The Website Builder accepts no code, and so no Tag Manager.[^3]
- **No external tools.** A booking made in another company's tool is not recorded.[^2]
- **No data without consent.** Only visitors who accept in the cookie banner are measured.[^2]

## Why the Website Builder's own statistics are higher

Jimdo's built-in statistics count every visitor, with or without consent, and count one person who comes back five times in a day as five visitors. Google Analytics counts only people who have consented.[^4] Compare trends between the two, not totals.

## Domains with accents or umlauts

Use the encoded (Punycode) form of the domain in Google Analytics.[^1] For `müller.de` that is `xn--mller-kva.de`. Run your own domain through a converter instead of copying the pattern from Jimdo's article: when we converted its example `caféonline.com`, we got `xn--cafonline-d4a.com`, not the `xn--cafonline-9za.com` printed there.[^1]
