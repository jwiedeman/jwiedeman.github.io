---
title: Add a user
summary: A partner Admin opens User management, clicks New user, picks partners or advertisers and a role for each, and saves. The person can sign in at once with their Google Account.
status: proven
checked: 2026-12-23
sources:
  - url: https://support.google.com/displayvideo/answer/2723011
    quotes:
      - "Admin users can create new users and edit user access for the partners they have access to"
      - "All users can see their admins by navigating to User management and email preferences , then User management"
      - "New users need to have a Google Account registered with their email address before they can be added"
      - "Click Add partners or advertisers. You can only grant access to partners and advertisers you have access to"
      - "check each partner and/or advertiser you want to grant access to and then click Select"
      - "Use the dropdown under Role to select which role the new user should have per partner and/or advertiser"
      - "New users will be able to sign in to Display & Video 360 immediately after they've been added. No welcome email will be sent"
      - "Search for the user you want to edit and click the Name to open the settings for that user"
      - "All settings are editable except for the user's email address"
      - "You can also edit the roles in bulk by selecting the checkbox next to each partner and/or advertiser and clicking Action"
      - "All of your user roles across the partners and advertisers you have access to must be within the same family of roles"
      - "Partner client users can't create new advertisers and can only update user permissions for other partner client users"
      - "Delete and re-create the user"
order: 3
---

1. Open [[fact:display-video-360#users_path]].[^1] You must be an Admin.
2. Click **New user** and enter the name and email address. The address must already have a Google Account.
3. Click **Add partners or advertisers**, tick the ones the person needs and click **Select**. You can only give access to those you have yourself.
4. Choose a [role](doc:display-video-360/admin/roles) for each under **Role**.
5. Click **Save**.

The person can sign in straight away with their Google Account. DV360 sends no welcome email, so tell them yourself.[^1]

## Change access

Search for the user, click their name, change the settings and click **Save**. To change roles on several partners or advertisers at once, tick them, then choose **Action → Change role**.[^1]

The email address cannot be changed.[^1] To move someone to a new address, add the new one and [delete the old](doc:display-video-360/admin/remove-users).

## If it does not work

- **You can open User management but not add anyone.** You are not an Admin. The same screen shows every user who their Admins are, so ask one of them.[^1]
- **The address is refused.** Check that it has a Google Account.[^1]
- **You cannot give the role you want.** All of a person's roles must come from the same [family](doc:display-video-360/admin/roles#rules).[^1] Check what they already have on other partners and advertisers.
- **It still fails.** Google suggests deleting the user and creating them again, then testing in another browser or an incognito window.[^1]
