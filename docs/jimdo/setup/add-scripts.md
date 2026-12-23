---
title: Add scripts and tags
summary: Only Jimdo Creator accepts code, under Settings → Edit Head or in a Widget/HTML element; the Jimdo Website Builder allows no custom code at all.
status: proven
checked: 2026-12-22
sources:
  - url: https://support.jimdo.com/hc/en-us/articles/50475367517073-Adding-custom-code-or-external-widgets-in-Jimdo-Website-Builder
    quotes:
      - "You cannot add HTML, CSS, or JavaScript"
      - "You cannot embed iFrames"
      - "You cannot use external widgets via embed code"
      - "You do not need to insert code manually to verify your website."
  - url: https://support.jimdo.com/hc/en-us/articles/50475369210385-Which-Jimdo-product-am-I-using-Creator-or-Website-Builder
    quotes:
      - "Editor URL starts with: https://cms.e.jimdo.com/"
      - "Editor URL starts with: https://builder.e.jimdo.com/"
      - "yourname.jimdoweb.com (newer sites)"
      - "yourname.jimdofree.com (older sites)"
      - "yourname.jimdosite.com"
  - url: https://www.iubenda.com/en/help/10777-cookie-solution-jimdo-integration-guide
    quotes:
      - "The Edit Head option is available on paid Jimdo Creator plans only."
      - "add a custom HTML block or use the site-wide code injection option"
  - url: https://support.jimdo-creator.com/hc/en-us/articles/45493786403217-How-do-I-insert-my-own-code
    quotes:
      - "Write your own code in a Widget/HTML Element"
      - "You'll find this section under Menu > Settings > Edit Head"
      - "when it comes to adding your own code, we trust you know your way around"
  - url: https://support.jimdo-creator.com/hc/en-us/articles/45493775886225-How-do-I-add-widgets
    quotes:
      - "Hover over the content area to click on Add Element > More elements and Add-ons"
      - "Choose the Widget/HTML Element to add it to your website"
      - "By clicking Save , the code will load."
  - url: https://support.jimdo-creator.com/hc/en-us/articles/45493805978385-How-do-I-edit-my-Cookie-Policy
    quotes:
      - "In the menu, go to Settings > Privacy & Security and then click on the Cookies tab."
      - "Enter the Name , Description , Expiration , and Type of the cookie."
      - "Use the following code to allocate the choices presented in the cookie banner to your own cookies"
      - "if (window.CookieControl.isCookieAllowed(\"cookieName\"))"
  - url: https://support.jimdo.com/hc/en-us/articles/50475505635601-Find-your-Google-Ads-Destination-ID-and-connect-it-to-Jimdo
    quotes:
      - "It always starts with AW- followed by numbers"
      - "Go to Marketing > Google Ads"
      - "Paste your Destination ID into the field"
      - "It may take up to 24 hours for all data to be fully available."
  - url: https://www.jimdo.com/pricing/
    quotes:
      - "Connect your Google Ads account Excluded Included"
      - "Google Search Console connected in one step Excluded Included"
  - url: https://support.jimdo.com/hc/en-us/articles/45335425746065-Which-services-can-I-embed-on-my-website-using-the-Smart-Apps-block
    quotes:
      - "if you'd like to embed content from different third party websites"
      - "choosing the Smart Apps block"
  - url: https://www.stylefactoryproductions.com/blog/jimdo-review
    quotes:
      - "you can't simply switch an existing Website Builder site over to Creator"
  - url: https://www.jimdo.com/pricing/creator/
    quotes:
      - "Custom coding FREE Included PRO Included"
      - "External widgets and apps FREE Excluded PRO Included"
  - url: https://support.jimdo-creator.com/hc/en-us/articles/45493852347537-How-do-I-connect-Google-Analytics
    quotes:
      - "Click Menu and go to SEO › Settings › Google Analytics"
  - url: https://support.jimdo-creator.com/hc/en-us/articles/45493864159121-How-do-I-use-Facebook-Pixel-with-my-Creator-website
    quotes:
      - "In the menu, go to SEO > Facebook Pixel"
  - url: https://www.consentmanager.net/?p=114151
    quotes:
      - "paste it into the field for the complete website"
order: 1
---

Find out which Jimdo product the site uses. One takes code and the other does not.[^2]

| | Creator | Website Builder (once called Dolphin) |
|---|---|---|
| Editor address | `cms.e.jimdo.com` | `builder.e.jimdo.com` |
| Free site address | `jimdofree.com` or `jimdoweb.com` | `jimdosite.com` |
| Custom code | Yes[^4] | **No**[^1] |

## Website Builder

You cannot add HTML, CSS, JavaScript, iframes or embed codes.[^1] That rules out Google Tag Manager and any tool without a built-in connection. Some guides, [iubenda's among them](https://www.iubenda.com/en/help/10777-cookie-solution-jimdo-integration-guide), describe an HTML block or code injection for "Dolphin Business".[^3] Jimdo's own page says there is none, so do not buy a plan for it.

What you can connect instead:

- [Google Analytics](doc:jimdo/with/google-analytics), with a measurement ID.
- [Facebook for Business, including the Meta Pixel](doc:jimdo/with/meta-ads), with a Facebook login.
- Google Ads conversion tracking. Paste the `AW-` ID under **Marketing → Google Ads**.[^7] It needs a paid plan.[^8] Data can take up to 24 hours to appear in full.[^7]
- Google Search Console, also on paid plans.[^8] No verification code is needed.[^1]
- Content from about two dozen services, such as videos, calendars and forms, through the **Smart Apps** block.[^9]

If you need anything else, the choice is a new site in Creator or another platform. According to Style Factory's review, you cannot simply switch a Website Builder site over.[^10]

## Creator

Google Analytics and the Meta Pixel have fields of their own, at **SEO → Settings → Google Analytics**[^12] and **SEO → Facebook Pixel**.[^13] Use those or pasted code, never both, or visits may be counted twice. Everything else goes in as code, and Jimdo's support does not help with code you add.[^4]

**Every page**

1. Open the site for editing and go to **Menu → Settings → Edit Head**.[^4]
2. Copy whatever is already in the field into a file of your own. A typo here affects the whole site.
3. Paste the code into the field for the complete website, and save.[^14]

```html
<script async src="https://example.com/tag.js"></script>
```

Edit Head needs a paid plan, according to iubenda.[^3] Jimdo's price table is easy to misread on this: it lists "custom coding" on the free plan, but "external widgets and apps" only from Pro.[^11]

**One place on one page**

1. Choose **Add Element → More elements and Add-ons → Widget/HTML**.[^5]
2. Paste the code and save. Refresh the browser if it does not show properly.[^5]

## Make a Creator script wait for consent

The cookie banner does not know about scripts you paste. First describe the cookie under **Settings → Privacy & Security → Cookies**, with a name, description, expiration and type. Then test for that name in the code:[^6]

```html
<script>
  if (window.CookieControl && window.CookieControl.isCookieAllowed("cookieName")) {
    var s = document.createElement("script");
    s.async = true;
    s.src = "https://example.com/tag.js";
    document.head.appendChild(s);
  }
</script>
```

The check is Jimdo's; the lines around it are ours, and we have not run them on a live site. Jimdo does not say whether `CookieControl` already exists when the head code runs, or whether the code runs again when a visitor accepts. Test a first visit, a refusal and a second page after accepting.

## Check that it is live

Open the site in a private window, accept the cookie banner, and look for the script's address in the browser's network panel. In the editor you may not see what visitors see.
