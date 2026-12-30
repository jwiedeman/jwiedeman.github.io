---
title: Events not firing
summary: On Webflow, missing events usually come from an unpublished change, the plan, a speed setting, the consent switch, or a form that never loads a new page.
status: proven
checked: 2026-12-30
sources:
  - url: https://webflow.com/integrations/google-tag-manager
    quotes:
      - "custom code goes live only after you publish"
      - "an active Site plan works, as does a Workspace on the Core, Growth, Freelancer or Agency tier"
      - "Without a redirect, the visitor stays on the same page and sees the success message, so no new page view exists to trigger on."
  - url: https://webflow.com/updates/per-page-javascript
    quotes:
      - "it may prevent custom code from running as expected"
  - url: https://community.webflow.com/discover-share/post/webflow-custom-code-map-where-each-of-the-5-code-boxes-lands-and-6-wwuO1Pt3JzJf5GS
    quotes:
      - "wrap inline code in window.addEventListener('load', ...)"
      - "<script> embeds show a placeholder in the Designer"
  - url: https://webflow.com/integrations/google-ads
    quotes:
      - "Webflow's app help article recommends redirecting visitors to one for accurate form tracking."
  - url: https://www.analyticsmania.com/post/how-to-track-webflow-forms-with-google-tag-manager-and-ga4/
    quotes:
      - "form.addEventListener('submit', function(event) {"
      - "form_fields: formFieldsObject"
  - url: https://webflow.com/integrations/the-facebook-pixel
    quotes:
      - "a script inside the success block runs when the page loads, before the form is submitted"
      - "The \"Delay for cookie consent\" toggle holds the pixel until a visitor accepts cookies, and you then need a banner to ask for consent."
      - "Viewed product, Added product to cart, and Purchased product events"
  - url: https://webflow.com/integrations/google-analytics
    quotes:
      - "the integration sends ecommerce events such as viewed product and purchased product"
      - "In the form Settings panel, choose a static page or enter a URL, such as a thank-you page."
      - "Copy the G- ID again if Realtime stays empty, because IDs are case sensitive, and confirm you published the site."
  - url: https://developers.webflow.com/data/v2.0.0/docs/custom-code-preview-mode.md
    quotes:
      - "{shortName}.canvas.webflow.com"
  - url: https://webflow.com/integrations/cookiebot
    quotes:
      - "Cookiebot's data-blockingmode=\"auto\" attribute can interfere with Webflow's native scripts, including Interactions (IX2) and page transitions."
order: 2
---

Test on the published address, in a private window. Scripts in embeds show only a placeholder in the Designer,[^3] and preview runs on a different hostname, `{shortName}.canvas.webflow.com`,[^8] which filters and consent tools may treat as another site.

## Nothing arrives at all

1. **Publish.** Custom code goes live only when you do.[^1] Check that you published to your own domain and not only to `webflow.io`.
2. **View source and search for the tag.** If it is missing, check the plan. Custom code needs [[fact:webflow#code_plans]].[^1]
3. **Check the ID.** Google IDs are case sensitive.[^7]
4. **Check consent.** With the Meta field's **Delay for cookie consent** on, the pixel waits for [your banner's signal](doc:webflow/with/meta-ads#consent), and Webflow does not supply the banner.[^6]

## It worked until a setting changed

**Asynchronously load JavaScript** can stop custom code from running as expected.[^2] Look in the browser's console for errors such as `$ is not defined`. Wrap inline code in a `load` listener:[^3]

```html
<script>
  window.addEventListener('load', function () {
    // code that needs jQuery or Webflow's own scripts
  });
</script>
```

If interactions broke at the same time as you added a consent banner, look at the banner. Webflow warns that Cookiebot's automatic blocking can interfere with its scripts, and suggests marking each tracking script by hand instead.[^9]

## A form sends no event

Unless a form redirects, Webflow leaves the visitor on the same page with a success message, so anything that waits for a new page never fires.[^1] There are two ways out.

**Redirect to a thank-you page.** Choose the page in the form's **Settings** panel[^7] and measure the visit. Webflow recommends this,[^4] and it is the better signal, because the visitor only gets there after a completed submission. Give each important form its own page.

**Listen for the submit event.** This keeps the success message. It also counts attempts that fail afterwards, since the event fires before Webflow has answered. Put this in **Footer code**. We have not run it on a live site:

```html
<script>
  window.addEventListener('load', function () {
    document.querySelectorAll('form').forEach(function (form) {
      form.addEventListener('submit', function () {
        window.dataLayer = window.dataLayer || [];
        dataLayer.push({ event: 'webflow_form_submit', form_id: form.id });
      });
    });
  });
</script>
```

A popular tutorial script pushes every field the visitor typed into the data layer.[^5] Names and email addresses then reach every tag in the container, so leave the values out.

Do not put a script in the success message itself. It runs when the page loads, before anyone submits.[^6]

## Store steps are missing

Webflow's Meta field reports product views, adds to cart and purchases.[^6] For the Google field, Webflow gives product views and purchases as examples.[^7] Neither names a checkout-start or payment event, so an empty checkout step in GA4 or Meta is expected, not a fault. See [Google Analytics](doc:webflow/with/google-analytics) and [Meta Ads](doc:webflow/with/meta-ads#events) for what to do about it.

## Events arrive twice

The same tag is loaded in two places. Go through [the list of places to look](doc:webflow/with/google-analytics#double-counting).
