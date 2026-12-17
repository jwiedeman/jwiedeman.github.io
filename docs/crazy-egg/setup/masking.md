---
title: Masking
summary: Crazy Egg never records keystrokes and masks text inputs and editable content by default; mask other elements by CSS selector or by clicking them, and skip or stop recording on whole pages.
status: reviewed
checked: 2026-12-16
sources:
  - https://support.crazyegg.com/knowledge-base/video-recordings-keystrokes/
  - https://support.crazyegg.com/knowledge-base/automatically-masked-elements/
  - https://support.crazyegg.com/knowledge-base/video-recordings-masking-elements/
  - https://support.crazyegg.com/knowledge-base/masking-elements-using-css-selectors/
  - https://support.crazyegg.com/knowledge-base/masking-elements-without-any-code/
  - https://support.crazyegg.com/knowledge-base/page-masking/
  - https://support.crazyegg.com/knowledge-base/crazy-egg-privacy-data-practices/
order: 3
---

Masking runs in the visitor's browser, so masked content is never sent to Crazy Egg. Masked elements appear in recordings as grey boxes. Only Owners and Managers can change masking, in [[fact:crazy-egg#recordings_settings_path]].

## Masked by default

- Keystrokes. Crazy Egg does not record typed characters anywhere.
- `<input>` with no type or with type `text`, `password`, `email`, `number`, `tel` or `range`.
- `<textarea>`.
- Elements with `contenteditable`.
- Slider and dial controls.

Checkboxes and radio buttons are **not** masked, so choices such as health conditions or consent options show in replays. The full current list is under **Recordings → Settings** in the app.

Everything else on the page, including names, addresses and account numbers printed as text, is recorded unless you mask it. Crazy Egg's documentation names no HTML attribute or class for masking; you mask by selector in the app.

## Mask an element

On **Customize Recordings**, scroll to **Mask Elements**:

- **By clicking**: enter a page URL, click the element in the preview, and save the selector Crazy Egg generates. This does not work for pages behind a login.
- **By CSS selector**: click **Add Element**, type a selector such as `.account-summary`, and add a note. Changes save automatically. Use this for logged-in pages.

## Mask a whole page

Page masking works on URLs, including pages behind a login. Either **skip** the page, so recording pauses there and resumes on the next page, or **stop** recording when the visitor reaches it.

## Not covered by masking

Heatmap reports and A/B tests store page views and clicks against a random visitor ID; Crazy Egg says they collect no other personal data. Visitor IP addresses are stored with the last part set to 0. Values you pass to [`CE2.identify`](doc:crazy-egg/setup/recordings#tag-a-recording-with-your-user-id) are stored as sent.
