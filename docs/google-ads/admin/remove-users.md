---
title: Remove a user
summary: An Admin opens Access and security and chooses Remove access next to the person. Also check manager accounts, API tools and linked products, which can grant access separately.
status: proven
checked: 2026-12-23
sources:
  - url: https://support.google.com/google-ads/answer/6372672
    quotes:
      - "Find the user you want to remove, and in the Actions column, select Remove access."
      - "Go to Access and security within the Admin menu"
      - "inviting a user to access an individual Google Ads account"
      - "If your account has only one administrator, you may lose access to your tags if that user becomes unavailable."
  - url: https://support.google.com/google-ads/answer/9978556
    quotes:
      - "Can give account access, change access levels, and cancel invitations from other users"
      - "Can review each user's authentication method and last login time"
      - "the primary contact on the payments profile, or a user within the same company domain as the primary contact, needs to contact Google Ads support"
      - "Can unlink manager accounts"
  - url: https://support.google.com/google-ads/answer/16891189
    quotes:
      - "Sensitive actions like adding a new user, removing an existing user, or changing user roles will require approval from a second administrator to complete."
      - "Multi-party approval is only applicable for accounts with more than 3 administrators."
      - "The proposed change has taken effect immediately."
      - "Requests automatically expire if they aren't acted upon within 20 days."
  - url: https://developers.google.com/google-ads/api/docs/account-management/managing-users
    quotes:
      - "the user's access remains unchanged until the pending multi-party approval request is approved"
      - "the API rejects requests to remove the last ADMIN user on a manager account"
      - "or on an active serving account without an owner manager"
  - url: https://support.google.com/google-ads/answer/9977851
    quotes:
      - "View, edit, and manage any part of linked client accounts and campaigns"
      - "Remove users with Administrative access"
  - url: https://developers.google.com/google-ads/api/docs/oauth/overview
    quotes:
      - "Make sure your authorized user or your service account has access to the Google Ads accounts you are making API calls to."
      - "Use the service account workflow."
order: 4
---

1. Open [[fact:google-ads#access_path]].[^1] You must be an Admin.[^2]
2. Find the person and, in the **Actions** column, choose **Remove access**.[^1]

If the account has [[fact:google-ads#mpa_admin_threshold]], a second administrator must approve the removal.[^3] Until then the person keeps their access,[^4] and a request nobody answers expires after 20 days.[^3] When someone leaves on bad terms, ask another Admin to approve it at once. See [multi-party approval](doc:google-ads/admin/roles#multi-party-approval). Google may also ask you for a [passkey](doc:google-ads/admin/roles#passkeys-and-business-addresses), which takes a day or two to start working, so set it up before you need it.

## Confirm the removal

Record the customer ID and the person's account before checking the result. A pending removal leaves access in place.[^4] If the direct entry disappears but the person can still edit campaigns, review linked manager accounts.[^5]

For an agency handover, distinguish removing one agency employee from ending the entire manager relationship. Unlinking the manager can affect everyone who works through it. Confirm which relationship should end before making that change.[^2][^5]

## When someone leaves

- **Other accounts.** Access is given to an individual account,[^1] so remove them from each one.
- **Manager accounts.** Standard and Admin users of a linked manager account can edit your campaigns.[^5] Their access comes from the manager account, so removing them from yours does not end it. Remove the person in the manager account, or have an Admin unlink the manager.[^2]
- **API tools.** A tool that calls the Google Ads API works only while the user who authorized it, or its service account, has access. Google recommends service accounts for tools that manage your own accounts.[^6] Move the tool before you remove the person, or it stops working.
- **Payments profile.** Its users are separate. The profile's primary contact, or someone at the same company domain, must ask Google Ads support to remove a person.[^2]
- **Linked products.** Remove them in [GA4](doc:google-analytics/admin/remove-users) and [Tag Manager](doc:google-tag-manager/admin/remove-users) as well.

To find accounts nobody uses, look at each user's last login time, which Admins can see.[^2]

## The last Admin

Put another Admin in place before you remove one. The API refuses to remove the last Admin of a manager account, or of an active account that no manager owns.[^4] Google also warns that with a single Admin you may lose access to your tags if that person becomes unavailable.[^1]
