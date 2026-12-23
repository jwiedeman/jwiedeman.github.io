---
title: Remove a user
summary: In User Management tick the person, click Delete and confirm; Admins can remove anyone except the Owner, whom only Outbrain or the Owner can replace.
status: proven
checked: 2026-12-22
sources:
  - url: https://www.outbrain.com/help/advertisers/user-roles/
    quotes:
      - "Only users with the Owner or Admin roles can access the User Management tab."
      - "Simply check the box corresponding to the user you would like to remove, and click the \"Delete\" button."
      - "The removed user will receive an email notification following their removal."
      - "status (active, pending, or disabled), and the date they were added to the account"
      - "except for removing/changing the Owner"
      - "please contact your dedicated Account Manager or your DIY Success Team and they will assign the Owner of your choice"
  - url: https://www.outbrain.com/help/advertisers/amplify-api/
    quotes:
      - "Tokens are valid for 30 days"
      - "generating a new token does not invalidate older ones"
  - url: https://www.outbrain.com/help/advertisers/outbrain-pixel-gtm/
    quotes:
      - "by directly connecting your GTM account with the Amplify dashboard"
order: 4
---

1. Open **User Management** as an Owner or Admin.
2. Tick the box beside the person.
3. Click **Delete** and confirm.[^1]

The person gets an email saying they were removed. The same grid shows each user's status and the date they were added, so it also serves as a list of who still has access.[^1]

## When the Owner leaves

An Admin cannot remove or replace the Owner. Ask your Outbrain account manager or its customer success team to assign a new one.[^1] It is easier if the Owner hands over before leaving, since they can make the change themselves.

## Access that is not in the grid

- **API tokens.** An Amplify API token lasts 30 days, and making a new one does not cancel the old ones.[^2] Outbrain does not say whether removing the user ends their tokens, so ask if the person had API access.
- **Google Tag Manager.** Amplify can be [connected to a container](doc:outbrain/setup/install#google-tag-manager) through someone's Google account.[^3] Check that person's access in Tag Manager too.
