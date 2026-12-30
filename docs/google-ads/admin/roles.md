---
title: Roles
summary: Google Ads has five access levels. Give Standard to people who run campaigns, Read only to people who report, and keep Admin for two or three owners.
status: proven
checked: 2026-12-23
sources:
  - url: https://support.google.com/google-ads/answer/9978556
    quotes:
      - "Account Access level Email-only Billing Read-only Standard Admin"
      - "Can receive notification emails and reports ✔ ✔ ✔ ✔"
      - "Can view campaigns and use planning tools ✔ ✔ ✔ Can view billing information ✔ ✔ ✔ ✔ Can edit billing information ✔ ✔ ✔"
      - "Can grant email-only access ✔ ✔ ✔"
      - "Can view users, managers, and product links ✔ ✔ ✔ Can edit and run campaign performance reports ✔ ✔ ✔ Can edit campaigns ✔ ✔ Can add or remove product links ✔"
      - "Can link account to Google Analytics to import conversions ✔ Can give account access, change access levels, and cancel invitations from other users ✔"
      - "Can accept and reject manager account link requests ✔ Can unlink manager accounts ✔ Can review each user's authentication method and last login time ✔"
      - "Can add or edit forms of payments on Payments profile level ✔ ✔ Make a Payment or Add Funds ✔ ✔ (Postpay accounts only) ✔"
      - "Switch between Prepay & Postpay (where allowed) ✔ ✔ (Postpay to Prepay only) ✔"
      - "Start and complete Advertiser Verification ✔ Create conversions from Google Analytics events and key events ✔ ✔"
      - "Users with Standard and Admin access can help create conversions directly from Google Analytics events and key events"
      - "users with Admin or Billing access levels can update an organization's payments profile info"
      - "Google Ads users can't directly add or remove users from the payments profile or change existing user permissions."
      - "the primary contact on the payments profile, or a user within the same company domain as the primary contact, needs to contact Google Ads support"
  - url: https://support.google.com/google-ads/answer/6372672
    quotes:
      - "For setting up monthly invoicing or applying for a credit line, ensure the user has Admin access."
      - "If your account has only one administrator, you may lose access to your tags if that user becomes unavailable."
  - url: https://support.google.com/google-ads/answer/9977851
    quotes:
      - "Linking a manager account doesn't automatically grant administrative ownership."
      - "Invite users with Standard, Read only, or Email only access levels"
      - "Change user access between Standard and Read only"
      - "Remove users with Administrative access"
      - "Unlink another manager account"
      - "View, edit, and manage any part of linked client accounts and campaigns with the exception of the administrative tasks outlined above"
      - "Browse linked client accounts"
  - url: https://support.google.com/google-ads/answer/16891189
    quotes:
      - "Sensitive actions like adding a new user, removing an existing user, or changing user roles will require approval from a second administrator to complete."
      - "Multi-party approval is only applicable for accounts with more than 3 administrators."
      - "Read-only roles and API users are exempt from this approval process."
      - "Requests automatically expire if they aren't acted upon within 20 days."
      - "Google Ads support can't approve or deny the request for you"
      - "change requests can be approved at the individual account level as well as by any linked manager accounts"
      - "multi-party approval is paused for your account and all pending requests are canceled"
      - "After you add additional admins to your account, you'll automatically be re-enrolled."
      - "Since emails aren't sent for these approvals, it's important to check your in-product notifications regularly."
      - "Google Ads sends automated email notifications for Multi-party approval (MPA) requests"
      - "navigate to Admin > Access and security, and select the Security requests tab"
      - "reviewers must pass a Confirm it's you security challenge"
  - url: https://developers.google.com/ads/blog/posts/2026/06/multi-party-approvals-in-google-ads-api
    quotes:
      - "will start rolling out starting on July 27, 2026"
      - "This can either be a human or a service account with administrator privileges."
  - url: https://support.google.com/google-ads/answer/16917887
    quotes:
      - "you could also be required to use a passkey to confirm your identity when completing sensitive actions like account linking updates or user access changes"
      - "New passkeys take about 1-2 days to pair with Google Ads."
      - "If a passkey isn't created, you won't be able to complete sensitive actions in the Google Ads account."
      - "You'll receive email and in-product notification if this security feature in your account requires a passkey."
  - url: https://support.google.com/google-ads/answer/17423445
    quotes:
      - "Users accessing Google Ads via free domain email addresses (such as @gmail.com or @yahoo.com) will be blocked from completing sensitive actions"
      - "This update is currently being piloted for a subset of advertisers."
      - "if your Google Ads account currently has 3 or more active administrators, inviting a new user or modifying administrator privileges will trigger Multi-Party Approval"
  - url: https://developers.google.com/ads/blog/posts/2026/11/upcoming-changes-to-multi-party
    quotes:
      - "Earlier this year, the Google Ads API started requiring multi-party approvals (MPA) when performing sensitive API actions."
order: 2
---

Permissions below come from Google's access level table.[^1]

| Access level | Can do | Give it to |
|---|---|---|
| **Email only** | Receive notification emails and reports | People who only need the reports |
| **Billing** | View and edit billing, add forms of payment, pay, and switch between prepay and postpay where allowed. Cannot see campaigns | Accounts staff |
| **Read only** | View campaigns, billing, users and product links; run reports and planning tools; receive notification emails; grant Email only access | Analysts, finance, managers |
| **Standard** | Everything in Read only, plus edit campaigns, create conversions from GA4 events and edit billing information. Can pay on postpay accounts, but not add a form of payment | People running the ads |
| **Admin** | Everything, plus manage users, product links and manager links, link GA4, see each user's sign-in method and last login, and complete advertiser verification | Two or three owners |

Setting up monthly invoicing or applying for a credit line also needs an Admin.[^2]

## Access from outside the account

**Manager accounts.** People can work in the account through a linked manager account, at the level they hold there. Standard users of the manager can edit campaigns, and Read only users can browse. Its Admins can also invite Standard, Read only and Email only users to your account, even if the manager does not own it. If it does own the account, they can also add and remove Admins and unlink other managers.[^3] When you review access, review the linked managers too.

**Payments profile users** are a separate list. Admin and Billing users can edit the profile from Google Ads without being on it, but nobody can change that list from Google Ads. The profile's primary contact, or someone at the same company domain, has to ask Google Ads support.[^1]

## Multi-party approval

Google's multi-party approval guide gives a threshold of [[fact:google-ads#mpa_admin_threshold]] for changes such as inviting users, removing them and changing roles.[^4] Its email domain guide says three or more active administrators for invitations and changes to administrator privileges.[^7]

- **Where:** the **Security requests** tab under [[fact:google-ads#access_path]]. The approver must pass a "Confirm it's you" check.
- **Who:** another Admin of the account, or of a linked manager account. Google support cannot approve for you.
- **How long:** a request expires after 20 days.
- **Exempt:** read-only roles, according to Google.
- **If only one Admin is left:** approval pauses and pending requests are canceled. It comes back when you add Admins.[^4]

Google's help page contradicts itself on notices: one section says no emails are sent, another describes request and reminder emails.[^4] Do not wait for an email. Tell the other Admin yourself.

The same page says API users are exempt,[^4] but that is out of date: the API started asking for approval in 2026.[^8] The rollout was announced for July 27, and a service account with Admin rights can be the second approver there.[^5]

### Exactly three administrators

Google's two help pages disagree at this boundary.[^4][^7] If three administrators are active, check the actual request status before assuming an invitation was delivered or a role change took effect. Record who initiated the request and which other administrator can review it.

For a new user, distinguish [an invitation awaiting approval](doc:google-ads/admin/add-users#when-a-second-admin-has-to-approve) from one the recipient has yet to accept. For a [removal](doc:google-ads/admin/remove-users), confirm that the person no longer appears with access.

## Passkeys and business addresses

Changing users, or links to other accounts, counts as a sensitive action. Google can require a passkey for it, and tells you by email and in the account if yours is affected. Without one you cannot complete the change, and a new passkey takes one to two days to work in Google Ads.[^6] Have every Admin set one up in advance.

Google is also piloting a rule that blocks sensitive actions for people signed in with a free address such as `@gmail.com`.[^7] Give at least two Admins an address on your own domain.

## Keep more than one Admin

Google warns that with a single Admin you may lose access to your tags if that person becomes unavailable.[^2] A second Admin from your own organization avoids that. The third[^7] or fourth[^4] brings in multi-party approval, which protects against hijacked logins but means every access change needs a second person.
