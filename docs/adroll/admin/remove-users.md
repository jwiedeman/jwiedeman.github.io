---
title: Remove a user
summary: In Settings → Company → User Permissions click the X beside the person and confirm Delete; they lose access to the account, and re-adding the same email may need AdRoll support.
status: reviewed
checked: 2026-12-22
sources:
  - url: https://web.archive.org/web/20250916133816/https://help.adroll.com/hc/en-us/articles/212675587-Adding-and-Managing-Users
    quotes:
      - "Find the user you wish to remove and click the X icon."
      - "Confirm the removal by clicking Delete."
      - "Once a user is deleted, they lose access to the AdRoll account."
      - "To assist with freeing up the email address in our database, please contact Customer Support or your Account Manager."
  - url: https://apidocs.nextroll.com/guides/get-started.html
    quotes:
      - "you'll be able to create and revoke Personal Access Tokens"
      - "The Personal Access Token identifies the AdRoll user."
  - url: https://web.archive.org/web/20251022060719/https://help.adroll.com/hc/en-us/articles/212675687-Connect-AdRoll-to-your-Site-Install-the-Pixel-with-GTM
    quotes:
      - "Next select a Google Account associated with your GTM instance."
      - "Click Allow to grant NextRoll all the permissions needed to publish and manage GTM containers."
order: 4
---

1. Open [[fact:adroll#users_path]] as an Administrator.
2. Click the **X** beside the person.
3. Click **Delete**.[^1]

They lose access to the account. If you removed the wrong person you have to add them again, and AdRoll may first need to free the email address, so contact support if it is refused.[^1] To reduce someone's access without that risk, [change their role](doc:adroll/admin/add-users#change-access) instead.

## Check what they leave behind

- **API tokens.** A Personal Access Token identifies the user who made it in their own settings.[^2] AdRoll does not say what happens to it when the user is removed. Before you remove someone, move any script that uses their token to another user's.
- **Google Tag Manager.** If they set up the pixel with the automatic method, they gave AdRoll permission through their own Google account to publish and manage your containers.[^3] Removing them in AdRoll does nothing in Google. Review the access there too.
