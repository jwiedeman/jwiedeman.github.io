---
title: Remove a user
summary: In Settings → Company → User Permissions click the X beside the person and confirm Delete; access ends at once, and re-adding the same email may need AdRoll support.
status: reviewed
checked: 2026-12-16
sources:
  - https://help.adroll.com/hc/en-us/articles/212675587-Adding-and-Managing-Users
  - https://help.adroll.com/hc/en-us/articles/4413646006797-Personal-Access-Tokens
order: 4
---

1. Open [[fact:adroll#users_path]] as an Administrator.
2. Click the **X** beside the person.
3. Click **Delete**.

They lose access to the account straight away. If you removed the wrong person, add them again; if AdRoll refuses the address, ask support to release it.

When someone leaves, also check:

- **API tokens.** Personal Access Tokens are created in a person's own settings. If scripts use one of theirs, replace it with a token you control before removing them. AdRoll does not say whether removal revokes the token.
- **Google Tag Manager.** If they connected AdRoll to GTM through the automatic setup, they granted NextRoll publish access with their own Google account. Review the container's users and permissions in GTM.
- **Shop integrations** installed under their login.
