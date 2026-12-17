---
title: Remove a user
summary: In Campaign Manager open Account settings, then Manage access, click the trash icon next to the person and confirm; a billing admin can only be removed after another is added.
status: reviewed
checked: 2026-12-16
sources:
  - https://www.linkedin.com/help/lms/answer/a496076
  - https://www.linkedin.com/help/lms/answer/a420002
order: 4
---

Only an Account manager can remove someone else. Anyone can remove themselves.

1. Open [[fact:linkedin-ads#access_path]].
2. Find the person, using the search box if the list is long.
3. Click the trash icon next to their name.
4. Click **Remove**.

## Things that block it

- **They are the billing admin.** Every account needs one. Make someone else billing admin first.
- **The account is in Business Manager.** Remove them there, from the ad account or from Business Manager entirely.

## Also check

- Their roles on the company **Page**, which are separate from the ad account.
- Any developer app they authorized for the Conversions API. Its token was issued in their name; see [Conversions API](doc:linkedin-ads/setup/server-side#before-you-send). Whether removing the user stops that token was not stated in the sources we read, so re-authorize the integration with a remaining user.
