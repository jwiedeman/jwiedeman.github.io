---
title: Masking
summary: Crazy Egg masks typed text, text inputs and editable content by default, but not text printed on the page; mask other elements by clicking them or by CSS selector, and skip or stop recording on whole pages.
status: proven
checked: 2026-12-22
sources:
  - url: https://support.crazyegg.com/knowledge-base/video-recordings-keystrokes/
    quotes:
      - "We do not track keystrokes."
      - "When visitors type in an input field, we mask the typed characters."
  - url: https://support.crazyegg.com/knowledge-base/automatically-masked-elements/
    quotes:
      - "All text field inputs except for checkboxes and radio buttons"
      - "‘input:not([type])’"
      - "‘input[type=password]’"
      - "‘input[type=email]’"
      - "‘input[type=number]’"
      - "‘input[type=tel]’"
      - "‘input[type=range]’"
      - "‘textarea’, ‘[contenteditable=true]’"
      - "To see a complete list of automatically masked elements, log into your Crazy Egg account and go to Recordings – Settings."
  - url: https://support.crazyegg.com/knowledge-base/video-recordings-masking-elements/
    quotes:
      - "you’ll see a gray box over it which means it’s blocked"
      - "The information is masked before being sent to our servers."
      - "Owners and Managers can select which elements to mask."
      - "Scroll down to the bottom of the page, under the ‘Mask Elements‘ section."
      - "Click Save Masked Element."
  - url: https://support.crazyegg.com/knowledge-base/masking-elements-using-css-selectors/
    quotes:
      - "Click Add Element to create a new exclusion."
      - "We’ll automatically save the changes for you."
  - url: https://support.crazyegg.com/knowledge-base/masking-elements-without-any-code/
    quotes:
      - "For pages that sit behind a login page (or are gated in some manner), you will want to use the Mask Elements with CSS selector option."
  - url: https://support.crazyegg.com/knowledge-base/page-masking/
    quotes:
      - "Skipping pages will resume recording the visitor once they have moved on to another page."
      - "This also works on gated pages and pages behind a login."
  - url: https://www.crazyegg.com/terms
    quotes:
      - "you alone are responsible for configuring the Analysis Services to prevent collection of Personally Identifiable Information"
      - "appearance of Personally Identifiable Information in an unmasked area of a Client Site page"
  - url: https://support.crazyegg.com/knowledge-base/qa-can-i-change-the-recordings-visitor-id-to-an-email-address/
    quotes:
      - "we will apply the email address detected on your website when they complete a survey"
      - "toggle on Automatically Track Email Addresses"
  - url: https://support.crazyegg.com/knowledge-base/how-to-exclude-elements-from-being-tracked/
    quotes:
      - "You can tell Crazy Egg to ignore certain elements with the CSS class -ce-ignore."
      - "our script will not track clicks on it or its contents"
order: 3
---

Masked content is hidden in the visitor's browser before anything is sent, and shows as a gray box in the recording. Crazy Egg says Owners and Managers can change it.[^3] The settings are in [[fact:crazy-egg#recordings_settings_path]].

## Masked by default

Crazy Egg does not track keystrokes.[^1] It masks these elements by itself:[^2]

- `<input>` with no type, or with type `text`, `password`, `email`, `number`, `tel` or `range`
- `<textarea>`
- Anything with `contenteditable`

Checkboxes and radio buttons are **not** masked,[^2] so an answer to a health question can be read in a replay. The complete list is in the app under **Recordings → Settings**.[^2]

Text printed on the page, such as a name, an address or an order total, is not on the list. Crazy Egg's terms make you alone responsible for keeping personal data out, and name unmasked parts of a page as one way it gets in.[^7]

## Mask an element

Open [[fact:crazy-egg#recordings_settings_path]] and scroll down to **Mask Elements**.

- **By clicking:** enter the page's URL, click the element, then click **Save Masked Element**.[^3] Pages behind a login need the other method.[^5]
- **By CSS selector:** click **Add Element**, enter a selector such as `.account-summary` and, if you like, a note. It saves by itself.[^4]

A selector stops matching when a redesign changes the class name, and we found no mention of a warning when that happens. Watch a new recording after each release that touches an account or checkout page.

The class `-ce-ignore` is not a mask. It only stops clicks on an element from being tracked.[^9]

## Leave out a whole page

You can **skip** a URL, so that recording carries on when the visitor moves to another page, or **stop** the recording there. Both work on pages behind a login.[^6]

## Ways personal data still gets in

- [`CE2.identify`](doc:crazy-egg/setup/recordings#tag-a-recording-with-your-user-id) stores whatever you send it.
- **Options → Advanced Tracking → Automatically Track Email Addresses** labels a recording with the email address Crazy Egg detects on your site when the visitor completes a survey.[^8] Leave it off unless your privacy notice covers it.
