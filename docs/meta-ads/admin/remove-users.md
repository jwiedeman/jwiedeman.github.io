---
title: Remove a user
summary: In Meta Business Suite open Settings → People, click the person and click Remove; this ends their access to the portfolio and every asset in it. You need full control.
status: proven
checked: 2026-12-22
sources:
  - url: https://support.chatarchitect.com/books/meta-business-portfolio-setup/page/remove-people-from-your-business-portfolio-in-meta-business-suite
    quotes:
      - "You can remove someone from a business portfolio, provided you have full control of the business portfolio."
      - "Click the name of the person you want to remove."
      - "Click Remove, then confirm you want to remove the person from the business portfolio."
      - "Removing a person revokes their access to the business portfolio and any business assets"
      - "If someone else with full control of the business portfolio needs to approve the removal of this person, then they can do this in Requests"
      - "Remove someone from your ad account in Meta Ads Manager"
      - "Remove someone from a Facebook Page"
      - "Removing people from a business portfolio is different to removing partners."
  - url: https://support.chatarchitect.com/books/meta-business-portfolio-setup/page/change-a-persons-permissions-for-a-business-portfolio-or-business-asset-in-meta-business-suite
    quotes:
      - "or click Remove access and confirm you want to remove this person from the business asset"
  - url: https://developers.facebook.com/docs/marketing-api/conversions-api/get-started/
    quotes:
      - "Clicking Manage automatically creates a Conversions API app and Conversions API system user for you."
  - url: https://developers.facebook.com/docs/marketing-api/system-users/install-apps-and-generate-tokens
    quotes:
      - "The old access token can still work until it expires"
      - "Revoke the old system user access token via the Revocation API."
      - "Non-expiring Access Tokens"
  - url: https://support.chatarchitect.com/books/meta-business-portfolio-setup/page/best-practices-for-making-a-business-portfolio-more-secure
    quotes:
      - "It's recommended (but not required) that 2 active people have full control of a business portfolio."
      - "Remove people who haven't logged into the portfolio within the past 90 days"
      - "People with full control of the portfolio can export a file with users' permissions from the People tab"
order: 4
---

You need full control of the portfolio. The steps come from Meta's help text, read in a third-party copy.[^1]

1. Open [[fact:meta-ads#people_path]].
2. Click the person's name.
3. Click **Remove** and confirm.

Their access to the portfolio and to every asset they had through it ends. If someone else has to approve the removal, they do it under **Requests**.[^1]

To take away one asset only, click **Manage** beside that asset on the person's page and choose **Remove access**.[^2]

## Access that lives elsewhere

Removing someone from the portfolio does not touch access granted outside it:

- **An ad account or Page your portfolio does not own.** Meta has separate steps: Ads Manager for the ad account, the Page itself for a Page.[^1]
- **A partner's staff.** Partners are removed separately from people.[^1] Remove the partner business, or ask it to remove the person.
- **Access tokens.** The Conversions API setup creates a [system user](doc:meta-ads/admin/account-structure#who-gets-in), not a personal login,[^3] so do not expect its token to stop when a person leaves. Making a new token is not enough either: in Meta's rotation steps the old one keeps working until it expires or is revoked, and some never expire.[^4]

## When someone leaves

1. Make sure another person has full control. Meta recommends two active people.[^5]
2. Remove them from the portfolio.
3. Replace and revoke tokens they could have copied.
4. Check partners and ad accounts outside the portfolio.

For a regular review, people with full control can export everyone's permissions from the **People** tab. Meta suggests removing anyone who has not logged in for 90 days.[^5]
