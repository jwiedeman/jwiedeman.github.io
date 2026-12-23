---
title: Remove a user
summary: In Campaign Manager open Account settings, then Manage access, click the trash icon next to the person and confirm; replace a billing admin first, and reconnect any Conversions API token they created.
status: proven
checked: 2026-12-22
sources:
  - url: https://www.linkedin.com/help/lms/answer/a496076
    quotes:
      - "You must be an account manager to remove another user from an ad account."
      - "To remove yourself or another member from an ad account"
      - "Trash icon to the right of the your name, or the person you'd like to remove."
      - "you can search for others in the search bar above the user list"
      - "Click Remove to confirm."
      - "To remove a billing admin, you'll need to add another billing admin first."
  - url: https://www.linkedin.com/help/lms/answer/a417905
    quotes:
      - "If your ad account has been claimed or added to Business Manager, user access must be managed through Business Manager instead."
  - url: https://www.linkedin.com/help/lms/answer/a489395
    quotes:
      - "you'll also need to reauthenticate your token if the LinkedIn member who authenticated the integration leaves your organization"
  - url: https://www.linkedin.com/help/lms/answer/a420002
    quotes:
      - "one for managing Business Manager itself and another for managing individual ad accounts and Pages"
  - url: https://www.linkedin.com/help/lms/answer/5751
    quotes:
      - "Manage user access for account ✓ ✓ Edit account details ✓ ✓"
order: 4
---

You must be an Account manager[^1] or the Billing admin[^5] to remove someone else. People can remove themselves.[^1]

1. Open [[fact:linkedin-ads#access_path]].
2. Find the person, using the search bar if the list is long.
3. Click the trash icon next to their name.
4. Click **Remove**.[^1]

## Things that block it

- **They are the billing admin.** Make someone else billing admin first.[^1] That puts the account [on hold](doc:linkedin-ads/admin/roles#change-the-billing-admin) until a new card is entered, so plan it.
- **The account is in Business Manager.** Remove them there.[^2]

## Also check

- **Conversions API tokens.** LinkedIn says a token must be authenticated again, by someone still in your organization, when the person who authorized it leaves.[^3] Do this before you remove them, or conversions may stop without anyone noticing.
- **Their role on the company Page**, which is separate from the ad account.[^4]
