---
title: Events not firing
summary: On Tilda, missing events usually come from the plan, pages that were not republished, the cookie block, or a tag that Tilda's own events never reach.
status: proven
checked: 2026-12-22
sources:
  - url: https://help.tilda.cc/html
    quotes:
      - "In editing and preview modes, the code will appear as text only. To make it operational, publish the page."
  - url: https://tilda.cc/en/answers/a/nonpayment-en/
    quotes:
      - "Google Analytics and Yandex Metrica will be disabled"
      - "the website Head and/or page Head, the HTML element code in Zero Block, it will be disabled"
  - url: https://help.tilda.cc/statistic/google-analytics
    quotes:
      - "select the \"Enable gtag.js\" checkbox"
      - "Republish all pages after setting up tracking for your website. The website will start collecting stats several hours after you have set up the counter."
  - url: https://help.tilda.cc/cookies-consent
    quotes:
      - "As long as the visitor hasn't made a decision or disabled the analytics cookie, Google Analytics and Yandex.Metrica code won't pass data over to the analytics systems."
      - "The entire Google Tag Manager container is related to analytics cookies. Refusal to use this type of cookie will affect the entire GTM code."
      - "Setting and managing cookies is only available for connections that have been activated through Site Settings"
      - "If you use these blocks, the visitor will only be notified about the use of cookies, but they won't be able to customize or disable them."
      - "Tilda's internal statistics will record the visit anyway, without using a cookie."
      - "UTM tags will not be sent along with form data when the visitor navigates to another page"
  - url: https://help.tilda.cc/website-speed
    quotes:
      - "by default, we connect these counters 2 seconds after the page loads"
      - "You can make sure that this setting is not disabled in the Site Settings → Analytics."
  - url: https://help.tilda.cc/statistics-goal
    quotes:
      - "Make sure that you have added a counter in the Site Settings as it is pre-configured to submit the goal data."
      - "Select the \"Send data to analytics systems when button is clicked\" box in the Settings panel of the block."
      - "Form completion and submission data is sent to the analytics system automatically."
  - url: https://static.tildacdn.com/js/tilda-events-1.0.min.js
    quotes:
      - 'if(window.gtagTrackerID&&"gtag"===window.mainTracker)'
      - 'window.dataLayer.push({event:"pageView",eventAction:e,title:t,referer:r})'
      - 'r.event="addToCart"'
      - 'r.event="removeFromCart"'
      - 'r.event="viewProduct"'
      - 'r.event="purchase"'
  - url: https://static.tildacdn.com/js/tilda-forms-1.0.min.js
    quotes:
      - 'window.dataLayer&&window.dataLayer.push({event:"submit_"+formId})'
      - 't_triggerEvent(form,"tildaform:aftersuccess")'
      - 'if(objData&&objData.next&&objData.next.type)return window.tildaForm.payment(form,objData.next),!1'
  - url: https://help.tilda.cc/tips/javascript
    quotes:
      - "document.querySelectorAll('.js-form-proccess')"
      - "form.addEventListener('tildaform:aftersuccess', function () {"
order: 2
---

Test on the published page in a private window. In the editor and in preview, embedded code is only text.[^1]

## Nothing arrives at all

- **The plan.** On the Free plan, Google Analytics and all custom code are switched off.[^2] This also happens when a site drops from a paid plan to Free.
- **Pages not republished.** A new ID reaches a page only when that page is published again. Tilda adds that the first data can take several hours.[^3]
- **The cookie block.** With block T972, Google Analytics sends nothing until the visitor agrees. Tag Manager counts as analytics as a whole, so a refusal stops every tag in the container, including advertising tags.[^4] Blocks T657, T886 and T887 only show a notice and hold nothing back.[^4]
- **The delay.** Tilda starts its built-in counters 2 seconds after the page loads.[^5] Visits shorter than that can be missed. The setting is under **Site Settings → Analytics**. Turning it off catches more visits but slows the page.

Tilda's own statistics record visits even without consent.[^4] So if Tilda shows more visits than Google Analytics, that alone is not a fault.

## Page views arrive, but forms and buttons do not

Tilda passes its form, button and shop events to Google Analytics only if the ID is in the **Site Settings → Analytics** field[^6] and gtag.js is enabled in that field's settings.[^3][^7] If you pasted Google's snippet into the head, page views work and these events never come. Move the ID to the field and remove the snippet.

Forms are reported automatically. Buttons and pop-ups need a checkbox in the block's **Settings** panel.[^6] In GA4 they do not look like normal events. See [how they arrive](doc:tilda/with/google-analytics#forms-buttons-and-pop-ups).

## Read Tilda's events in Tag Manager

Tilda also writes its events to the data layer. It does not document this. We read the names in the scripts that published pages load, on the date above, and did not test them in a live container.

| Action | `event` value |
|---|---|
| Form accepted | `submit_form31751802`, with your form's number[^8] |
| Form, button or pop-up without a price | `pageView`, with the address in `eventAction`[^7] |
| Product viewed | `viewProduct`[^7] |
| Added to or removed from cart | `addToCart`, `removeFromCart`[^7] |
| Order placed | `purchase`[^7] |

To catch every form, use a Custom Event trigger with the regular expression `^submit_form`. Copy the other names exactly, including the capital V in `pageView`. The shop events are not named as in GA4, so a tag that waits for `add_to_cart` will not fire. Give each one its own trigger.

`submit_…` and `purchase` are sent when Tilda accepts the form, before the payment step opens.[^8] They do not prove that an order was paid. A cart order sends both, so a trigger for every form counts orders as leads too.

## Run your own code after a form is sent

A listener for the browser's `submit` event also counts attempts that Tilda rejects, such as a wrong phone number. Listen for `tildaform:aftersuccess` instead, as Tilda's samples do:[^9]

```html
<script>
  function watchForms() {
    document.querySelectorAll('.js-form-proccess').forEach(function (form) {
      form.addEventListener('tildaform:aftersuccess', function () {
        window.dataLayer = window.dataLayer || [];
        window.dataLayer.push({ event: 'generate_lead', form_id: form.id });
      });
    });
  }
  if (document.readyState !== 'loading') watchForms();
  else document.addEventListener('DOMContentLoaded', watchForms);
</script>
```

The class name really is spelled `proccess`. We have not run this sample on a Tilda site. Do not use it next to a `submit_…` trigger, or each lead counts twice. It also runs for cart orders, because the cart is a form.

## Leads arrive without a campaign

If the visitor has not allowed analytics cookies, Tilda attaches UTM tags only when the form is on the page they landed on. After a click to another page the tags are gone.[^4] Put a form on the landing page itself.
