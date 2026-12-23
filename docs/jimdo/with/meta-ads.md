---
title: Meta Pixel on Jimdo
summary: Creator has a field for the pixel ID. The Website Builder has none, and installs the pixel through a Facebook for Business connection.
status: proven
checked: 2026-12-22
sources:
  - url: https://support.jimdo.com/hc/en-us/articles/45335143115665-How-can-I-connect-Facebook-for-Business-to-my-Jimdo-website
    quotes:
      - "Facebook Pixel to get a detailed analysis of customer behaviour."
      - "The Catalog to promote your products on Facebook."
      - "Facebook Page Shops to showcase and sell your products"
      - "This feature's availability depends on your premium plan"
      - "Go to the menu on the left and click on Marketing > Facebook & Instagram"
      - "If nothing happens, please check if you have a pop-up blocker"
      - "to log in to your business' Facebook account"
      - "Follow the connection assistant steps"
      - "will appear in the Catalog after about 30 minutes"
      - "As of August 10, 2023, Facebook has made changes to the usage of the Facebook shop. From this date, the Facebook shop is only available to users in the following countries in Europe, the Middle East, and Africa"
      - "Denmark, France, Germany, Italy, Netherlands, Norway, Spain, Sweden, Switzerland, United Kingdom, and Ukraine"
      - "occurs entirely at the User's own responsibility and risk"
  - url: https://support.jimdo.com/hc/en-us/articles/50475367517073-Adding-custom-code-or-external-widgets-in-Jimdo-Website-Builder
    quotes:
      - "You cannot add HTML, CSS, or JavaScript"
  - url: https://www.jimdo.com/pricing/
    quotes:
      - "Sell on Facebook and Instagram too, with your products synced Excluded Excluded Included Included Included"
  - url: https://support.jimdo-creator.com/hc/en-us/articles/45493864159121-How-do-I-use-Facebook-Pixel-with-my-Creator-website
    quotes:
      - "In the menu, go to SEO > Facebook Pixel"
      - "Insert the Pixel-ID in the empty field and click Save"
      - "The Pixel is used by the user at their own risk."
---

## Website Builder

The Website Builder accepts no code,[^2] and Jimdo documents no field for a pixel ID. The pixel arrives as part of **Facebook for Business**, together with the product catalog and the shop on your Facebook page.[^1]

Whether you have it depends on your plan.[^1] The price table lists product sync with Facebook and Instagram from Grow upward, not on Free or Start.[^3] It does not mention the pixel separately, so ask Jimdo before you upgrade for the pixel alone.

1. In the dashboard, go to **Marketing → Facebook & Instagram** and click **Connect**. Allow pop-ups if nothing opens.[^1]
2. Sign in with the Facebook account of the business. If the browser offers another profile, choose **Log in to another account**.[^1]
3. Follow the assistant to the end.[^1]

Product changes take about 30 minutes to reach the catalog.[^1]

## Limits of the connection

- **The connection is made with a person's login.** If that profile leaves the business, test the connection.
- **The Facebook shop is limited by country.** Since August 2023, only these countries in Europe, the Middle East and Africa have it, according to Jimdo: Denmark, France, Germany, Italy, the Netherlands, Norway, Spain, Sweden, Switzerland, the United Kingdom and Ukraine.[^1] Austria is not among them. Jimdo does not cover other continents, so check with Meta.
- **The events are not documented.** Jimdo's article does not say which ones are sent, or whether the Conversions API is used. Use Test Events in Meta Events Manager to find out before you build a campaign on them.
- **No custom events.** There is no way to add code.[^2]
- **The legal side is yours.** Jimdo says you use the connection at your own responsibility, including under data protection law.[^1]

## Creator

1. Open the site for editing and go to **SEO → Facebook Pixel** in the menu.
2. Enter the pixel ID and click **Save**.[^4]

You use it at your own risk,[^4] and the article does not say which events it sends or whether it waits for the cookie banner. Check in Test Events, once with cookies refused. If the pixel fires anyway, or you need events of your own, leave the field empty and paste the code with a [consent check](doc:jimdo/setup/add-scripts#make-a-creator-script-wait-for-consent).
