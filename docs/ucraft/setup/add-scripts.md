---
title: Add scripts and tags
summary: Site-wide code goes in the Site Settings app under Code Injection, needs a paid plan and a custom domain, and is off limits to the Admin role. The store has its own tracking fields.
status: proven
checked: 2026-12-22
sources:
  - url: https://support.ucraft.com/hc/ucraft-knowledge-base/articles/site-settings-app
    quotes:
      - "You can add CSS and Javascript codes to your website, as long as they include the HTML tags."
      - "Fill the appropriate fields with the desired tags and click 'Save.'"
      - "the codes added in the Code Injection section apply to the entire site"
      - "The codes will go live once you've connected a Custom Domain to your Ucraft website."
      - "your website changes won't appear on your domain unless you use the Publish function"
  - url: https://support.ucraft.com/hc/ucraft-knowledge-base/articles/how-to-set-up-event-tracking-codes
    quotes:
      - "find the Integrations. Go to Google Analytics and paste the Tracking ID"
      - "you need to have a custom domain connected to your website in order to use the analytics tool"
      - "Dashboard → eCommerce App → Settings→ General → Tracking & Analytics"
      - "Paste your Google Analytics ID to the text field"
      - "Copy your Web property ID"
      - "You'll get codes that need to be added to the Code Injection section"
  - url: https://support.ucraft.com/hc/ucraft-knowledge-base/articles/add-the-facebook-pixel-to-your-website
    quotes:
      - "Paste your Facebook pixel ID to the text field and click 'Save Pixel'"
      - "Form/Subscription Settings → After Successful → Submit Append Custom Code section"
      - "Go to Dashboard → Site Settings App → Code Injection."
  - url: https://www.ucraft.net/pricing
    quotes:
      - "Multilingual Website Password Protected Pages Embed HTML/CSS/JS Google & Custom Fonts Invite Team Members"
      - "Ucraft Branding Number of Pages : 15 SSL Security Bandwidth : Unlimited Google Analytics 24/7 Support Advanced Password Protected Pages eCommerce"
  - url: https://support.ucraft.com/hc/ucraft-knowledge-base/articles/1701732716-team-app
    quotes:
      - "the code injection section is not available for the Admin"
      - "The Owner has access to all the Apps, Effects, Elements, and tools on the website"
  - url: https://support.ucraft.com/hc/ucraft-knowledge-base/articles/how-to-set-up-your-google-analytics-tag
    quotes:
      - "tracking code in the Before tag section"
      - "To track a specific page, you can use our Custom HTML element."
  - url: https://support.ucraft.com/hc/ucraft-knowledge-base/articles/how-to-integrate-hotjar
    quotes:
      - "Paste it to the after start tag field in the Code Injection section."
  - url: https://support.ucraft.com/hc/ucraft-knowledge-base/articles/custom-html
    quotes:
      - "drag and drop the 'Custom HTML' icon from the Elements section"
      - "click the 'Embed Code' button"
      - "The code will go active once you've connected a Custom Domain to your Ucraft website."
  - url: https://support.ucraft.com/hc/ucraft-knowledge-base/articles/user-account
    quotes:
      - "a custom tracking code for After Successful Registration"
  - url: https://static.ucraft.net/assets/js/ecommerce.js
    quotes:
      - "Ecwid.Cart.addProduct(product)"
      - "window.location.hash.split('#!/~/'"
      - "Ecwid.openPage('cart')"
  - url: https://support.ucraft.com/hc/ucraft-knowledge-base/articles/enable-publishing-and-caching-for-your-website
    quotes:
      - "A Clear Cache Button is located in the Publishing section"
  - url: https://support.ucraft.com/hc/ucraft-knowledge-base/articles/1701749538-sites
    quotes:
      - "these Elements will be available only through users' custom domains"
order: 1
---

You need three things before any code runs: a paid plan, since the free one does not list custom code,[^4] a connected custom domain,[^1] and the right role. An Admin cannot open Code Injection. An Owner can.[^5]

## Every page

1. Open **[[fact:ucraft#code_path]]**.[^3]
2. Paste the code into the field before `</head>`[^6] or the one after `<body>`.[^7] Include the HTML tags: bare JavaScript or CSS does not work.[^1]
3. Click **Save**.
4. If **Site Versioning** is on, publish as well, or your domain keeps the old version.[^1]

```html
<script src="https://example.com/tag.js" async></script>
```

Google Tag Manager goes here too.[^2] Its first snippet belongs in the head field and its second in the body field.

## One page

Code Injection always covers the whole site.[^1] For a single page, drag a **Custom HTML** element onto it, paste the code and click **Embed Code**. This also stays inactive until a custom domain is connected.[^8]

The element sits in the body of the page. Verification tags that must be in the head belong in Code Injection.

## After a form or a sign-up

You do not need a thank-you page to count these. The Form and Subscription elements have a code field that runs after a successful submission, under **After Successful → Submit Append Custom Code**.[^3] The User Account element has one for a completed registration.[^9]

Put only the event there, not the whole tag. The base code has to be on the page already.

## The store has its own fields

Store tracking is set at **[[fact:ucraft#store_tracking_path]]**, with a field for a Google Analytics ID[^2] and one for a Meta (Facebook) pixel ID.[^3] The instructions still speak of a "Web property ID",[^2] a term from before GA4. The store itself is Ecwid,[^10] whose field [accepts GA4 IDs](doc:ecwid/with/google-analytics). We have not tested Ucraft's copy of it.

Ucraft documents the site tag and the store field as separate steps and does not say how they interact. With Ecwid, [a tag already on the page and an ID in the store](doc:ecwid/with/google-analytics#a-google-tag-already-on-the-site) can count page views twice. Fill in both only if you then test it:

1. Open a product on your own domain, with the browser's network panel showing.
2. Count the page views sent to your property.
3. If there are two for one step, take the ID out of one place.

The cart opens on top of the page you are on, and Ucraft's script follows it in the part of the address after `#!`.[^10] No new page loads, so a tag that counts page loads misses the cart. [Listen to the store instead](doc:ecwid/setup/add-scripts#views-change-without-a-page-load).

## Integrations or Code Injection

Google Analytics has a second home, in the dashboard's **Integrations** app, where you paste the ID instead of the code.[^2] It needs a custom domain as well. Use one or the other. An ID under Integrations and the same tag in Code Injection can send [duplicate events](doc:concepts/tracking/duplicate-events).

## Check that it is live

Open your own domain in a private window and search the page source for the script's address. The `ucraft.site` address proves nothing, because injected code works only on a custom domain.[^12] If the old version still shows, use the **Clear Cache** button in the Publish tool.[^11]
