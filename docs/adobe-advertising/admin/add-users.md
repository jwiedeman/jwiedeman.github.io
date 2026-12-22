---
title: Add a user
summary: "Invite DSP users from Settings → Users (the link lasts 24 hours), and add Search, Social, & Commerce users in Adobe Admin Console with a product profile."
status: proven
checked: 2026-12-22
sources:
  - url: https://github.com/AdobeDocs/advertising.en/blob/main/help/dsp/admin/user-invite.md
    quotes:
      - "*Administrator users only*"
      - "[!UICONTROL Settings]** > **[!UICONTROL Users]"
      - "In the **[!UICONTROL Invitations]** section, click **[!UICONTROL Send Invite]**"
      - "New users have read-only access by default."
      - "The invitation link expires in 24 hours."
  - url: https://github.com/AdobeDocs/advertising.en/blob/main/help/dsp/introduction/sign-in.md
    quotes:
      - "To add a new login account, share the email address with your Adobe Account Team."
      - "You'll receive one invitation for each of your DSP accounts."
      - "then ask your Adobe Account Team to provision your account to use DSP"
  - url: https://github.com/AdobeDocs/advertising.en/blob/main/help/search-social-commerce/user-administration.md
    quotes:
      - "You must have some type of administrator access to Search, Social, & Commerce to sign in to Admin Console."
      - "Some users can manage access to the new Search, Social, & Commerce user interface using the [Adobe Admin Console]"
      - "The product page opens to the [!UICONTROL Product profiles] tab for Search, Social, & Commerce."
      - "Follow this workflow for each client instance of Search, Social, & Commerce."
      - "If the instance has many users, create user groups to ensure that users are assigned the right profiles"
  - url: https://helpx.adobe.com/enterprise/using/manage-users-individually.html
    quotes:
      - "Select a product and a product profile."
      - "You can add up to 10 users at a time."
order: 3
---

## Advertising DSP

Only DSP administrators can invite people.[^1]

1. Open [[fact:adobe-advertising#dsp_users_path]].
2. Under **Invitations**, click **Send Invite**.
3. Enter the email address and click **Send Invite** again.

The link expires after 24 hours, and you can resend it from the same screen. New users are read-only and can see every advertiser in the account.[^1]

### Sign-in with an Adobe ID

DSP is moving from its own logins to Adobe IDs, and that takes a second step that you cannot do yourself. Send the person's email address to your Adobe account team, who add it to your organization and give it access to DSP. Someone with several DSP accounts gets one invitation for each. If a person signs in with an Adobe ID and is sent straight back to the login page, one of those two steps is missing.[^2]

## Search, Social, & Commerce

Adobe Admin Console controls access to the new interface. The older one [has its own roles](doc:adobe-advertising/admin/roles). You need an administrator role for the product in Admin Console.[^3]

1. Go to [adminconsole.adobe.com](https://adminconsole.adobe.com) and choose your organization.
2. Under **Products & services**, open **Adobe Advertising, Search, Social, & Commerce** for the right client instance.
3. Open the [product profile](doc:adobe-advertising/admin/roles) the person needs, and add them by email.

Do this again for each client instance they need.[^3] You can also start from **Add Users** in Admin Console and choose the product and profile there, for up to 10 people at a time.[^4] For larger teams, assign user groups to profiles and only manage who is in each group.
