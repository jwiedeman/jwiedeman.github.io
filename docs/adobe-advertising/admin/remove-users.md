---
title: Remove a user
summary: "Take people out of Search, Social, & Commerce profiles in Admin Console, cancel pending DSP invitations yourself, and ask Adobe to remove active DSP users."
status: proven
checked: 2026-12-22
sources:
  - url: https://github.com/AdobeDocs/advertising.en/blob/main/help/search-social-commerce/user-administration.md
    quotes:
      - "create (but not remove) users and user groups for the product, add or remove users and user groups from product profiles"
      - "A system admin can perform all administrative tasks in Admin Console for the organization"
  - url: https://helpx.adobe.com/enterprise/using/manage-users-individually.html
    quotes:
      - "In the Admin Console, go to Users > Users."
      - "The users are removed from the Admin Console, and all permissions and access to services conferred by the organization are revoked."
      - "transfer them now, transfer them later, or permanently delete them"
  - url: https://github.com/AdobeDocs/advertising.en/blob/main/help/dsp/admin/user-uninvite.md
    quotes:
      - "Uninviting a user invalidates the token in the invitation link that was sent to the specified email address."
      - "section, click **[!UICONTROL X]** next to the invitation"
  - url: https://github.com/AdobeDocs/advertising.en/blob/main/help/dsp/introduction/sign-in.md
    quotes:
      - "Your current DSP credentials will remain active for a short time so that you can prepare for the change."
      - "The team will add your address to the user list for the IMS organization to which DSP has been provisioned."
  - url: https://github.com/AdobeDocs/advertising.en/blob/main/help/search-social-commerce/home.md
    quotes:
      - "| 2 July 2025 | Login | Search, Social, & Commerce is transitioning to the Adobe Identity Management Service (IMS)"
      - "Your current Search, Social, & Commerce credentials will remain active for a short period so that you can prepare for the change."
order: 4
---

## Search, Social, & Commerce

To end access to this product only, open it in [Admin Console](https://adminconsole.adobe.com) and remove the person from each product profile, or from the user groups that grant it. Repeat for every client instance. A product admin can do this, but cannot remove the person from your organization. A system admin can.[^1]

If they have left the company, a system admin should go to **Users → Users**, tick the person and choose **Remove Users**. That ends all access your organization gave them, to every Adobe product. You are asked what to do with their files: transfer them now, transfer them later or delete them for good.[^2]

This product began moving to Adobe IDs in July 2025, and old logins stayed active for a period that Adobe calls only "short".[^5] Ask your Adobe account team whether the person still has one.

## Advertising DSP

**Pending invitation:** open [[fact:adobe-advertising#dsp_users_path]], find it under **Invitations** and click **X**. The link stops working.[^3]

**Active user:** Adobe's public help does not say how to remove one. Ask your Adobe account team, and ask for written confirmation.

Do not assume that removing someone from Admin Console ends their DSP access. DSP is still moving to Adobe IDs, and old DSP logins keep working during the change.[^4] Ask Adobe to close both.

## Other access to check

- Ad network accounts (Google Ads, Microsoft Advertising, Meta) that the person could reach directly.
- SFTP keys for [conversion feeds](doc:adobe-advertising/setup/server-side).
- Scheduled reports sent to their address.
