---
title: Roles
summary: Meta has two access levels, full control and partial access, set separately for the business portfolio and for each asset; give partial access by default and keep full control for a few people, but at least two.
status: proven
checked: 2026-12-22
sources:
  - url: https://support.chatarchitect.com/books/meta-business-portfolio-setup/page/about-business-portfolio-and-business-asset-permissions
    quotes:
      - "there are 2 levels of access: full control and partial access"
      - "People with full control (formerly the business admin role) can manage everything in the business portfolio."
      - "They can also delete the business portfolio and assign themselves an advanced option (advanced options aren't included by default)"
      - "People with basic access (formerly the employee role) can work only on the business assets they're assigned. This is the default access given when people are added to a business portfolio."
      - "People with apps and integrations permissions (formerly the developer role) can set up the Conversions API, monitor events, edit applications and create access tokens."
      - "People with finance access can either view or manage financial information for the business portfolio, such as transactions, invoices, account spend and payment methods."
      - "Temporary access provides only basic access for a minimum of 3 days and a maximum of 75 days."
      - "They can have full control of a business asset without having full control of the business portfolio."
      - "you can only assign permissions for the specific tasks your business was assigned"
  - url: https://support.chatarchitect.com/books/meta-business-portfolio-setup/page/business-portfolio-assets-and-their-task-based-permissions
    quotes:
      - "Control ad account settings, finances and permissions"
      - "Create and edit ads"
      - "Manage Creative Hub mockups"
      - "Create conversion ads with this dataset"
      - "Control all settings, add or remove events, edit user access and create audiences"
  - url: https://support.chatarchitect.com/books/meta-business-portfolio-setup/page/add-people-to-a-business-portfolio-and-assign-a-business-asset
    quotes:
      - "Business portfolio permissions override all others."
  - url: https://support.chatarchitect.com/books/meta-business-portfolio-setup/page/best-practices-for-making-a-business-portfolio-more-secure
    quotes:
      - "Limit full control to only those who need it, ideally 10 or fewer people."
      - "It's recommended (but not required) that 2 active people have full control of a business portfolio."
  - url: https://developers.facebook.com/docs/marketing-api/conversions-api/get-started/
    quotes:
      - "The Generate access token link is only visible to users with developer privileges for the business."
order: 2
---

Meta's own help pages need a browser to render, so this page was checked against a third-party copy of their text.

## On the business portfolio

There are two levels, with variants:[^1]

| Access | Can do | Old name |
|---|---|---|
| **Full control** | Settings, people and all assets, and deleting the portfolio. Finance access is not included by default, but they can give it to themselves | Admin |
| **Partial access: basic** | Work only on the assets assigned. The default for new people | Employee |
| **Partial access: apps and integrations** | Set up the Conversions API, monitor events, edit apps, create access tokens | Developer |
| **Finance** (add-on) | View or manage transactions, invoices, spend and payment methods | |

Temporary access gives basic access for 3 to 75 days, then removes the person automatically.[^1] Use it for contractors.

## On each asset

Assets have their own full control and partial access. Someone can have full control of an asset without having it on the portfolio.[^1] For an ad account:[^2]

| Task | Partial: view performance | Partial: manage campaigns | Full control |
|---|---|---|---|
| View ads, access reports | Yes | Yes | Yes |
| Create and edit ads | | Yes | Yes |
| Settings, finances, permissions | | | Yes |

A third partial permission covers only Creative Hub mockups.

For a dataset, partial access lets someone view data and create conversion ads with it. Full control adds settings, events, audiences and user access.[^2]

## Choosing

- An analyst: basic on the portfolio, view performance on the ad account.
- A media buyer: basic, manage campaigns on the ad account, and partial access to the dataset.
- A developer adding the Conversions API: apps and integrations, plus the dataset. Without that portfolio permission, the link that generates the token is hidden.[^5]
- Owners: full control. Meta recommends at least two active people, and ideally no more than ten.[^4]

Portfolio permissions override asset permissions.[^3] An asset shared by a partner caps what you can give your own people on it.[^1]
