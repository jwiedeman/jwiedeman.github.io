---
title: Google Tag Manager on HubSpot
summary: "HubSpot forms announce submissions in two different ways, depending on which editor built the form."
status: reviewed
checked: 2026-12-16
sources:
  - https://developers.hubspot.com/docs/api-reference/latest/marketing/forms/global-form-events
  - https://developers.hubspot.com/docs/cms/start-building/features/forms/legacy-forms
  - https://knowledge.hubspot.com/website-pages/integrate-google-analytics-with-hubspot-content
---

To track HubSpot form submissions, listen for HubSpot's own events rather than relying on Tag Manager's Form Submission trigger. Which event you get depends on the editor the form was built in, and a site can contain both kinds.

| Form | Event in the page |
|---|---|
| Updated forms editor | `hs-form-event:on-submission:success` on `window` |
| Legacy form | A `message` event with `type` of `hsFormCallback` and `eventName` of `onFormSubmitted` |

This Custom HTML tag, fired on all pages, handles both:

```html
<script>
  window.dataLayer = window.dataLayer || [];
  window.addEventListener('hs-form-event:on-submission:success', function (e) {
    dataLayer.push({ event: 'hubspot_form_submit', form_id: e.detail.formId });
  });
  window.addEventListener('message', function (e) {
    if (e.data && e.data.type === 'hsFormCallback' && e.data.eventName === 'onFormSubmitted') {
      dataLayer.push({ event: 'hubspot_form_submit', form_id: e.data.id });
    }
  });
</script>
```

Use `hubspot_form_submit` as a custom event trigger. Do not push field values: they can contain names and email addresses.

## Other things that differ

- **Consent.** The container goes in Site Header HTML. HubSpot says its cookie banner cannot control a Google Analytics tag pasted there, and a container is pasted the same way. Set up consent inside the container.
- **Analytics twice.** If **Integrate with Google Analytics 4** is ticked under Settings > Content > Pages > Integrations, do not also send page views from the container.
- **Security header.** If the domain uses a Content-Security-Policy with a nonce, scripts that the container injects may be blocked. See [add scripts and tags](doc:hubspot-cms/setup/add-scripts#what-to-watch-for).
