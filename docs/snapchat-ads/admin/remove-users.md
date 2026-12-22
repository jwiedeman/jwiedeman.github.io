---
title: "Remove a user"
summary: "An Organization admin removes the member from the Members page, which ends their access to every ad account; then delete any Conversions API tokens they could have copied."
status: proven
checked: 2026-12-22
sources:
  - url: https://www.leadsie.com/blog/how-to-give-and-get-access-to-snapchat-ads
    quotes:
      - "Click the “Remove member” button on the top right to remove a member."
      - "return to the Members column and open the user’s profile"
      - "Once done, click “Save changes.”"
      - "Adding, managing, and removing account users"
  - url: https://developers.snap.com/api/marketing-api/Ads-API/members
    quotes:
      - "The following API request deletes a member from the Organization."
  - url: https://developers.snap.com/api/marketing-api/Ads-API/roles
    quotes:
      - "In order to be assigned an Ad Account role the Member in question first needs the Organization role type member."
      - "If you are deleting all of a Member's Roles, you should also delete the Member entity from the Organization."
  - url: https://developers.snap.com/api/marketing-api/Conversions-API/GetStarted
    quotes:
      - "You may generate multiple tokens and can also delete these tokens to invalidate them."
      - "do not expire and you do not need to refresh access"
order: 4
---

Use an Organization admin account. The button name comes from a third-party guide, because Snap's help page cannot be read without a browser.[^1]

1. Open **Members** in your Snapchat business account and open the person's profile.
2. Click **Remove member** at the top right.

To take away one ad account only, remove that ad account role from the profile instead and click **Save changes**.[^1]

Ad account roles require membership of the Organization, so removing the member covers every ad account in it. Snap warns against the half-way state: if you delete all of someone's roles, delete the member too.[^3] Scripts can do it with `DELETE /v1/members/{member_id}`.[^2]

## When someone leaves

1. Make sure another person holds Organization `admin`.
2. Remove them.
3. Replace the Conversions API tokens they could have seen. Tokens do not expire on their own; you invalidate one by deleting it.[^4] Generate the new token and put it on your server before deleting the old one, or events stop in between. The path is [[fact:snapchat-ads#token_path]].
4. If they worked for an agency, ask the agency to remove them, or remove the agency's access.
