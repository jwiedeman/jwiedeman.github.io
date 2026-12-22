---
title: "Add a user"
summary: "An Organization admin invites the person by email from the Members page of the Snapchat business account, then gives them a role on each ad account once they accept."
status: proven
checked: 2026-12-22
sources:
  - url: https://www.leadsie.com/blog/how-to-give-and-get-access-to-snapchat-ads
    quotes:
      - "click \"Create Ads\" in the top left menu and navigate to the \"Members\" option"
      - "assign a role, and click “+ Invite Member”"
      - "After they’ve accepted your request, you can view their details in the “Members” section"
      - "On “Account memberships,” choose your Ad Account from the first option"
      - "Click “Add role”"
      - "Once done, click “Save changes.”"
  - url: https://developers.snap.com/api/marketing-api/Ads-API/members
    quotes:
      - "A Member represents a Snapchat account user who is a member of an Organization"
      - "Members who have not yet accepted their invite will have the status INVITED"
      - "It is important not to leave invited Members without an Organization role."
  - url: https://developers.snap.com/api/marketing-api/Ads-API/roles
    quotes:
      - "including creating, updating, deleting entities, adding new Members, assigning Roles"
      - "In order to be assigned an Ad Account role the Member in question first needs the Organization role type member."
      - "cannot change business details and can only add/manage Agency Members"
  - url: https://developers.snap.com/api/marketing-api/Ads-API/overview
    quotes:
      - "can grant another Organization (Org B) permission to access one or more of their Ad Accounts"
order: 3
---

Snap's help pages on this cannot be read without a browser, so the button names below come from a third-party guide.[^1] The rules come from Snap's API documentation. The Organization `admin` role can add members and assign roles.[^3]

1. In your Snapchat business account, open the **Create Ads** menu at the top left and choose **Members**.
2. Click **Invite Member**, enter their name and email, and choose the Organization role, usually `member`.
3. Click **+ Invite Member**. They get an email and accept with their own Snapchat account.
4. Open their profile in **Members**. Under **Account memberships**, choose the ad account and a [role](doc:snapchat-ads/admin/roles), then click **Add role**. Repeat for each ad account.

Until they accept, their status is `INVITED`.[^2] An ad account role is possible only for someone who already has the Organization `member` role,[^3] and `member` by itself opens no ad account. A new colleague who "sees nothing" usually has step 4 missing.

## Change a role

Open the person's profile in **Members**, change the Organization or ad account role, and click **Save changes**.[^1]

## Agencies

Two ways avoid inviting each agency employee yourself. Grant the agency's Organization access to your ad accounts,[^4] or make one person there `agency_admin`, who can add and manage agency members but not your own staff.[^3] Never share a Snapchat login.
