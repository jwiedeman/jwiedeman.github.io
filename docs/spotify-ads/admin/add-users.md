---
title: Add and remove people
summary: 'A business admin invites people from People → Invite with a business role and ad accounts; removing someone from the business removes them from every ad account.'
status: reviewed
checked: 2026-12-22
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

You must be a business admin.

1. Open **People** in the left sidebar.
2. Click **Invite** at the top right.
3. Enter one or more email addresses.
4. Choose each person's business [role](doc:spotify-ads/admin/roles) and, if you like, the ad accounts they get.
5. Send. Spotify Ads Manager emails the invitation; the person accepts it to join, and needs a Spotify account to do so. A free one is enough.

An invitation without an ad account gives business-level access only,[^1] so the new person sees no campaigns until you assign one.

To give someone an ad account later: **People**, gear icon next to them, **Assign**. Or from **Ad accounts**, gear icon next to the account, **Members → Add**. Business admins do this, and the person must already be a member of the business.[^4]

## Remove people

| Remove from | Steps | Who can |
|---|---|---|
| The whole business | **People**, gear icon (**Manage**) next to the person, then the minus sign | Business admins |
| One ad account | **Ad accounts** page, find the person, minus sign | Ad account admins |

Removing someone from the business removes them from everything under it.[^2] Removing them from one ad account affects only that account.[^3]

## Do it through the Ads API

The Ads API can do all of this since March 2026:[^8] `POST /businesses/{business_id}/invitations` invites, `DELETE /businesses/{business_id}/members/{member_id}` removes from the business, and `DELETE /ad_accounts/{ad_account_id}/members/{member_id}` removes from one account.[^1][^2][^3] An invitation is `PENDING`, `ACCEPTED` or `CANCELLED`; no expired state is listed.[^1]
