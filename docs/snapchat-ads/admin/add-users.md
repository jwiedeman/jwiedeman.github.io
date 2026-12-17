---
title: Add a user
summary: An Organization admin invites the person by email from the Members page in Ads Manager, then gives them a role on each ad account; they need a Snapchat account and must accept.
status: reviewed
checked: 2026-12-16
sources:
  - https://developers.snap.com/api/marketing-api/Ads-API/members
  - https://developers.snap.com/api/marketing-api/Ads-API/roles
  - https://www.leadsie.com/blog/how-to-give-and-get-access-to-snapchat-ads
order: 3
---

Snap's own help pages on this need a browser to render and we could not read them. The menu labels below come from third-party guides; the role rules come from Snap's API documentation.

1. In Ads Manager, open the menu and go to **Members** in the Organization's business settings.
2. Click **Invite New Member**, enter their email and choose the Organization role. Usually `member`.
3. They accept the invitation with their Snapchat login. Until then their status is `INVITED`.
4. Open their profile and, for each ad account, choose a role and click **Add role**. See [roles](doc:snapchat-ads/admin/roles).

Someone with only the Organization `member` role and no ad account role can see nothing.

## Change a role

Open the member, change or remove the ad account role, and save. Organization roles are changed the same way, by an admin.

## Agencies

Rather than inviting each agency employee, grant the agency's Organization access to your ad accounts, or invite them as agency members with the `agency_member` role. Never share a Snapchat login.
