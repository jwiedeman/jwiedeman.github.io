---
title: Add a user
summary: To add someone to Google Analytics, open Admin, choose Property access management, click +, then Add users. Enter their Google Account email, pick a role and click Add.
status: proven
checked: 2026-12-23
sources:
  - url: https://support.google.com/analytics/answer/9305788
    quotes:
      - "In Admin, under Account or Property, click Access Management."
      - "click +, then click Add users"
      - "Select Notify new users by email to send a message to the user."
      - "You can only add users whose email addresses are registered in Google accounts."
      - "if you add a user at the account level, then that user also has access to all the properties in the account"
      - "you need to have the Administrator role at the account or property level"
      - "You can add as many users as you need."
      - "become the Analytics login credentials for that user"
      - "Click the user name, then add or remove permissions."
      - "you cannot give a user fewer permissions than you assigned at higher levels"
      - "To create a user group, your Analytics account has to belong to an organization."
      - "Analytics walks you through that process of creating and linking to an organization when you create your first user group"
      - "click +, then click Add user groups"
  - url: https://support.google.com/analytics/answer/9305587
    quotes:
      - "In Admin, under Account, click Account access management."
      - "In Admin, under Property, click Property access management."
      - "Can see settings and data; can change which data appears in reports"
      - "Can create, edit, and delete audiences, events, and key events."
  - url: https://support.google.com/accounts/answer/27441
    quotes:
      - "You can also use a non-Gmail email address to create one instead."
      - "Click Use your existing email."
  - url: https://support.google.com/analytics/answer/15191460
    quotes:
      - "you need to prove your ownership of the sites and/or apps that are sending data to Google Analytics"
      - "Add the analytics.txt file to the top-level domain"
      - "Fill out the Google Analytics Contact us form."
      - "If you cannot prove ownership of all the sites identified by Website URLs in the Analytics account, then we cannot grant access."
order: 3
---

To add someone to Google Analytics 4, go to **Admin → Property access management**, click **+**, choose **Add users**, enter their Google Account email and pick a role.[^1][^2] You must be an Administrator.[^1]

1. Open [[fact:google-analytics#access_path]].[^2] Choose **Property** unless the person needs every property in the account.[^1]
2. Click **+**, then **Add users**.[^1]
3. Enter the email address. It must belong to a Google Account.[^1]
4. Select **Notify new users by email**.[^1]
5. Choose a [role](doc:google-analytics/admin/roles). Viewer is enough for reading reports.[^2]
6. Click **Add**.

The person signs in at [analytics.google.com](https://analytics.google.com) with that address and its password. There is no limit on the number of users.[^1]

## Account or property access

| Choose | When | They can open |
|---|---|---|
| **Property access management** | An agency, a contractor, one team | That property only[^1] |
| **Account access management** | Your own analytics lead, a second Administrator | Every property in the account[^1] |

## If it does not work

- **You cannot add anyone.** Only an Administrator can, and only at the level where they hold that role.[^1] Ask someone who is.
- **The address is refused.** Check that it has a Google Account. A work address can get one: at [accounts.google.com/signup](https://accounts.google.com/signup), click **Use your existing email**.[^3]
- **They see nothing.** Check first that they are signed in with the address you added, then that they have picked the right property.
- **The only Administrator has left.** Nobody else can add users.[^1] If your company manages that person's Google Account, ask its administrator to recover it. Otherwise ask Google: put an `analytics.txt` file with [Google's exact wording](https://support.google.com/analytics/answer/15191460) on your site, then send the contact form. You must prove that you own every site in the account.[^4]

## Change a role

Open the same screen, click the person's name, change the role and click **Save**. Account access extends to every property. A narrower property role cannot cancel an inherited account role.[^1]

### Give an editor access to just one property

Suppose someone edits the shop property and only reads the blog property. Grant Viewer on the account and Editor on the shop if they should read **every** property in that account. If they should see only the shop and blog, grant Editor on the shop and Viewer on the blog directly.[^1]

Before lowering an existing account role, list the other properties that depend on it. Check the person's [effective roles](doc:google-analytics/admin/roles) after the change.

## Agencies and teams

Add an agency by its own email addresses, on the property only. Marketer covers audiences, events and key events;[^2] give Editor only if the agency also changes settings. Never share a login: you cannot then tell who changed what, or remove one person.

For larger teams, choose **+ → Add user groups**. The account must belong to an organization, and GA4 walks you through creating one with the first group.[^1] Membership is then managed in one place.
