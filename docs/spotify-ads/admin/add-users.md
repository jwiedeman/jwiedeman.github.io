---
title: Add and remove people
summary: Invite a person to the business and assign ad accounts separately. Removing business membership revokes access to all assets under that business.
status: reviewed
checked: 2026-12-29
sources:
  - url: https://developer.spotify.com/documentation/ads-api/reference/v3.0/createBusinessInvitation
    quotes:
      - 'Invite a user to join a business.'
      - 'Optional list of ad account invitations to include with the business invitation. If not provided, the user will only have business-level access.'
      - 'Allowed values: "ACCEPTED", "PENDING", "CANCELLED"'
  - url: https://developer.spotify.com/documentation/ads-api/reference/v3.0/removeBusinessMember
    quotes:
      - 'The user has been removed from the business and all assets under the business.'
  - url: https://developer.spotify.com/documentation/ads-api/reference/v3.0/removeAdAccountMember
    quotes:
      - 'The user has been removed from the ad account.'
  - url: https://developer.spotify.com/documentation/ads-api/reference/v3.0/addMemberToAdAccount
    quotes:
      - 'Add a member to an ad account that belongs to a business.'
      - 'A unique identifier for a business member.'
  - url: https://adshelp.spotify.com/s/article/Add-people-to-your-business-and-ad-account-s-US?language=en_US
  - url: https://adshelp.spotify.com/s/article/Remove-a-business-or-ad-account-member-US?language=en_US
  - url: https://adshelp.spotify.com/s/article/Accept-an-invitation-to-join-a-business-and-ad-account-in-Spotify-Ads-Manager-US?language=en_US
  - url: https://developer.spotify.com/documentation/ads-api
    quotes:
      - 'Business invitations and member management are now available'
order: 3
---

## Add people

A business admin can invite people and assign ad accounts in the same step.[^5]

1. Open **People** in the left sidebar.
2. Click **Invite** at the top right.
3. Enter one or more email addresses.
4. Choose a [business role](doc:spotify-ads/admin/roles) for each person. Assign any ad accounts they need.
5. Send the invitation. Each recipient must accept the email invitation with a Spotify account. A free account works.[^7]

Omitting ad accounts grants only business-level access.[^1] If a business member accepts but cannot see a campaign, check the ad account assignment before changing their business role.

To assign an existing member, open **People**, choose the gear beside their email and click **Assign**. From **Ad accounts**, use the gear beside the account and choose **Members → Add** instead.[^5]

## Remove people

| Remove from | Steps[^6] | Who can[^6] |
|---|---|---|
| The whole business | **People**, gear icon (**Manage**) next to the person, then the minus sign | Business admins |
| One ad account | **Ad accounts** page, find the person, minus sign | Ad account admins |

Removing someone from the business removes them from everything under it.[^2] Removing them from one ad account affects only that account.[^3]

## An invited person cannot see a campaign

Check the invitation, account and role in that order.

1. Match the invitation email to the person who accepted it. A `PENDING` invitation still needs acceptance.[^1]
2. For an accepted invitation, compare the assigned ad account ID with the account that owns the campaign. If the person belongs to the business already, assign the missing account.[^4]
3. If they can open the campaign but cannot edit it, check their [ad account role](doc:spotify-ads/admin/roles#ad-account-roles) before sending another invitation.

## Do it through the Ads API

Spotify exposes business invitations and membership changes through the Ads API.[^8] Check the scope of the request before removing anyone.

| Task | Method and path relative to `/ads/v3` |
|---|---|
| Invite someone to the business | `POST /businesses/{business_id}/invitations`[^1] |
| Assign an existing member | `POST /ad_accounts/{ad_account_id}/members`[^4] |
| Revoke one account | `DELETE /ad_accounts/{ad_account_id}/members/{member_id}`[^3] |
| Revoke business membership | `DELETE /businesses/{business_id}/members/{member_id}`[^2] |

The invitation takes `email_address` and `business_role`. Include `ad_account_invitations` if you already know the assignments. The response distinguishes `PENDING`, `ACCEPTED` and `CANCELLED`.[^1] To add an existing business member to another account, send their `member_id` and the [ad account role](doc:spotify-ads/admin/roles#ad-account-roles).[^4]
