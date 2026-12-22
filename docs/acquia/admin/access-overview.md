---
title: How access works
summary: An Acquia account controls the hosting, a Drupal account controls the website, and having one gives you nothing in the other.
status: proven
checked: 2026-12-22
sources:
  - url: https://docs.acquia.com/acquia-cloud-platform/controlling-access-cloud-platform
    quotes:
      - 'Each of these features controls access to the Cloud Platform interface and not access to your Cloud Platform websites or other applications.'
  - url: https://docs.acquia.com/acquia-cloud-platform/about-cloud-platform-permissions
    quotes:
      - 'Use the Drupal permissions administration to control access to Drupal functions.'
  - url: https://docs.acquia.com/acquia-cloud-platform/working-teams
    quotes:
      - 'the users on the team can exercise the permissions of their roles for that application'
      - 'Users can belong to more than one team.'
      - 'be assigned to applications within a different organization'
  - url: https://docs.acquia.com/acquia-cloud-platform/working-organizations
    quotes:
      - 'have all permissions relating to every application under the organization'
      - 'can only transfer ownership to one of the organization'
      - 'Acquia Support does not transfer ownership of an account without the approval of your Account Manager'
      - 'A user account assigned to the Administrator role must create a Support ticket.'
      - 'dropdown menu'
  - url: https://docs.acquia.com/resources/acquia-single-sign
    quotes:
      - 'Acquia SSO is mandatory for all users with a configured domain.'
      - 'Add a DNS TXT record to verify domain ownership'
      - 'Organization administrators manage authorization through the assignment of users to teams.'
      - 'partners and consultants continue to use Acquia ID credentials'
      - 'If the email domain of the partner is also configured for Acquia SSO in the subscription'
      - 'Only organization administrators with an Acquia SSO entitlement can modify these settings.'
      - 'do not function as expected'
  - url: https://docs.acquia.com/acquia-cloud-platform/setting-two-factor-authentication-application
    quotes:
      - 'all users trying to access that application must authenticate through a mobile authentication application'
      - 'page, click Edit settings'
  - url: https://docs.acquia.com/acquia-cloud-platform/cloud-platform-api-v2-authentication
    quotes:
      - 'Provide a human-readable label for your API token, and click Create Token.'
      - 'The access token expires in 300 seconds or 5 minutes after you generate it.'
      - 'retrieve them after closing your browser tab'
  - url: https://docs.acquia.com/acquia-cloud-platform/managing-user-access-federated-authentication
    quotes:
      - 'SSH access is not managed through the IdP.'
  - url: https://docs.acquia.com/source-cms/managing-user-accounts
    quotes:
      - 'All user invitations must be done through the Teams functionality in the'
order: 1
---

A Cloud Platform site has two separate sets of accounts. Work out which one the person needs before you invite them.

| They need to | Give them |
|---|---|
| Edit pages, change menus, see form entries | A [Drupal account](doc:drupal/admin/access-overview) on the website |
| Deploy code, read logs, clear Varnish, manage domains | An Acquia account in a team |
| Fix a tag in code and publish it | Both |

Acquia roles control the hosting interface, not the website.[^1] What a person can do in Drupal is set in Drupal.[^2] Removing someone from Acquia therefore leaves their Drupal login working, and the reverse.

Source CMS is different: people are invited from Acquia's Sites Dashboard, and that is where their access to each site starts.[^9]

## Organization, team, application

- An **organization** holds everything the company has at Acquia. It has one Owner and one or more Administrators, who have every permission on every application in it.[^4]
- An **application** is one codebase with its environments.
- A **team** connects people to applications. Each member has a role in the team, and that role applies to all applications the team is assigned to. One person can be in several teams, with a different role in each. A team cannot reach into another organization.[^3]

For an agency, make a separate team and assign only the applications it works on. When the contract ends you have one place to clean up. The [roles page](doc:acquia/admin/roles) lists what each role can do.

## Keep the owner current

Only the Owner can hand over ownership, and only to someone who is already an Administrator: **Manage → your organization → Actions → Transfer Ownership**. If the Owner has already left, it takes a support ticket. On Enterprise and Site Factory your account manager has to approve it. On other plans an Administrator has to open the ticket.[^4] Do the transfer while the person still works for you, and keep a second Administrator at all times.

## Single sign-on

Acquia SSO connects your company's identity provider over SAML. It needs its own entitlement in your contract, and an organization administrator sets it up. You claim your email domain, prove it with a DNS TXT record and enter the provider's details.[^5]

- It is mandatory for everyone with that email domain. Nobody can opt out.[^5]
- It only proves who someone is. What they can reach still depends on their teams.[^5]
- Agency staff on another domain keep using an ordinary Acquia login, unless their domain is set up for SSO in your subscription too.[^5] Until then your company's sign-in rules do not cover them.
- Existing accounts with a plus sign in the address, such as `alex+1@example.com`, stop working properly. Replace them first.[^5]
- Do not count on it to stop SSH. Acquia says so plainly for Federated Authentication, its other sign-on feature,[^8] and the Acquia SSO page does not mention SSH keys. See [when someone leaves](doc:acquia/admin/add-users#when-someone-leaves).

## Two-step verification without SSO

This is a setting on each application, so repeat it for every one. An Owner or Administrator opens the application, then **Security → Edit settings**, and sets **Two-step verification** to **Enabled**. From then on everyone who opens that application needs an authenticator app.[^6]

## Access for scripts

The Cloud Platform API uses a key and secret that a user creates in their account under **API Tokens → Create Token**. The secret is shown only once. The access token you exchange it for lasts five minutes, so a script has to fetch a new one as it runs.[^7]

The key belongs to the person who made it. For automation, use a separate account with a narrow role, or the job stops when that person leaves.
