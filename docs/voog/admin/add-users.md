---
title: Add and remove users
summary: Invite people under Team > Invite new person. Visitors who only need password-protected pages are a separate list.
status: proven
checked: 2026-12-22
sources:
  - url: https://www.voog.com/support/setting-up-your-account/other-people-who-can-edit-your-website
    quotes:
      - "To send out the invites, open the Team > Invite new person menu and you'll be able to add all the necessary e-mails to the invitation list."
      - 'can be only accepted via the link inside the invitation.'
      - 'go to the Team > People menu. Find the user and click the three-dot icon at the end of their row. From the drop-down menu that opens, select Delete user.'
      - 'the owner role can only be assigned to a user who is also an owner. If you want to give an editor owner rights'
      - 'From the drop-down menu that opens select Make owner.'
      - 'you should assign the owner role to at least one other user on the site before you leave the site.'
      - 'go to the My Profile view via the Team > Profile menu and click the Remove account button.'
  - url: https://www.voog.com/pricing
    quotes:
      - 'Contributors up to 1 up to 3 Unlimited Unlimited'
      - 'API access & developer tools Fully customizable design Database tool Password protected pages'
  - url: https://www.voog.com/developers/api/resources/people
    quotes:
      - '"status": "CREATED", "last_login_at": null, "owner": false'
      - 'POST /admin/api/people/1/reinvite - send a new invitation email to a person.'
      - 'CREATED - Person has been created but their account has not yet been activated.'
      - 'DELETE /admin/api/people/1 - delete a person.'
  - url: https://www.voog.com/support/managing-your-website-pages/password-protected-pages
    quotes:
      - 'This means the users you invite can see all password-protected pages on your site, not just a specific page.'
      - 'Select Password protected from the Access menu and your page is protected.'
      - 'Just click on the small recycle bin icon behind the invited email address.'
      - 'an invite field opens up to which you can add as many mail addresses as you need.'
  - url: https://www.voog.com/support/stats-and-maintenance/how-to-generate-an-api-token
    quotes:
      - 'a new API token will be generated and saved to your profile.'
      - 'The API token can be removed by clicking the X button — the previous one is removed permanently and a new one will not be generated.'
  - url: https://www.voog.com/developers/api
    quotes:
      - 'Authorization: Bearer 8712f9767e6a03ab6c8a80d53fc3ef6e'
order: 2
---

## Invite someone

1. Open **Team > Invite new person**.
2. Enter one or more email addresses and send.
3. The person must accept through the link in the email.[^1]

A person created through the API starts as an editor.[^3] To give full control, an owner opens **[[fact:voog#people_path]]**, clicks the three dots on the person's row and picks **Make owner**.[^1] [Roles and permissions](doc:voog/admin/roles) explains the difference.

The plan caps contributors: 1 on Starter, 3 on Standard, no limit on Plus and Premium.[^2] Voog's pricing page does not say whether the owner uses one of those places.

## Remove someone

1. Open **[[fact:voog#people_path]]**.
2. Click the three dots on the person's row and choose **Delete user**.[^1]

Before you do, look for integrations that run on that person's API token. Tokens are saved to a user's profile, and removing one is permanent.[^5] Voog does not say what happens to a token when its owner is deleted, so move the integration to another person's token first.

To leave a site yourself, open **Team > Profile** and click **Remove account**. If you are the only owner, make someone else an owner first.[^1]

## Let a visitor see a protected page

Clients who only need to read a private page should not get an editing account. Password-protected pages are listed for Plus and Premium only.[^2] In that page's settings, choose **Password protected** under **Access** and enter their email addresses. The bin icon beside an address removes it.[^4]

This is all or nothing: anyone you invite can open every password-protected page on the site, not only the one you invited them to.[^4] Do not use it to keep two clients' pages apart.

## With the API

Plans with API access ([[fact:voog#code_plans]])[^2] can manage people by script:[^3]

```bash
curl -X POST "https://example.com/admin/api/people" \
  -H "Authorization: Bearer YOUR_API_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"email": "person@example.com"}'
```

The sample follows Voog's reference[^6] and was not run against a live site. A `status` of `CREATED` means the person has not activated the account yet. `POST /admin/api/people/{id}/reinvite` sends the email again, and `DELETE /admin/api/people/{id}` removes the person.[^3]
