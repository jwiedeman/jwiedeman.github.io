---
title: Add scripts and tags
summary: Use the built-in analytics and tracker settings where they exist; for anything else, add an Embed element set to Hidden and choose Head or Body End.
status: reviewed
checked: 2026-12-16
sources:
  - https://carrd.com/docs/building/embedding-custom-code
  - https://carrd.com/docs/sites/setting-up-site-analytics
  - https://carrd.com/docs/sites/setting-up-marketing-trackers
  - https://carrd.com/docs/building/using-sections
  - https://carrd.com/docs/pro/plans
order: 1
---

All of this needs **[[fact:carrd#code_plan]]**. Pro Lite, the cheapest paid plan, has no embeds and no analytics.

## Check the built-in settings first

Many tools need no code. On the Dashboard, open **Sites**, click the site's **Manage** icon, then **Analytics**:

- **Site Analytics**: pick one provider. The list includes Carrd's own cookie-free service, Google Analytics, Cloudflare, Fathom, Matomo, Plausible, PostHog, Simple Analytics and Umami.
- **Marketing Trackers**: advertising pixels, including Facebook. You can turn on more than one.

Do not also embed the same tool, or each visit counts twice.

## Any other script

1. In the builder, add an **Embed** element.
2. Set **Type** to **Code** and paste the script.
3. Set **Style** to **Hidden**, and choose a place: **Head**, **Body Top** or **Body End**.
4. Add a **Label**, so you can find it later. Move the element to the end of the page to keep it out of the way.
5. Publish.

```html
<script src="https://example.com/tag.js" async></script>
```

**Inline**, the other style, prints the code where the element sits. Use it for things people see, such as a widget.

The builder never shows or runs the code. You have to publish to test it.

## One page means one page view

A Carrd site is a single page. What look like separate pages are sections, shown and hidden as the address changes after the `#`. The browser does not reload, so:

- a tag runs once per visit, whichever section is opened
- most tools record one page view, unless they are told to count `#` changes
- code for a "thank you" section also runs at page load, not when the section appears

To react to a section, listen for the change:

```html
<script>
  window.addEventListener('hashchange', function () {
    if (location.hash === '#thank-you') {
      console.log('Thank-you section opened');
    }
  });
</script>
```

## Limits

- There are no server-side scripts and no access to response headers, so you cannot set a Content-Security-Policy.
- Settings and embeds belong to one site. Repeat them for each.
- No built-in consent banner is described in Carrd's documentation. If you need consent before a tool runs, add a consent tool as a Head embed, and load the other scripts through it.

## Check it is live

Open the published address in a private window and search the page source for the script. Use the custom domain if there is one, because some tools only accept the domain registered with them.
