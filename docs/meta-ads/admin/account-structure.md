---
title: Account structure
summary: A business portfolio holds ad accounts, Pages, Instagram accounts, datasets, catalogs and domains; people and partner businesses get access to each asset separately, and an ad account created in a portfolio can never leave it.
status: proven
checked: 2026-12-22
sources:
  - url: https://support.chatarchitect.com/books/meta-business-portfolio-setup/page/about-business-portfolios
    quotes:
      - "Enroll in monthly invoicing."
      - "Run ads about social issues, elections or politics."
      - "Verify your domain."
      - "Create a publisher block list."
  - url: https://support.chatarchitect.com/books/meta-business-portfolio-setup/page/add-an-ad-account-to-your-business-portfolio-in-meta-business-suite
    quotes:
      - "If you create a new ad account in a business portfolio, it will permanently be a part of that portfolio. This means the ad account can't be deleted or transferred from the portfolio."
      - "Adding an existing ad account to a business portfolio may permanently move it into the portfolio"
      - "New business portfolios can only create one ad account. This goes up to 3 when a campaign delivers and a payment is made."
      - "An ad account can only be in one business portfolio."
      - "Enter your ad account info: ad account name, time zone and the currency you will use."
      - "The account will remain in their portfolio, but access will be shared with your portfolio."
      - "Your ad account limit increases based on your advertising spend."
      - "A closed ad account still counts toward your ad account limit."
      - "Ask them to go to the Ad Accounts tab, click Assign Partner, and enter your business portfolio ID."
  - url: https://support.chatarchitect.com/books/meta-business-portfolio-setup/page/business-portfolio-assets-and-their-task-based-permissions
    quotes:
      - "When someone is added to a business portfolio, they must be assigned the Facebook Page, ad account, catalog or business assets that you want them to manage before they can access them."
      - "Can use this custom conversion's data in their ad campaigns"
      - "Select the catalog and product sets when creating an ad"
  - url: https://developers.facebook.com/documentation/ads-commerce/conversions-api/offline-events
    quotes:
      - "Datasets allow advertisers to connect and manage event data from web, app, store and business messaging event sources"
  - url: https://support.chatarchitect.com/books/meta-business-portfolio-setup/page/about-business-portfolio-and-business-asset-permissions
    quotes:
      - "If you work for a partner business and have partial access to a shared asset, then you can only assign permissions for the specific tasks your business was assigned to people in your organization's business portfolio."
  - url: https://support.chatarchitect.com/books/meta-business-portfolio-setup/page/about-system-users-in-meta-business-suite
    quotes:
      - "System users represent servers or software that make API calls to assets managed by a business portfolio in Meta Business Suite."
  - url: https://developers.facebook.com/docs/marketing-api/conversions-api/get-started/
    quotes:
      - "Clicking Manage automatically creates a Conversions API app and Conversions API system user for you."
  - url: https://developers.facebook.com/docs/business-management-apis/business-asset-management/guides/ad-accounts/
    quotes:
      - "Once claimed, you can only manage the ad accounts in that Business Manager."
  - url: https://developers.facebook.com/docs/marketing-api/system-users/install-apps-and-generate-tokens
    quotes:
      - "it does not have Facebook login"
order: 1
---

The **business portfolio** is the top level. Much developer documentation still calls it Business Manager.[^8] You manage it in Meta Business Suite under **Settings**. You need one for monthly invoicing, political and social issue ads, domain verification and publisher block lists.[^1]

Meta's own help pages need a browser to render, so the account pages in this book were checked against a third-party copy of their text.

## What sits in it

| Asset | What it is |
|---|---|
| Ad account | Holds campaigns and billing. Its time zone and currency are chosen when it is created[^2] |
| Facebook Page, Instagram account, Threads account | The identities ads run as |
| Dataset | Receives web, app, store and messaging events.[^4] Shown as a pixel in older screens |
| Catalog | Products for catalog ads[^3] |
| Custom conversion | A rule built on a dataset, with its own access settings[^3] |
| Domain | A verified website. See [domain verification](doc:meta-ads/setup/domain-verification) |
| App | A Meta developer app, such as the one created for the Conversions API[^7] |

## Who gets in

- **People** are added to the portfolio, then assigned individual assets. Until then they can reach none of them.[^3] See [roles](doc:meta-ads/admin/roles).
- **Partners** are other business portfolios, such as an agency. You assign the asset to the partner's portfolio ID,[^2] and the partner gives its own people access, up to the tasks you shared.[^5]
- **System users** stand for servers or software that call the API.[^6] They have no Facebook login of their own,[^9] so their tokens do not depend on a person's.

## An ad account cannot move

An ad account can be in only one portfolio. One created in a portfolio stays there for good: it cannot be deleted or transferred. Claiming an existing account may also be permanent.[^2]

So create it in the advertiser's own portfolio and share it with the agency as a partner. The account then stays put, and only access is shared.[^2] If an agency created the account in its portfolio, it cannot hand it over. Ask for shared access while you set up your own account, and check who owns the dataset and Page too.

A new portfolio can create only one ad account, and three after a campaign has run and a payment has been made. The limit then grows with your spending. Closed accounts still count toward it,[^2] so do not spend the first one on a test.
