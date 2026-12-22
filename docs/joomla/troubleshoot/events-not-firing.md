---
title: Events not firing
summary: "Tracking faults that come from Joomla itself: cached pages, contact forms that redirect, hidden email links and security headers."
status: proven
checked: 2026-12-22
sources:
  - url: https://github.com/joomla/joomla-cms/blob/6.2.2/plugins/system/cache/src/Extension/Cache.php
    quotes:
      - 'Returns a cached page if the current URL exists in the cache.'
      - 'There is no currently logged in user'
      - 'Closes the application.'
  - url: https://github.com/joomla/joomla-cms/blob/6.2.2/components/com_contact/src/Controller/ContactController.php
    quotes:
      - 'Redirect if it is set in the parameters, otherwise redirect back to where we came from'
      - '$this->setRedirect($contact->params->get(''redirect''), $msg);'
      - 'if ($sent) {'
  - url: https://github.com/joomla/joomla-cms/blob/6.2.2/administrator/language/en-GB/com_contact.ini
    quotes:
      - 'COM_CONTACT_FIELD_CONFIG_REDIRECT_LABEL="Contact Redirect URL"'
  - url: https://github.com/joomla/joomla-cms/blob/6.2.2/components/com_contact/tmpl/contact/default_form.php
    quotes:
      - '<form id="contact-form"'
  - url: https://github.com/joomla/joomla-cms/blob/6.2.2/media_source/system/js/messages.es6.js
    quotes:
      - 'document.createElement(''joomla-alert'')'
      - 'messagesBox.setAttribute(''type'', alertClass);'
  - url: https://github.com/joomla/joomla-cms/blob/6.2.2/libraries/src/HTML/Helpers/Email.php
    quotes:
      - 'return ''<joomla-hidden-mail '''
  - url: https://github.com/joomla/joomla-cms/blob/6.2.2/media_source/system/js/joomla-hidden-mail.w-c.es6.js
    quotes:
      - 'this.newElement = document.createElement(''a'');'
      - 'this.appendChild(this.newElement);'
  - url: https://github.com/joomla/joomla-cms/blob/6.2.2/administrator/language/en-GB/plg_content_emailcloak.ini
    quotes:
      - 'Cloaks all email addresses in content from spambots using JavaScript.'
      - 'PLG_CONTENT_EMAILCLOAK="Content - Email Cloaking"'
  - url: https://github.com/joomla/joomla-cms/blob/6.2.2/installation/sql/mysql/base.sql
    quotes:
      - '''plg_content_emailcloak'', ''plugin'', ''emailcloak'', ''content'', 0, 1, 1'
      - '''plg_system_httpheaders'', ''plugin'', ''httpheaders'', ''system'', 0, 1, 1'
  - url: https://github.com/joomla/joomla-cms/blob/6.2.2/plugins/system/httpheaders/src/Extension/Httpheaders.php
    quotes:
      - '$this->params->get(''coop'', ''same-origin'')'
      - '$staticHeaderConfiguration[''cross-origin-opener-policy#both''] = $coop;'
  - url: https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Cross-Origin-Opener-Policy
    quotes:
      - 'When opened in a new BCG, any references between the new document and its opener are severed'
      - 'A document with same-origin will always open a document with unsafe-none in a new BCG.'
      - 'documents with unsafe-none will always open documents with any other value into a new BCG'
      - 'it allows the opening of documents using Window.open() in the same BCG if they have a COOP value of unsafe-none'
  - url: https://github.com/joomla/joomla-cms/pull/49026
    quotes:
      - 'so every guest gets the same nonce until the cache expires'
      - 'Nexory wants to merge 1 commit into'
order: 2
---

Work through [Events not firing](doc:concepts/tracking/events-not-firing) for causes that any site can have. The ones below are particular to Joomla and were checked in the code of 6.2.2.

## Find out whether the tag is on the page

Open the page in a private window and view the source. Logged-in users skip the page cache,[^1] so what you see while logged in is not what visitors get.

| You see | Likely cause |
|---|---|
| Tag missing when logged out, present when logged in | An old stored page. [Clear the cache](doc:joomla/troubleshoot/slow-loading#clear-it-after-a-change) |
| Tag missing for everyone | The [text filter removed it](doc:joomla/setup/add-scripts#custom-module), or the module is not assigned to this page |
| Tag gone after changing the template | It was in the old template's files or module position |
| Tag present, wrong values | See the next section |

## Values that belong to someone else

When the page cache has a copy, Joomla sends it and stops.[^1] Later plugin events do not run and the template is not read. Anything PHP wrote into the data layer, such as a user ID, a cart or a timestamp, is whatever the first visitor's page contained.

Keep PHP values to facts about the page, such as its category or language. Read visitor values in the browser, or exclude those pages in the plugin.

## Contact form conversions

Joomla's own contact form posts to the server and then redirects. By default it comes back to the same contact page,[^2] so there is no thank-you address to match, and a click on the button also counts failed attempts.

The clean fix is **Contact Redirect URL** in the contact's form settings.[^3] Point it at a thank-you page and trigger the event there. Failed validation never reaches it. It counts accepted forms, not delivered mail, because Joomla redirects whether or not the email was sent.[^2]

If you cannot add a page, use the success message. It is drawn by script as a `joomla-alert` element with `type="success"`,[^5] so use a trigger that also notices elements added after the page loads, with the selector `joomla-alert[type="success"]`. Login and other actions can show the same kind of message, so limit the trigger to the contact page. The form's ID is `contact-form`.[^4]

## Email link clicks

An email address in an article is not a link in the page source. The plugin **Content - Email Cloaking**[^8] is on by default[^9] and puts a `joomla-hidden-mail` element in its place.[^6] A script then builds the `mailto:` link inside it.[^7]

A listener attached directly to `a[href^="mailto:"]` at load can run before those links exist. Listen on the document instead:

```js
document.addEventListener('click', function (e) {
  var a = e.target.closest('a[href^="mailto:"]');
  if (a) console.log('email click');
});
```

## Popups and preview tools lose their connection

The plugin **System - HTTP Headers** is on in a new site[^9] and sends `Cross-Origin-Opener-Policy: same-origin` unless told otherwise.[^10] Browsers then cut the link between your page and any window from another site that opened it, or that it opens.[^11] Payment or login popups that report back to the page can fail without an error message.

Tag debuggers that open your site in a second window may depend on the same link. We found no statement from Google that this header breaks Tag Assistant, so treat it as a test: set **Cross-Origin-Opener-Policy** to Disabled in the plugin, clear the cache and try again. If that was the cause, `same-origin-allow-popups` helps popups your page opens, not a debugger that opened your page.[^11]

## Content Security Policy

If the same plugin enforces a policy, the browser console names each blocked script. [Add scripts and tags](doc:joomla/setup/add-scripts#caching-and-security-headers) lists what to allow.

Do not rely on the plugin's nonce while the page cache is on. The nonce is stored with the page, so every logged-out visitor gets the same one until the copy expires. A [fix](https://github.com/joomla/joomla-cms/pull/49026) has been proposed but was not merged as of December 22, 2026.[^12] The header and the page still match, so tags should keep working, but the policy protects less than it seems to.
