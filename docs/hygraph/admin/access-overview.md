---
title: How access works
summary: People, organization owners, API tokens, public access and Hygraph support each have their own way into a project, and removing one leaves the others open.
status: proven
checked: 2026-12-22
sources:
  - url: https://hygraph.com/docs/admin-guides/organization/organizations-overview
    quotes:
      - "To work in a project in an organization, you need both an organization role and project roles in that project."
      - "Organizations are set up for enterprise customers."
      - "Projects outside organizations live in My Projects, with their own Owner, invitations, and billing."
      - "Hobby projects can't be created in an organization"
  - url: https://hygraph.com/docs/admin-guides/organization/organization-roles
    quotes:
      - "Join a project by choosing project roles for yourself"
      - "Hygraph recommends making at least two people Owners."
      - "Members, project access, and projects."
      - "Everything, including settings, billing, and other Owners and Admins."
  - url: https://hygraph.com/docs/developer-guides/api-access/permanent-auth-tokens
    quotes:
      - "A token belongs to the project, not to the person who created it."
      - "the token keeps working until you delete it"
      - "The default token can change your schema. Don't use it in a frontend"
      - "Anyone who has the token can use every permission on it. Keep it on your server, and don't put it in client-side code."
      - "It invalidates every JWT issued for the token, so every app that uses it stops working."
      - "To copy a token, do one of the following"
  - url: https://hygraph.com/docs/developer-guides/api-access/public-content-api-access
    quotes:
      - "GraphQL introspection is on, so they can also see your schema"
      - "A new project has no public content permissions"
      - "To open these settings, go to Project Settings > Access > Content API."
      - "Don't give unauthenticated requests Create, Update, Delete, Publish, or Unpublish."
      - "Do this in each environment that has them."
  - url: https://hygraph.com/docs/developer-guides/api-access/third-party-authentication
    quotes:
      - "Under Connected apps, click Revoke next to the app."
  - url: https://hygraph.com/docs/admin-guides/project/manage-project-info
    quotes:
      - "Support access grants the Hygraph support team read-only access to your project"
      - "Support access stays on until you turn it off yourself."
      - "To access it, go to Project Settings > General > Project."
  - url: https://hygraph.com/docs/admin-guides/project/audit-logs
    quotes:
      - "Audit Logs are an Enterprise pricing feature."
      - "On eligible projects, Audit Logs are visible for the Owner & Admin role."
      - "We won't include the payload for content changes."
      - "creating a custom role with the \"Can view Audit Logs\" permission"
  - url: https://hygraph.com/pricing
    quotes:
      - "Audit Log Retention Period - - 90 days"
  - url: https://hygraph.com/docs/editor-guides/basic-navigation/access-hygraph
    quotes:
      - "SSO is an Enterprise feature"
      - "Hygraph detects that your company uses SSO and sends you to your company's login page."
  - url: https://hygraph.com/docs/developer-guides/api-access/api-access-overview
    quotes:
      - "where your app acts on behalf of a signed-in Hygraph user"
      - "Only third-party authentication tells Hygraph who made a change."
order: 1
---

To find out who can reach a Hygraph project, check each of these. They work separately.

| Way in | What it gives | Where to look |
|---|---|---|
| Project member | One or more [project roles](doc:hygraph/admin/roles) | [[fact:hygraph#members_path]] |
| Organization Owner or Admin | The right to join any project in the organization, with roles they choose themselves[^2] | The organization's **Settings → Members** |
| Permanent Auth Token | Whatever the token was given, for anyone who holds it[^3] | [[fact:hygraph#tokens_path]] |
| Public access | Content, without any login[^4] | **Project Settings → Access → Content API** |
| Connected app | Acts as a signed-in Hygraph user[^10] | The user's own account settings, under **Connected apps**[^5] |
| Hygraph support | Read-only access, until somebody turns it off[^6] | **Project Settings → General → Project** |

## Projects with and without an organization

An organization puts several projects under one team and one bill. Hygraph sets them up for Enterprise customers. All other projects have their own Owner, invitations and billing.[^1]

This decides who can do what. In an organization, a person needs an organization role and, separately, a role in each project.[^1] The organization roles are Owner (everything), Admin (people and projects) and Member (nothing beyond the projects they are given). Hygraph recommends at least two Owners.[^2]

An Owner or Admin who does not appear in a project's member list can still add themselves to it.[^2] Count them when you list who has access.

## API tokens

A token belongs to the project, not to the person who made it. It keeps working until someone deletes it, so [removing a person](doc:hygraph/admin/add-users#remove-someone) does not stop a token they copied.[^3]

- Make one token for each site or service. Deleting a token breaks everything that uses it.[^3]
- **Generate default PAT** makes a token that can change your models. Do not use it for a website.[^3] Click **Add token** and give it only Read.
- Keep tokens on the server. In browser code, anyone can copy them.[^3]

## Public access

A new project gives nothing to visitors without a token. Once you allow public reads, anyone with the endpoint can read that content and can also see your whole schema, including model names.[^4] Never name a model after something secret.

Allow only Read. With public write permissions, anyone with the endpoint could change your content. There is no single off switch: to close public access, delete or turn off its permissions in every environment.[^4]

## Single sign-on

This is an Enterprise feature. People enter their work email at the normal login page, and Hygraph sends them to the company's login.[^9] It controls how people sign in. Tokens and public access do not pass through it.

## See who did what

Audit logs are an Enterprise feature, visible to Owners, Admins and any custom role given "Can view Audit Logs".[^7] They are kept for 90 days.[^8] For content, the log says that an entry changed but not what changed.[^7] Changes made with a token are not tied to a person,[^10] which is another reason to have one token per service.
