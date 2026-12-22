---
title: Add a user
summary: In Meta Business Suite open Settings → People → Invite people, enter the email of their Facebook account, choose portfolio and asset permissions, and wait for them to accept. You need full control.
status: proven
checked: 2026-12-22
sources:
  - url: https://support.chatarchitect.com/books/meta-business-portfolio-setup/page/add-people-to-a-business-portfolio-and-assign-a-business-asset
    quotes:
      - "Go to Settings in Meta Business Suite for your business portfolio."
      - "If you cannot see People, then you may not have full control of the business portfolio."
      - "Click Invite people in the top right."
      - "This email address must match the one used for their Facebook account."
      - "If you're adding someone who has a managed Meta account with your organization, then you can search for and select the account."
      - "By default, people are given basic access when they're added to a business portfolio."
      - "Select business assets and permissions for the person you're adding, then click Invite."
      - "The person you're adding will need to accept your invitation. When people join a portfolio, it can take a few days before all features become available to them."
      - "will be visible to people with full control of the portfolio and to the people with full control of the assigned assets"
      - "You may need to confirm your email address before you can add people."
      - "Neither you nor the person you're adding can have a disabled or restricted account."
      - "then they can do this in Requests in Meta Business Suite's Settings"
      - "This setting can be changed in Security in Organization Manager."
  - url: https://support.chatarchitect.com/books/meta-business-portfolio-setup/page/change-a-persons-permissions-for-a-business-portfolio-or-business-asset-in-meta-business-suite
    quotes:
      - "Click Manage in the Business portfolio access section, make changes to the person's permissions, then click Save."
      - "Click Manage to the right of the business asset you want to change the person's permissions for."
      - "You can also edit someone's permissions to a business asset in the Accounts section in the left menu of Settings."
      - "You can't edit people's permissions in Meta Business Suite if you have full control of a business asset but not the business portfolio."
  - url: https://support.chatarchitect.com/books/meta-business-portfolio-setup/page/add-partners-to-your-business-portfolio
    quotes:
      - "Giving the partner access to your organization's business assets"
  - url: https://support.chatarchitect.com/books/meta-business-portfolio-setup/page/add-an-ad-account-to-your-business-portfolio-in-meta-business-suite
    quotes:
      - "Ask them to go to the Ad Accounts tab, click Assign Partner, and enter your business portfolio ID."
  - url: https://support.chatarchitect.com/books/meta-business-portfolio-setup/page/about-business-portfolio-and-business-asset-permissions
    quotes:
      - "they can give access to people already in the portfolio, even without full control of the portfolio"
order: 3
---

These steps come from Meta's help text, read in a third-party copy.[^1]

1. Open [[fact:meta-ads#people_path]]. If there is no **People** item, you may not have full control of the portfolio.
2. Click **Invite people**.
3. Enter the email address of their Facebook account, or pick their managed Meta account if your organization uses those. Click **Next**.
4. Choose portfolio permissions and click **Next**. Basic access is the default and is usually right. See [roles](doc:meta-ads/admin/roles).
5. Choose the assets, such as the ad account and dataset, and the permission on each. Click **Invite**.

The person must accept the invitation, and some features can take a few days to appear.[^1] Their name, work email and assets are visible to people with full control of the portfolio or of those assets.[^1]

## If it does not work

Meta lists these causes:[^1]

- **You cannot add anyone.** Check that you have full control, and look in **Business info** for a request to confirm your own email address.
- **An account is restricted.** Neither you nor the other person may have a disabled or restricted account.
- **It is waiting for approval.** Another person with full control may have to approve it under **Requests**.
- **Only managed accounts can be invited.** Your organization restricted it, under **Security** in Organization Manager.

## Change someone's access

In **People**, click the name. Use **Manage** in the **Business portfolio access** section to change their portfolio permissions, or **Manage** beside an asset to change or remove access to it, then **Save**. You can also edit asset access from **Accounts** in the left menu. Meta says this takes full control of the portfolio, and that full control of one asset is not enough.[^2] Another of its pages makes an exception: with full control of a Page, Instagram profile, WhatsApp account, commerce account or catalog, you can give access to it to people already in the portfolio.[^5]

## Agencies and partners

Do not invite agency staff one by one. Add the agency's business portfolio as a **partner** by giving it access to your assets.[^3] For an ad account, open the **Ad accounts** tab, click **Assign partner** and enter the agency's portfolio ID.[^4] The agency then assigns its own people, and you have one connection to end instead of many. Never share a Facebook login: you cannot then tell who did what, or remove one person.
