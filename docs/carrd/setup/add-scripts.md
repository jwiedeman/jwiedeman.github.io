---
title: Add scripts and tags
summary: Use the built-in analytics and tracker settings where they exist; for anything else, add an Embed element set to Hidden and choose Head or Body End.
status: proven
checked: 2026-12-22
sources:
  - url: https://carrd.com/docs/building/embedding-custom-code
    quotes:
      - "Requires Pro Standard or higher"
      - "Click Embed to create a new Embed element."
      - "Set Type to Code."
      - "Set Label to something that helps identify this particular embed"
      - "Inline to insert your code exactly where the embed appears on the site"
      - "Hidden to insert your code in one of three specific locations: Head"
      - "Body Top for just after the site's opening <body> tag, or Body End for just before the site's closing </body> tag"
      - "feel free to move it somewhere more convenient (to the very end of the site, for example)"
      - "the embed element will not actually output anything in the builder so you'll need to publish the site to see it in action"
  - url: https://carrd.com/docs/sites/setting-up-site-analytics
    quotes:
      - "Requires Pro Standard or higher"
      - "Carrd sites don't include analytics or tracking by default"
      - "using either Cloudflare Web Analytics, Fathom Analytics, Google Analytics, Matomo, Plausible, PostHog Web Analytics, Simple Analytics, Umami, or Carrd's native, cookie-free analytics service"
      - "Locate the site in question, then click its Manage icon."
      - "Under Site Analytics, click Select Provider"
  - url: https://carrd.com/docs/sites/setting-up-marketing-trackers
    quotes:
      - "Requires Pro Standard or higher"
      - "If you're running ad campaigns on platforms like Facebook, you can optionally enable one or more Marketing Trackers"
      - "Under Marketing Trackers, locate the marketing tracker you want to enable and click On"
      - "Insight Tag Pixel Pixel"
  - url: https://cookiechimp.com/docs/installation/carrd
    quotes:
      - "needs to be the first script in the <head> section so it can block other scripts before they run"
      - "injects pixels server-side"
      - "with type=\"text/plain\" and data-category=\"analytics\" so CookieChimp can manage them"
      - "To enforce consent, disable Carrd’s built-in analytics and re-add them as Embed widgets"
  - url: https://carrd.com/docs/building/setting-up-a-section
    quotes:
      - "Link to the section with a button, a link, or pretty much anything else that takes a URL using a hash # followed by the section's name"
      - "each section can be deep-linked by simply appending its hash-prefixed name to the site's URL"
  - url: https://developers.google.com/analytics/devguides/collection/ga4/views?hl=en
    quotes:
      - "Note: The default value excludes the fragment portion of the URL."
  - url: https://plausible.io/docs/carrd-integration
    quotes:
      - "In your copied snippet, set hashBasedRouting to true in the plausible.init() call."
      - "This allows Plausible to track hashed page paths that Carrd uses during navigation."
  - url: https://carrd.com/docs/building/using-advanced-settings
    quotes:
      - "Requires Pro Plus or higher"
      - "triggering a Google Analytics gtag() call to track a form submission"
      - "Triggered when the section is opened."
      - "Triggered when the form is submitted and results in success."
      - "select an element, click its Settings tab, then click Events"
      - "On Click (per button)"
  - url: https://www.bitdoze.com/carrd-smooth-scroll/
    quotes:
      - "the hashchange handler resolves a hash in this order"
      - "Carrd shows or switches to that section"
      - "clicking the same link twice makes Carrd rewrite the hash to re-fire the handler"
order: 1
---

All of this needs **[[fact:carrd#code_plan]]**, so Pro Lite has no embeds and no analytics.[^1][^2]

## Check the built-in settings first

Carrd sites have no analytics until you turn it on.[^2] On the Dashboard, open **Sites**, click the site's **Manage** icon, then **Analytics**:

- **Site Analytics**: click **Select Provider** and pick one. The choices are Carrd's own cookie-free service, Cloudflare Web Analytics, Fathom, Google Analytics, Matomo, Plausible, PostHog, Simple Analytics and Umami.[^2]
- **Marketing Trackers**: the LinkedIn Insight Tag and the Meta and TikTok pixels (Carrd's help page shows the brands only as logos). You can turn on more than one.[^3]

Do not also embed the same tool, or each visit counts twice.

## Any other script

1. In the builder, add an **Embed** element.
2. Set **Type** to **Code** and paste the script.
3. Set **Style** to **Hidden**, and choose a place: **Head**, **Body Top** or **Body End**.
4. Add a **Label**, so you can find it later. Move the element to the end of the page to keep it out of the way.
5. Publish.[^1]

```html
<script src="https://example.com/tag.js" async></script>
```

**Inline**, the other style, prints the code where the element sits.[^1] Use it for things people see, such as a widget.

The builder shows nothing for an embed. You have to publish to test it.[^1]

## If you need consent first

Put the consent tool in a **Head** embed, ahead of every other script. CookieChimp, a consent vendor with a Carrd guide, says it cannot hold back Carrd's built-in analytics. Turn those off and add the same tools as embeds, with their script tags marked the way the consent tool asks. For CookieChimp that is `type="text/plain"` and `data-category="analytics"`.[^4] Expect the same gap with any consent tool that works by blocking tags in the page, and test it with a fresh private window.

## Count sections and forms

What look like separate pages are sections of one page, opened by a link to `#name`.[^5] The browser does not reload, so a tag in the Head runs once, whichever sections are opened. Tools differ in what they make of that:

- **Google Analytics 4** leaves the part after the `#` out of the page address by default.[^6] All sections report as one page, so send an event for each one that matters.
- **Plausible** counts sections as pages if you paste its snippet with `hashBasedRouting: true`.[^7]

On **Pro Plus**, open an element's **Settings** tab and click **Events**. Section breaks have **On Open**, forms have **On Success**, and buttons have **On Click**.[^8] With Google Analytics on the site, this goes in the On Open box:

```js
gtag('event', 'section_open', { section_name: 'pricing' });
```

Use **On Success** rather than **On Submit** for conversions, because On Submit also counts attempts that fail.

On **Pro Standard** there are no events. A Hidden embed at Body End can listen for the address change, which is also what Carrd's own script uses to switch sections, according to a third party that read it.[^9]

```html
<script>
  function reportSection() {
    if (location.hash === '#thank-you' && typeof gtag === 'function') {
      gtag('event', 'thank_you_open');
    }
  }
  window.addEventListener('hashchange', reportSection);
  reportSection();
</script>
```

The last line covers people who arrive on a link that already ends in `#thank-you`. Clicking the same section link twice can fire the event again.[^9] We have not run either sample on a live Carrd site.

## Check it is live

Open the published address in a private window and search the page source for the script. Use the custom domain if there is one, because some tools only accept the domain registered with them. If nothing arrives, see [events not firing](doc:carrd/troubleshoot/events-not-firing).
