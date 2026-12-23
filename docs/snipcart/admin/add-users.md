---
title: Add and remove users
summary: Add people under Account → Users. Only the Owner is documented as able to remove them, and secret API keys have to be revoked separately.
status: proven
checked: 2026-12-22
sources:
  - url: https://docs.snipcart.com/v3/dashboard/account-configuration
    quotes:
      - "You can access this area by clicking on the user icon at the top right corner of the screen."
      - "To add users to your account, hit the Create new user button."
      - "can delete other users in the account"
      - "To change the owner, click on the key next to an existing user."
      - "The Owner receives Snipcart billing emails (fees paid to use the service)"
      - "You will be able to revoke this access at any time afterward."
  - url: https://snipcart.com/faq
    quotes:
      - "under Account > Users, add your customer's email as an account user"
      - "Contact us via email or Intercom and ask for your client's email to be made Admin."
  - url: https://support.snipcart.com/t/multiple-accounts-with-the-same-email/32
    quotes:
      - "you can only have one email per account or user"
      - "you can always use a + sign in your email to create another account"
  - url: https://support.snipcart.com/t/change-transfer-account-ownership/30
    quotes:
      - "transfer ownership to them using the button with the key icon next to the email address"
      - "none of the users already listed will lose access to the platform"
  - url: https://docs.snipcart.com/v3/dashboard/store-configuration
    quotes:
      - "All other Snipcart users on the account will receive them."
  - url: https://docs.snipcart.com/v3/testing/environment
    quotes:
      - "Emails can only be dispatched to addresses tied to your Snipcart accounts"
      - "This restriction is lifted for accounts with an active plan."
  - url: https://docs.snipcart.com/v3/release-notes
    quotes:
      - "May 2nd, 2023"
      - "Added 2FA to the dashboard"
  - url: https://docs.snipcart.com/v3/dashboard/store-management
    quotes:
      - "Confirmed customers are the ones who have created an account through Snipcart on your site."
  - url: https://docs.snipcart.com/v3/webhooks/order-events
    quotes:
      - "Customer email."
      - "name, company, address1, address2, city, province, country, postalCode, phone."
order: 2
---

This page is about people who use the dashboard. Shoppers who open an account on your site are listed separately, under **Customers**.[^8]

## Add a user

1. Click the user icon at the top right of the dashboard[^1] and open **[[fact:snipcart#users_path]]**.[^2]
2. Click **Create new user**[^1] and enter the person's email.

The guide mentions no role to choose, so expect that everyone you add gets [the same broad access](doc:snipcart/admin/roles).

- **An email works once.** An address can belong to only one account or user, according to Snipcart staff in 2021. An agency with several clients can use plus addresses, such as `you+client1@example.com`.[^3]
- **Expect mail.** If order notifications are on, every user on the account gets them.[^5]
- **Testers need to be users.** In Test mode, Snipcart sends email only to the addresses of users on the account, unless the account has an active plan.[^6] If a test receipt never arrives, check this first.

Two-factor sign-in was added to the dashboard in May 2023.[^7] Ask each person to turn it on, since every login can reach the whole store.

## Transfer the ownership

Add the new owner as a user, then click the key icon next to their email. Nobody already on the list loses access.[^4] Snipcart's FAQ still says to ask support for this,[^2] but the dashboard guide describes the key icon.[^1]

If you built the shop for a client, do this at handover. Snipcart sends its billing emails to the Owner,[^1] so otherwise they keep coming to you.

## Remove a user

The Owner can delete other users from the same list.[^1] The documentation does not say that anyone else can.

Deleting a person does not cover what they may have copied. Secret API keys belong to the account, so look under **[[fact:snipcart#api_keys_path]]**, revoke any the person had, and give the affected integration a new one.[^1] Then check the addresses under **[[fact:snipcart#webhooks_path]]** for servers they control, because those receive the customer's email and address with every order.[^9]
