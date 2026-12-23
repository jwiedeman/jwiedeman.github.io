---
title: Remove a user
summary: A partner Admin opens User management, ticks the person, and chooses Action, then Delete. Check scripts, product links and other Google products separately.
status: proven
checked: 2026-12-23
sources:
  - url: https://support.google.com/displayvideo/answer/2723011
    quotes:
      - "Delete a user Only account admins can do this"
      - "Search for the user you want to delete and check the checkbox next to their name"
      - "Click Action, then Delete"
      - "Follow the prompts to delete the user"
      - "On the page for that user, edit any settings you need to update"
      - "Admin users can create new users and edit user access for the partners they have access to. All other users will need to contact an admin user in their organization to manage users"
  - url: https://developers.google.com/display-video/api/guides/getting-started/overview
    quotes:
      - "These user profiles need Admin, Standard, or Read only permissions for the necessary partners or advertisers"
  - url: https://support.google.com/analytics/answer/10439659
    quotes:
      - "send a request to a user who has the Admin role for the Display & Video 360 advertiser"
      - "Analytics exports audiences and conversions to Display & Video 360"
order: 4
---

1. Open [[fact:display-video-360#users_path]].[^1] You must be an Admin.
2. Search for the person and tick the box beside their name.
3. Click **Action → Delete** and follow the prompts.

To take away only some advertisers, click the person's name and edit their access instead of deleting them.[^1]

## Before you delete someone

- **Scripts and tools.** The API works through a DV360 user profile with a role on the partner or advertiser.[^2] Anything signed in as this person will lose that access. Move it to an account your organization controls first.
- **Admins.** Only Admins can manage users.[^1] Keep at least two, so that one person leaving does not lock everyone out.

## Afterward

- **Other products.** Deleting someone here is a DV360 change. Go through the user lists of Campaign Manager 360, Tag Manager and GA4 as well; for the last, see [removing a GA4 user](doc:google-analytics/admin/remove-users).
- **Product links.** A GA4 link sends audiences and conversions to the DV360 advertiser.[^3] When an agency leaves, review which links should stay.
