---
title: Events not firing
summary: "Usual causes on Optimizely CMS: the Footer area missing from the layout, a check that blocks the tag, form events bound the wrong way, or a cached page."
status: proven
checked: 2026-12-22
sources:
  - url: https://docs.optimizely.com/cms-13/docs/manage-client-resources
    quotes:
      - 'A template must render required client resources at least for two default areas.'
      - 'The registration runs automatically when templates inherit CMS base classes for Razor pages or controllers'
  - url: https://docs.optimizely.com/cms-13/docs/content-security-policy
    quotes:
      - 'By default, embedded JavaScripts are disabled when CSP is enabled.'
      - 'Add a nonce to the policy script directive and the script element to re-enable these scripts.'
  - url: https://docs.optimizely.com/cms-12/docs/google-analytics-for-optimizely
    quotes:
      - 'Renders tracking for all visits except for visits by users with the selected roles'
      - 'the Statistics check box must be selected for your website''s visitor groups'
      - 'Track form postings - Tracks form postings as an event (XForms).'
  - url: https://docs.optimizely.com/cms-12/docs/handling-events-for-forms
    quotes:
      - '$$epiforms(".EPiServerForms").on("formsNavigationNextStep formsNavigationPrevStep formsSetupCompleted formsReset formsStartSubmitting formsSubmitted formsSubmittedError formsNavigateToStep formsStepValidating "'
      - 'if (typeof $$epiforms !== ''undefined'') {'
      - 'The form event handling script must be placed below the @Html.RequiredClientResources("Header").'
      - 'then it must depend on EPiServer.Forms.ConstantsForms.StaticResource.JS.FormsjQuery and EPiServer.Forms.ConstantsForms.StaticResource.JS.EPiServerFormsPrerequisite'
      - 'formData - some submitting-related events, this property contains the standard FormData object of the submission.'
      - 'formsEvents.FormsSubmissionFinalized += OnFormFinalized;'
  - url: https://world.optimizely.com/forum/developer-forum/Developer-to-developer/Thread-Container/2023/6/adding-eventlistener-formsstartsubmitting-without-jquery-/
    quotes:
      - '$$epiforms(`.EPiServerForms#${parentForm.id}`).on(''formsStartSubmitting'', () => {})'
  - url: https://docs.optimizely.com/cms-12/docs/redirecting-to-thank-you-page
    quotes:
      - 'you can redirect them to a Thank you page using the Display page after submission field'
      - 'You can have several forms go to the same Thank you page'
      - 'FormGuid - Unique ID of the FormContainerBlock.'
      - 'FormSubmissionId - Unique ID of the submission.'
  - url: https://docs.optimizely.com/cms-12/docs/configuring-optimizely-forms
    quotes:
      - 'With JavaScript, Forms post data from a visitor to its CoreController.'
      - 'Without JavaScript, Forms post data from a visitor to its page.'
  - url: https://docs.optimizely.com/cms-13/docs/forms
    quotes:
      - 'Optimizely Forms is only supported by MVC-based websites and HTML5-compliant browsers.'
      - 'To load forms into a decoupled front end and accept submissions through a REST API, see Headless Optimizely Forms.'
  - url: https://docs.optimizely.com/dxp/docs/configure-cache-headers
    quotes:
      - 'cache-control: public - The CDN caches the content.'
order: 2
---

Start in the page source of the public site, in a private window. That separates the two kinds of fault: the tag is missing from the HTML, or it is there and does not run. General debugging steps are in [events not firing](doc:concepts/tracking/events-not-firing).

## The tag is not in the page source

| Check | Why |
|---|---|
| The layout renders both the `Header` and `Footer` areas | Add-ons and scripts registered in code print there.[^1] A redesign often drops the one that looked empty |
| The page uses that layout | A campaign page with a layout of its own has its own head and footer |
| The page's controller inherits from a CMS base class | Otherwise scripts registered in code are not added by themselves[^1] |
| You are logged out | A mode check in the layout hides the tag from editors on purpose, and Optimizely's Google Analytics add-on can exclude whole roles[^3] |

[Add scripts and tags](doc:optimizely-cms/setup/add-scripts) shows the correct code for each.

## The tag is there but does not run

Open the browser console. If it reports a Content-Security-Policy violation, the site has a policy and the script has no nonce. Add-ons are affected as well as your own tags.[^2] The fix is in [the policy section](doc:optimizely-cms/setup/add-scripts#content-security-policy).

## Optimizely Forms submissions

A form normally sends its data in the background to a controller, not to the page itself.[^7] No new page loads, so a page view trigger sees nothing. The Google Analytics add-on's **Track form postings** option does not help either, because it was made for the older XForms.[^3]

Forms raises its own events through a jQuery object called `$$epiforms`.[^4] Bind to them with that object:

```html
<script>
  if (typeof $$epiforms !== 'undefined') {
    $$epiforms(document).ready(function () {
      $$epiforms('.EPiServerForms').on('formsSubmitted', function () {
        window.dataLayer = window.dataLayer || [];
        dataLayer.push({ event: 'form_submitted', form_id: this.id });
      });
    });
  }
</script>
```

In Tag Manager, use a Custom Event trigger named `form_submitted`. The binding follows Optimizely's own example. That the element's `id` identifies the form comes from a developer's code on Optimizely's forum.[^5] We have not run the sample against a live site.

If the event never arrives:

- **The script is too early.** It has to come after the `Header` area in the layout. If you register it as a client resource, declare that it depends on the Forms scripts `FormsjQuery` and `EPiServerFormsPrerequisite`.[^4] Because of the `typeof` check, a script that runs too soon fails without an error.
- **You listened for the wrong thing.** Step changes in a multi-step form are `formsNavigationNextStep` and `formsNavigationPrevStep`. A failed submission is `formsSubmittedError`.[^4] Test a multi-step form to the end and count how often `formsSubmitted` arrives, since the documentation does not say.
- **The form is on a headless site.** This version of Forms works only on sites rendered with MVC. Decoupled front ends use a separate product, Headless Optimizely Forms.[^8]

Do not push the event's `formData` into the data layer. It holds everything the visitor typed.[^4]

### Count the thank-you page instead

If the form's **Display page after submission** field points to a thank-you page, a page view trigger there is simpler, and it does not depend on a script finishing before the redirect. Several forms can share one page. The address carries `FormGuid`, which tells you which form it was, and `FormSubmissionId`, which is unique to each submission.[^6] Use the second one to avoid counting a reload.

For numbers that must match the stored submissions, have a developer handle `FormsSubmissionFinalized` on the server.[^4]

## Visitor group events are missing

The Google Analytics add-on sends them only for groups that have **Statistics** ticked, and only if **Track visitor groups** is on.[^3] See [the add-on's settings](doc:optimizely-cms/with/google-analytics#what-the-standard-mode-does).

## Events arrive with another visitor's values

A cached page is being shared. If a response is marked `public`, Optimizely's CDN stores it,[^9] along with any customer ID or cart total printed into the data layer. Print only facts about the page. Fetch anything about the visitor from the browser, or [keep that page out of the cache](doc:optimizely-cms/troubleshoot/slow-loading#pages-are-built-again-for-every-visitor).

## Events arrive twice

Look for a tag in the layout as well as in the add-on: [two tags on one page](doc:optimizely-cms/with/google-analytics#two-tags-on-one-page). For store events that repeat on every page, check the second argument of [`AddAnalyticsCustom`](doc:optimizely-cms/with/google-analytics#commerce-events-need-code).
