---
title: Events not firing
summary: "Missing events usually come from an unpublished change, a page swap that never reloads the tag, or form code that runs in a different place than expected."
status: proven
checked: 2026-12-22
sources:
  - url: https://www.site123.com/support/7210798-publish-the-website
    quotes:
      - "updates saved in the Editor will not appear online until you do so"
  - url: https://www.site123.com/support/3082026-can-i-add-plugins-with-the-free-package
    quotes:
      - "it does not support the ability to connect external plugins or use custom code"
  - url: https://www.site123.com/support/7168957-add-plugins-or-custom-code
    quotes:
      - "Set Enable to Yes to activate it."
      - "including its HTML wrapper"
  - url: https://cdn-cms-s-8-4.f-static.net/versions/2/system_mini/js/minimize_scripts.js
    quotes:
      - "if ( $('#onepage').val() !== '0' && $('#onepage').val() !== '3') return;if ( that.pjaxSupported != '1' ) return;"
      - "elements: '.s123-fast-page-load',selectors: ['.s123-js-pjax','#s123PjaxMainContainer','#top-menu'"
      - "$('.breadcrumb-wrap .breadcrumb.container').find('a').addClass('s123-fast-page-load')"
      - "document.dispatchEvent(new CustomEvent('s123.pjax.complete', { bubbles: true }));"
      - "url: \"/versions/2/include/contactEmailO.php\""
      - "$form.find('.conv-code-container').html($convCode.text());"
  - url: https://cdn-cms-s-8-4.f-static.net/versions/2/system_mini/js/minimize_p4.js
    quotes:
      - "window.history.pushState({url:state.href,title:state.options.title"
  - url: https://www.site123.com/support/3070348-edit-the-contact-page
    quotes:
      - "Scripts and Codes\nAdd tracking scripts or custom code that runs on submission (if available)."
      - "show a thank-you message or redirect to a page/link"
  - url: https://www.site123.com/support/6439423-edit-the-custom-form-builder-page
    quotes:
      - "add custom Scripts and Codes"
  - url: https://www.site123.com/support/1118721-edit-the-website-header
    quotes:
      - "Optional script code on submission"
  - url: https://cdn-cms-s-8-4.f-static.net/versions/2/system_mini/js/minimize_p2.js
    quotes:
      - "if ( clickAction == 'thankYouMessage' || clickAction == '' )"
      - "<iframe src=\"/versions/2/include/contactSentO.php?w="
      - "else {if ( dataObj.conv_code.length > 0 ) {var $convCode = $('<div>' + dataObj.conv_code + '</div>');$convCodeContainer.html($convCode.text());}"
      - "window.open(dataObj.action.url,'_self')"
  - url: https://www.site123.com/support/2414251-set-currency-and-payment-methods
    quotes:
      - "Enter codes that will run upon order submission"
      - "In the Settings menu, click on Payment Methods"
  - url: https://www.site123.com/support/2110310-edit-the-website-cookie-consent
    quotes:
      - "if you want to prevent non-essential cookies from being set until the visitor officially grants consent"
      - "Toggle this option ON if you only want the banner to appear in specific regions"
  - url: https://www.site123.com/support/5479485-set-up-webhooks
    quotes:
      - "Click the Add a new Webhook button."
      - "select the trigger event, such as Order Created or Form Submitted"
order: 2
---

Start with the simple causes. The site has to be published after the change.[^1] The code has to be set to **Enable: Yes** and pasted with its `<script>` tags.[^3] According to SITE123's help center, the free package runs neither plugins nor custom code,[^2] though its app market [says otherwise for some plugins](doc:site123/setup/add-scripts#plans). For the Google Analytics plugin, also check that you [chose the right one](doc:site123/with/google-analytics).

SITE123 does not document how its pages behave, so parts of this page come from reading the scripts it serves to classic sites, on December 22, 2026. They can change without notice.

## Only the first page is counted

Depending on the site's settings, SITE123 follows some links by fetching the next page in the background and replacing the main content and the menus. Its script picks the links by a class named `s123-fast-page-load`, which it adds to breadcrumbs, for example.[^4] The page does not reload, so a tag that fires on page load misses those views. Other links load a page as usual.

To check your site, open the browser console on the live site and run this:

```javascript
[document.querySelector('#onepage')?.value, document.querySelector('#pjaxSupported')?.value]
```

If the first value is `0` or `3` and the second is `1`, page swapping is on.[^4]

Each swap adds a browser history entry[^5] and then fires an event named `s123.pjax.complete` on the document.[^4] In Google Tag Manager, use a History Change trigger. In your own code, listen for the event:

```javascript
document.addEventListener('s123.pjax.complete', function () {
  // send your page view here
});
```

GA4 can do this [without extra code](doc:site123/with/google-analytics#keep-history-based-page-views-on).

## Clicks stop being tracked after the first page

The same swap removes the elements your listeners were attached to. Attach one listener to the document, which survives:

```javascript
document.addEventListener('click', function (e) {
  var link = e.target.closest('a[href^="tel:"]');
  if (link && typeof gtag === 'function') gtag('event', 'phone_click');
});
```

Match on something stable, such as the link's address. SITE123 does not document its class names. The sample sends a GA4 event and needs the Google tag on the page. We have not run it on a live SITE123 site.

## Form events are missing

Do not wait for a thank-you page. Forms are sent in the background, and the address stays the same unless you set a redirect.[^9] SITE123 has a script field for each form instead:

- the contact page, under **Advanced Settings > Scripts and Codes**[^6]
- the custom form builder, under its after-submit actions[^7]
- the email form in the header[^8]

For the contact page and custom forms, the after-submit action decides what happens to that code.[^9]

| After submit | What SITE123's script does |
|---|---|
| Redirect to a page or link | Puts your code into the current page, then leaves for the new address |
| Thank-you message | Opens a popup with a separate small page in an `iframe`. Your code is not put into the current page |

So with a thank-you message, a script that calls `gtag()`, `fbq()` or `dataLayer.push()` cannot count on finding them, because an `iframe` does not share the page's variables. A redirect to a thank-you page on your own site is easier to measure: trigger on that page's address. The header's email form differs. It puts the code into the current page in both cases.[^4]

## Order events are missing

Store tracking code has its own field. In the dashboard, go to **Settings > Payment Methods** and use **Conversion Code > Tracking Scripts**. It runs when an order is submitted.[^10] If you accept offline payment methods, expect it to count orders, not payments.

## Events are missing only for some visitors

If the cookie banner is on, look at **Disallow cookies**, which holds back non-essential cookies until the visitor agrees, and at the country setting, which shows the banner only in some regions.[^11] SITE123 does not say whether the option also stops plugins and custom code. Open a private window, leave the banner alone and watch the network requests to find out. [Ad blockers](doc:concepts/tracking/ad-blocker-impact) cause the same symptom.

## Confirm orders and forms with a webhook

SITE123 can report an order or a form entry to another system without using the visitor's browser. In the dashboard, go to **Settings > Webhooks**, click **Add a new Webhook**, enter the address and choose a topic such as **Order Created** or **Form Submitted**.[^12] Compare that count with your analytics to see how much the browser loses.
