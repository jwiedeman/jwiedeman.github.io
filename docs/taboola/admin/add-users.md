---
title: Add, change or remove users
summary: Taboola's staff add, edit and delete Realize users for you; ask your account manager, the live chat in Realize, or support@taboola.com.
status: proven
checked: 2026-12-22
sources:
  - url: https://realize.com/help/en/articles/3878009-account-administration
    quotes:
      - "Please reach out to your Account Manager, use our live chat feature, or email support@taboola.com for help with the following admin tasks"
      - "Adding, editing or deleting users in your account"
      - "Click the send us a message button"
      - "you can pause your campaigns, which stops all future charges and leaves your account inactive, or you can contact support"
  - url: https://realize.com/help/en/articles/5660587-two-factor-authentication
    quotes:
      - "Two factor authentication is a mandatory security measure"
      - "every user that belongs to the account will have to complete the verification for his email"
      - "The code will expire after being used or 5 minutes after the email was sent"
      - "it’s not advised to have multiple users sharing the same login"
  - url: https://realize.com/help/en/articles/3878207-account-deactivation
    quotes:
      - "Your account has been inactive for a long period of time (6 months or more)"
      - "you can reach out to your Account Manager or support@taboola.com to help you reactivate it"
  - url: https://developers.taboola.com/content.json#backstage-api/reference/authentication-basics
    quotes:
      - "Using your <code>client_id</code> and <code>client_secret</code>, get an"
      - ">API Keys</a> page"
order: 3
---

Taboola makes user changes for you. Ask for a user to be added, edited or deleted through one of these:[^1]

- your account manager;
- the live chat in Realize: click the help button, then **Send us a message**;
- email to support@taboola.com.

Give the account ID, the person's name and work email, and which accounts they need. The documentation describes no user screen, and no turnaround time either, so ask before the person's first day.

## The new user's first login

Two-factor authentication is mandatory. The user confirms their email with a code that expires after five minutes, then picks email, SMS or Google Authenticator for later codes. Realize asks again on a new device or browser, or when a login looks suspicious.[^2]

Only one email address, phone number or authenticator can be tied to a login, and Taboola advises against sharing one.[^2] A shared login also leaves you unable to remove one person.

## Remove someone

Send the same request to delete the user. Because a person at Taboola has to act on it, also do what you can do at once:

1. Change the password of any shared login they knew.
2. If they had the API `client_id` and `client_secret`, generate new ones on the **API Keys** page and ask Taboola to disable the old pair. Those two values alone are enough to get [an access token](doc:taboola/admin/roles#api-access).[^4]
3. Remove their access to the tag manager or site where the pixel lives.

## Close the account

Pause every campaign, which stops future charges and leaves the account inactive, or ask support to close it.[^1] An account inactive for six months or more may be deactivated; support can reactivate it.[^3]
