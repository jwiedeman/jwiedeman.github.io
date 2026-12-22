---
title: Google Tag Manager on HubSpot
summary: "Enter the container ID in settings and HubSpot's banner controls it. Forms announce submissions in two ways, depending on the editor that built them."
status: proven
checked: 2026-12-22
sources:
  - url: https://knowledge.hubspot.com/website-and-landing-pages/add-the-google-tag-manager-code-to-hubspot-content
    quotes:
      - "Select the Integrate with Google Tag Manager checkbox."
      - "Enter your Google Tag Manager ID in the text field."
      - "When you integrate HubSpot with Google Tag Manager, it runs on all HubSpot-hosted content only."
      - "This is recommended if you only want some HubSpot-hosted domains tracked this way."
      - "Marketing Hub Professional or Enterprise or Content Hub Starter, Professional, or Enterprise are required to add the Google Tag Manager code to the header and footer HTML."
      - "Add the <noscript> code snippet to the Site footer HTML section."
      - "if the site uses a consent banner, the container may not load until a visitor accepts consent"
      - "Super Admin or Website settings permission is required"
  - url: https://knowledge.hubspot.com/privacy-and-consent/support-google-consent-mode-v2
    quotes:
      - "Google Tag Manager (supports basic consent mode)"
      - "Use HubSpot's opt-in cookie consent banner."
      - "you must implement Consent Mode manually"
  - url: https://knowledge.hubspot.com/privacy-and-consent/set-up-a-consent-banner-with-the-new-editor
    quotes:
      - "The consent banner also blocks cookies from HubSpot integrations, including Google Analytics and Google Tag Manager."
      - "HubSpot cannot automatically block cookies from scripts you manually place on the page."
  - url: https://developers.hubspot.com/docs/api-reference/latest/marketing/forms/global-form-events
    quotes:
      - "The functionality described in this article only pertains to forms created through the updated forms editor in HubSpot's UI."
      - "hs-form-event:on-submission:success"
      - "const { formId, instanceId } = event.detail;"
  - url: https://developers.hubspot.com/docs/cms/start-building/features/forms/legacy-forms
    quotes:
      - "event.data.type === \"hsFormCallback\" && event.data.eventName === \"onFormSubmitted\""
      - "Callback that executes after form submission. This is for executing actions when the submission is fully complete"
      - "Called at the start of form submission, but before submission has been persisted."
  - url: https://developers.hubspot.com/docs/cms/reference/hubl/variables
    quotes:
      - "content.blog_post_author.display_name"
      - "content.template_path"
      - "page_meta.html_title"
  - url: https://developers.hubspot.com/docs/cms/reference/hubl/filters
    quotes:
      - "Writes an object as a JSON string."
  - url: https://developers.hubspot.com/docs/cms/start-building/introduction/developer-environment/website-settings
    quotes:
      - "Any code added into the site header HTML field in Pages Settings will be included in the {{ standard_header_includes }} variable."
---

## Connect the container

In **Settings > Content > Pages > Integrations**, tick **Integrate with Google Tag Manager** and enter the container ID. You need Super Admin or the Website settings permission.[^1]

| | Integration | Pasted snippets |
|---|---|---|
| Runs on | All HubSpot-hosted content[^1] | The domains you choose[^1] |
| Plan | No plan restriction stated | Marketing Hub Professional or Enterprise, or paid Content Hub[^1] |
| HubSpot cookie banner | Controls it[^3] | Cannot block it[^3] |
| Consent mode | Basic, with HubSpot's opt-in banner[^2] | You build it[^2] |

Choose the integration unless only some domains should have the container. If you paste, the script goes in **Site Header HTML** and the `<noscript>` part in **Site Footer HTML**.[^1]

With the integration and an opt-in banner, the container may not load until the visitor accepts.[^1] Tags inside it then see nothing from visitors who decline, form submissions included. HubSpot's own form reports will show more leads than your tags do. That gap is expected.

## Track form submissions

Listen for HubSpot's own events rather than relying on Tag Manager's Form Submission trigger. Which event you get depends on the editor the form was built in, and a site can contain both kinds.

| Form | Event in the page |
|---|---|
| Updated forms editor | `hs-form-event:on-submission:success` on `window`[^4] |
| Legacy form | A `message` event with `type` of `hsFormCallback` and `eventName` of `onFormSubmitted`[^5] |

This Custom HTML tag, fired once per page, listens for both:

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

Use `hubspot_form_submit` as a custom event trigger. We have not run this against every form type, so submit each kind once in Preview and confirm that you get one event, not two. Do not use the legacy event `onFormSubmit`: it fires before the submission is saved.[^5] Do not push field values, which can contain names and email addresses.

## Send page details

HubL can fill the data layer on the server. Put this in a coded template above `{{ standard_header_includes }}`, which is where Site Header HTML is printed.[^8] The variables are HubSpot's,[^6] and the `tojson` filter writes each one as a JSON string.[^7] The sample was not run on a live site.

```html
<script>
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({
    hs_template: {{ content.template_path|tojson }},
    hs_title: {{ page_meta.html_title|tojson }}{% if content.blog_post_author %},
    hs_author: {{ content.blog_post_author.display_name|tojson }}{% endif %}
  });
</script>
```

Do not add contact fields here. Besides the privacy problem, they [stop the page from being served from cache](doc:hubspot-cms/troubleshoot/slow-loading#check-that-the-page-is-prerendered).

## Other conflicts

- **Analytics twice.** If **Integrate with Google Analytics 4** is ticked on the same tab, do not also send page views from the container.
- **Security header.** If the domain uses a Content-Security-Policy with a nonce, scripts that the container injects may be blocked. See [add scripts and tags](doc:hubspot-cms/setup/add-scripts#what-to-watch-for).
