---
title: Add a user
summary: An Admin opens Access and security, clicks the plus button, enters an email address, picks an access level and sends the invitation. Access starts when the person accepts.
status: proven
checked: 2026-12-23
sources:
  - url: https://support.google.com/google-ads/answer/6372672
    quotes:
      - "Go to Access and security within the Admin menu"
      - "Select the plus button"
      - "Enter the email address for your invitee and you can choose the access level."
      - "Select Send invitation."
      - "the user you invite must have a Google Account or create one"
      - "After the user accepts your email invitation, you'll receive a notification in your account. If you need to revoke your invitation, click Revoke in the Actions column."
      - "Place your cursor over a user's access level in the Access level column, then click the arrow that appears to select a new access level for the user."
      - "you'll be able to accept and access Google Ads with either that alternate email address, or the primary email address"
  - url: https://support.google.com/google-ads/answer/9978556
    quotes:
      - "Can give account access, change access levels, and cancel invitations from other users"
      - "Can grant email-only access ✔ ✔ ✔"
  - url: https://support.google.com/google-ads/answer/16891189
    quotes:
      - "Sensitive actions like adding a new user, removing an existing user, or changing user roles will require approval from a second administrator to complete."
      - "Multi-party approval is only applicable for accounts with more than 3 administrators."
      - "Account administrators have 20 days to approve or reject a request before it expires."
      - "Read-only roles and API users are exempt from this approval process."
      - "In the Pending invitations menu, select Review request."
  - url: https://developers.google.com/ads/blog/posts/2026/06/multi-party-approvals-in-google-ads-api
    quotes:
      - "Once the pending review receives approval from a second account administrator, the CustomerUserAccessInvitation will be created and the invited user will receive their email."
  - url: https://support.google.com/google-ads/answer/9977851
    quotes:
      - "Invite users with Standard, Read only, or Email only access levels"
      - "Invite users with Administrative access"
  - url: https://support.google.com/google-ads/answer/12864084
    quotes:
      - "enables you to control which email domains can be added to your Google Ads account"
      - "At the top of the page, select the Security tab."
      - "Select Allowed domains to expand the panel."
      - "only users with admin access can add allowed email domains to accounts"
  - url: https://developers.google.com/ads/blog/posts/2026/11/upcoming-changes-to-multi-party
    quotes:
      - "Earlier this year, the Google Ads API started requiring multi-party approvals (MPA) when performing sensitive API actions."
      - "Starting the week of December 7, 2026"
      - "will defer the creation of the access invitation resource until the multi-party approval request is approved. The resource_name field is not populated in such cases."
order: 3
---

1. Open [[fact:google-ads#access_path]].[^1] You must be an Admin to give anyone more than Email only access.[^2]
2. Click the plus button.
3. Enter the person's email address. They need a Google Account, or must create one.
4. Choose an [access level](doc:google-ads/admin/roles): Standard to run campaigns, Read only to look.
5. Click **Send invitation**.[^1]

Access starts when the person accepts the emailed invitation, not when you send it. You get a notification when they do. To withdraw an invitation, click **Revoke** in the **Actions** column.[^1]

## When a second Admin has to approve

If the account has [[fact:google-ads#mpa_admin_threshold]], another administrator must approve the new user, under **Pending invitations** on the same screen. Google says read-only roles are exempt. A request nobody answers expires after 20 days.[^3]

For invitations made through the API, the email goes out only after that approval.[^4] If someone says they never got the email, look for a pending request first. More in [multi-party approval](doc:google-ads/admin/roles#multi-party-approval).

### An invitation email never arrived

Check the account's invitation status before sending another invitation.

| What you find | Next step |
|---|---|
| An administrator still needs to approve | Ask a second administrator to review the pending request.[^3] |
| The request expired | Confirm the person still needs access and start a new request.[^3] |
| The invitation is available but the person sees no account | Check which Google Account they used to accept it.[^1] |

If the account has exactly three administrators, see [why the published thresholds differ](doc:google-ads/admin/roles#exactly-three-administrators) before ruling out an approval delay.

## Change someone's access level

On the same screen, point at the person's level in the **Access level** column, click the arrow and choose a new level.[^1] The same approval rule applies.[^3]

## Agencies

Link the agency's [manager account](doc:google-ads/admin/account-structure#manager-accounts) rather than adding each of its staff, so that their people come and go on their side. Know what that allows: Admins of a linked manager can themselves invite Standard, Read only and Email only users to your account, and if the manager owns the account, Admins too.[^5]

## If it does not work

- **You cannot invite someone at the level you want.** Only an Admin can give Read only access or higher.[^2]
- **The address is refused.** The account may allow only certain email domains. An Admin can change the list on the **Security** tab of the same screen, under **Allowed domains**.[^6]
- **You are asked for a passkey, or told to use a business address.** Google can require either before it lets you change users. See [passkeys and business addresses](doc:google-ads/admin/roles#passkeys-and-business-addresses).
- **The person sees nothing.** They have not accepted yet, or are signed in to a different Google Account. An invitation sent to an alternate address on their Google Account works with that address or the primary one.[^1]
- **The script that adds users stopped working.** The API now asks for a second Admin's approval too. Google announced that from the week of December 7, 2026, a call that needs approval creates no invitation, and leaves `resource_name` empty, until the approval is given.[^7]
