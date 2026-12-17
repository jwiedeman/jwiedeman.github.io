---
title: Remove a user
summary: A Workspace Owner opens the person in Access management and clicks Remove Team Member; with single sign-on, also remove them in your identity provider, because Segment does not deprovision automatically.
status: reviewed
checked: 2026-12-16
sources:
  - https://www.twilio.com/docs/segment/segment-app/iam/membership
  - https://www.twilio.com/docs/segment/guides/usage-and-billing/account-management
  - https://www.twilio.com/docs/segment/connections/find-writekey
  - https://support.twilio.com/hc/en-us/articles/54354526692251-What-Is-the-Security-Impact-of-Publicly-Exposing-Source-Write-Keys
order: 4
---

1. Open [[fact:segment#access_path]] and click the **Users** tab.
2. Search for the person and click them.
3. Click **Remove Team Member** at the top.

They lose access to this workspace at once. Their Segment login still exists and keeps access to any other workspace. Sources and destinations they created stay.

To take someone out of a group but leave them in the workspace, open the **Groups** tab, choose the group, click **Edit User Group**, then **Members**, select them and click **Save**.

## Single sign-on

Segment does not remove people when your identity provider does. Someone who can no longer sign in through your provider cannot open the workspace, but their membership stays until an owner removes it. Remove them in Segment too. If **Require SSO** is off, a person who also set a password can still log in with it.

## Things that outlive the person

- **Write keys they copied.** A departing developer may have the write keys of every source they administered. A key lets anyone send data to that source, though not read data or change settings. Twilio support advises generating a new key if you see unusual activity; the source's **Settings → API Keys** page is where keys live, but we could not confirm the exact steps for replacing one.
- **Public API tokens** they made. Review them under Access Management.
- **The last owner.** Make sure at least one other person is a Workspace Owner first. Deleting a person's own Segment account does not cancel the workspace or its bill.
