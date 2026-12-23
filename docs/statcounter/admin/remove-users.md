---
title: Remove a user
summary: Open the All Users tab and click the trash can beside the person. Then check the email reports, which can go to addresses that have no user account.
status: proven
checked: 2026-12-22
sources:
  - url: https://statcounter.com/support/set-up-multiple-users/
    quotes:
      - "To delete the user, simply click the trash can icon to the right of their record."
      - "To update access for a team member, or to delete a user, select the All Users tab."
  - url: https://statcounter.com/support/configure-your-email-reports/
    quotes:
      - "send a copy of the report to a non-user"
      - "Select Edit next to the report you want to update"
  - url: https://statcounter.com/support/session-replay/
    quotes:
      - "To share recordings with someone who doesn't have a Statcounter account"
      - "you can get a special shareable link using the Share button"
  - url: https://api.statcounter.com/docs/mcp
    quotes:
      - "You can revoke any agent at any time from the Connected AI Agents page. Revocation takes effect immediately."
  - url: https://api.statcounter.com/docs/v3
    quotes:
      - "you will need to set your API password"
order: 4
---

1. Open the **All Users** tab.
2. Click the trash can to the right of the person's record.[^1]

To take away some projects only, click the person's name on the same tab and change their access.

## What deleting the user does not cover

- **Email reports.** Reports can be copied to addresses that are not users.[^2] Open each one with **Edit** and look at the CC and BCC fields.
- **The main login.** If the person knew it, change the password.
- **The API password.** It is separate from the login.[^5] Change it if the person had it, and update your scripts.
- **AI assistants.** Look at the **Connected AI Agents** page and revoke any connection you do not recognize.[^4]
- **Shared recordings.** Session replay has a share link that works without an account.[^3] The guide does not say whether it expires.
