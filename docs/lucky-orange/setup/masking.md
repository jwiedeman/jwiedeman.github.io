---
title: Masking
summary: Lucky Orange always replaces typed input with asterisks and blocks card and social security numbers; add the lo-sensitive class to hide other content, or turn on Scramble Text for the whole site.
status: proven
checked: 2026-12-22
sources:
  - url: https://developers.luckyorange.com/libraries/browser/privacy-tools
    quotes:
      - "The following content is always prevented from being sent as part of a session recording: Credit card numbers Social security numbers Keystrokes (input and textarea)"
      - "Placing one of these classes on an element will scramble any text and blank out any images within that element. lo-sensitive losensitive"
      - "This, however, will not override the above list of content that is always prevented. lo-not-sensitive lonotsensitive"
      - "will affect all nested children of the given element unless a child includes a class that negates the inherited class"
      - "they should not be used as a substitute for properly handling or restricting sensitive data within your application"
  - url: https://help-preview.luckyorange.com/article/290-how-to-use-text-scrambling
    quotes:
      - "if you provide a summary of the form inputs or other personal information, our system could capture, transmit and display this information"
      - "Only Account Owners and Admins can activate text scrambling."
      - "Toggle on the switch to the right of the Scramble Text setting"
      - "automatically scramble all text nodes of the DOM tree before sending that to our system. The scrambling is random and can’t be undone."
      - "the styles and numbers of letters in each word is retained"
      - "may be displayed as \"Qyggn jdh”"
  - url: https://help-preview.luckyorange.com/article/342-what-information-does-lucky-orange-collect-about-my-visitors
    quotes:
      - "you may have a pop-up that confirms someone’s social security number or bank account number"
      - "this feature can’t be disabled regardless of whether the field is sensitive (e.g., credit card number) or non-sensitive (e.g., search)"
      - "URLs visited while on your website UTM parameters in the URL"
      - "Custom user data"
      - "Console logs including errors, warnings and info Images in <img> tags"
  - url: https://help-preview.luckyorange.com/article/341-how-to-adjust-visitor-ip-address-display-and-storage-settings
    quotes:
      - "by default Lucky Orange uses hashing to reassign values to the visitor's IP address"
      - "the IP address won’t be shown in the search results"
      - "Click the toggle to the right of “Display and store visitor IP”"
      - "we recommend speaking to a lawyer"
  - url: https://www.luckyorange.com/legal/terms-of-service
    quotes:
      - "You are not to transmit, or allow transmission of, Customer Data that contains Sensitive Data to Lucky Orange"
      - "payment card data or other financial account information, driver’s license numbers, birthdates, social security numbers, government-issued identifiers, passwords"
      - "data concerning health"
      - "racial or ethnic origin, political opinions, religious or philosophical beliefs"
  - url: https://help-preview.luckyorange.com/article/270-compliance-faq
    quotes:
      - "Lucky Orange is unable to sign and/or accept Business Associate Agreements"
order: 3
---

Text people type is hidden for you. Text your site prints on the page is not, and that is the part you have to deal with.

## Always hidden

- Every keystroke in an `<input>` or `<textarea>`
- Credit card numbers
- Social security numbers

None of these are sent with a recording.[^1] Keystrokes show as asterisks even in harmless fields such as search, and there is no setting to change that.[^3]

The rest of the page is captured, including text, images and console logs.[^3] An order summary that repeats the customer's address is recorded as it stands unless you act.[^2] Do not lean on the number filter either: for a pop-up that shows a social security or bank account number, the help center suggests scrambling the text or adding a class.[^3]

## Hide parts of the page

Add the class `lo-sensitive` (or `losensitive`) to an element. Its text is scrambled and its images are blanked, for it and everything inside it. `lo-not-sensitive` (or `lonotsensitive`) reverses that for a child element, but never reveals the always-hidden items.[^1]

```html
<div class="order-summary lo-sensitive">
  <p>Shipping to 12 Example Street</p>
  <p class="lo-not-sensitive">Estimated delivery: 3 days</p>
</div>
```

Written from the developer guide; not tested against a live site. Watch a recording of the page to be sure. Code copied from a Classic site may use `lo_sensitive`, with an underscore, which is [the old name](doc:lucky-orange/history/timeline#what-changed).

## Scramble the whole site

Account Owners and Admins can open [[fact:lucky-orange#privacy_path]] and switch on **Scramble Text**. All text on the page is then randomized before it is sent, with word lengths and styling kept, so "Thank you" might play back as "Qyggn jdh". It cannot be undone for recordings already made.[^2]

This is the safer choice when personal details appear in many places, because new pages are covered without anyone remembering a class.

## IP addresses

By default the IP address is hashed. You can search for an address you already know, but it is never shown. **Display and store visitor IP** in [[fact:lucky-orange#privacy_path]] changes that; Lucky Orange suggests talking to a lawyer first.[^4]

## What masking does not reach

Lucky Orange also stores page URLs, UTM parameters and any [visitor data you send](doc:lucky-orange/setup/user-id).[^3] The masking documentation speaks only of page content, so keep email addresses and tokens out of URLs. [Personal data in tracking](doc:concepts/consent-and-privacy/pii-exposure) covers how they get there.

## Data you may not send

The terms forbid sending sensitive data at all. Their list includes payment and bank details, birthdates, government ID numbers, passwords, health data, ethnic origin, politics and religion.[^5] Lucky Orange also refuses to sign the business associate agreements that [HIPAA](doc:concepts/compliance/hipaa) calls for.[^6] Leave the script off pages that show such data; the vendor itself says the classes are no substitute for handling it properly.[^1]
