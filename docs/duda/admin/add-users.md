---
title: Add and remove users
summary: "Where to add a team member or a client, how to do it through the API, and what stays open after you remove someone."
status: proven
checked: 2026-12-22
order: 2
sources:
  - url: https://advancingwebsites.com/guides/duda
    quotes:
      - "Clients & Team > Team Management invites a team member with a role"
      - "Go to Clients & Team > Client Management"
      - "assign the site under Sites & Permissions and choose permissions"
      - "generate a Set up URL and send the invitation email (email cannot be changed afterwards)"
      - "Steps checked against Duda's official help pages in October 2026."
      - "we couldn't confirm every step here from Duda's own help pages"
  - url: https://help.elfsight.com/article/153-how-to-provide-access-to-your-duda-website
    quotes:
      - "Client Management in the menu above."
      - "Choose the website and press Add Client button."
      - "Press cross icon next to elfsight client."
      - "Last updated on November 14, 2025"
  - url: https://www.duda.co/product-updates/site-overview-clients
    quotes:
      - "with the new Client card, you can add, view and manage clients from the context of a site"
      - "accessible directly from your Site Overview"
  - url: https://developer.duda.co/reference/accounts-get-account.md
    quotes:
      - "INVITATION_EXPIRED (has not logged in within the 30 days the welcome link is valid)"
      - "Returned for staff accounts only."
  - url: https://developer.duda.co/docs/creating-team-members
    quotes:
      - "If you do not assign them to a group, they will not have access to any features they might need and won't appear in the Manage Team section of the dashboard."
      - "To provide this account access to Duda, pass STAFF as the account_type"
      - "The assign permission group endpoint requires both the account_name associated with the staff account and the group_name as path parameters."
      - "https://api.duda.co/api/permission-groups/default"
  - url: https://developer.duda.co/reference/accounts-create-account.md
    quotes:
      - "Duda doesn't email the account holder when you create or update an account."
      - 'required": [ "account_name", "first_name", "last_name" ]'
  - url: https://developer.duda.co/reference/client-permissions-grant-site-access
    quotes:
      - "If no permissions are provided in the API call, then no site access will be granted."
      - "If the user already have permissions to the sites they will be overwritten"
  - url: https://developer.duda.co/reference/client-permissions-remove-site-access.md
    quotes:
      - "Removes an account's access to a site."
      - "/api/accounts/{account_name}/sites/{site_name}/permissions"
  - url: https://developer.duda.co/reference/accounts-delete-account.md
    quotes:
      - "Permanently deletes an account."
      - "/api/accounts/{account_name}"
  - url: https://developer.duda.co/reference/team-permissions-object
    quotes:
      - "Can access & reset API credentials in this account."
  - url: https://www.duda.co/product-updates/duda-s-monthly-wrap-up-november-2026
    quotes:
      - "API access is available with a Custom account plan."
  - url: https://developer.duda.co/reference/authentication-create-welcome-link.md
    quotes:
      - "Generates a welcome link that takes the account holder to set their password. The link is valid for 30 days."
      - "/api/accounts/{account_name}/welcome"
---

First decide which kind of user the person is. A colleague is a team member and uses a seat. A customer, or anyone who needs one site, is a client. [How access works](doc:duda/admin/access-overview) explains the difference.

Duda's help center blocks automated reading, so the menu steps here come from two outside guides. One is from October 2026, and its authors say they could not confirm every step.[^1] The other was last updated in November 2025.[^2] Labels may differ on your screen.

## Add a client

1. In the dashboard, open **Clients & Team → Client Management** and press **Add Client**.[^2]
2. Under **Sites & Permissions**, choose the site and tick the [permissions](doc:duda/admin/roles).
3. On the person's **Access** tab, generate the set-up link and send the invitation.[^1]

Check the address before you send it: it cannot be changed afterwards.[^1] You can also start from one site, with the Client card in its Site Overview. **View as client** there shows what they will see, which is the quickest way to catch a missing permission.[^3]

## Add a team member

Open **Clients & Team → Team Management** and invite the person with a role.[^1] The role is their [permission group](doc:duda/admin/roles). Unless you limit them, they get every site.

If a new colleague says the link does not work, it may have expired: the welcome link lasts 30 days.[^4] Send a new one.

## Add users through the API

API access comes with the Custom plan.[^11] Create the account with `account_type` set to `STAFF` for a team member.[^5] Two things then go wrong quietly:

- **Nobody is told.** Duda sends no email when the API creates an account.[^6] Request a welcome link, which lets the person set a password and lasts 30 days, and send it yourself.[^12]
- **Nothing is allowed yet.** A team member with no group has no features and does not even appear in the team list.[^5] A client whose site is assigned without a list of permissions gets no access.[^7]

These calls put a new team member in the Designer group. They follow Duda's reference, which requires a first and last name even though the example in its guide leaves them out.[^6] They were not run against a live account.

```bash
curl -u "$DUDA_USER:$DUDA_PASS" -H 'Content-Type: application/json' \
  -X POST https://api.duda.co/api/accounts/create \
  -d '{"account_type":"STAFF","account_name":"sam@example.com","first_name":"Sam","last_name":"Lee"}'

# Look up the exact group_name first
curl -u "$DUDA_USER:$DUDA_PASS" https://api.duda.co/api/permission-groups/default

curl -u "$DUDA_USER:$DUDA_PASS" -X POST \
  https://api.duda.co/api/permission-groups/GROUP_NAME/accounts/sam@example.com/add

# Returns the link to send to Sam
curl -u "$DUDA_USER:$DUDA_PASS" -X POST \
  https://api.duda.co/api/accounts/sam@example.com/welcome
```

For a team member, reading the account back returns `invitation_status`: `INVITED`, `INVITATION_EXPIRED` or `ACTIVE`.[^4]

## Remove someone

In **Client Management**, press the cross next to the client and confirm.[^2] We found no readable source for the matching button for team members. Through the API there are two calls, and they are not the same:

| Call | Effect |
|---|---|
| `DELETE /api/accounts/{account_name}/sites/{site_name}/permissions` | Ends access to one site[^8] |
| `DELETE /api/accounts/{account_name}` | Deletes the client or team member for good[^9] |

Use the first when a client leaves one site but keeps another.

Removing a person does not change what they know. Anyone whose role had the `API` permission could read the account's credentials,[^10] so reset them, along with any [API keys](doc:duda/admin/access-overview) made for that person. Then check the accounts Duda does not control: the domain registrar, Google Analytics, Tag Manager and Meta.
