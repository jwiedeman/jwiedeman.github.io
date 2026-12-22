---
title: How access works
summary: "Self-hosted Sitecore combines roles, which open tools, with access rights set on each content item. SitecoreAI adds the Cloud Portal on top, and its published content is not protected at all."
status: proven
checked: 2026-12-22
sources:
  - url: https://doc.sitecore.com/xp/en/developers/105/platform-administration-and-architecture/the-security-roles.html
    quotes:
      - 'With this role, the user can log in to Sitecore Desktop, but cannot access any applications.'
      - 'All of the other Sitecore client roles are members of the Sitecore Client Users role'
      - 'the Sitecore Client Authoring and Sitecore Client Users roles are also assigned automatically'
      - 'This role is not a member of the Author and Authoring roles, so it does not allow users to edit items.'
      - 'This role has access to Incremental publish, Smart publish, and Publish related items.'
      - 'This role has access to republish in addition to the same access rights as the Sitecore Client Publishing role.'
      - 'Gives the user access to the Campaign Creator, Marketing Control Panel, and Experience Analytics applications.'
      - 'Members of this role can create and edit test variations.'
      - 'Members of this role can create and edit personalization rules.'
      - 'Gives the user access to maintain users, roles, and domains'
      - 'Users that are not members of the Publishing role can still publish but only using the automatic publishing features associated with Workflows.'
  - url: https://doc.sitecore.com/xp/en/developers/105/platform-administration-and-architecture/the-access-rights.html
    quotes:
      - 'You can assign access rights to an account on an item level.'
      - 'Controls whether a user can see an item in the content tree and/or on the published website'
      - 'This command also deletes all child items, even if the Delete access right has been denied for the account for one or more of the subitems.'
      - 'Controls whether a user can view a specific language version of an item in the Sitecore Clients. Does not influence the web site.'
  - url: https://doc.sitecore.com/xp/en/developers/105/platform-administration-and-architecture/the-inheritance-access-right.html
    quotes:
      - 'By default, an item inherits the access rights that are assigned to the items that are higher up the content tree'
      - 'An Inheritance access right that is denied to a role or a user overrules the Inheritance access rights specified on other roles or users.'
      - 'Access rights explicitly granted for an item, on either a user or a role, overrule the Inheritance access rights'
      - 'Explicitly assigned access rights on a user account overrule explicitly assigned access rights on a role that the user is a member of.'
      - 'To see the details of how access rights have been granted or denied for a specific item, you can click the access right'
  - url: https://doc.sitecore.com/xp/en/developers/105/platform-administration-and-architecture/security-domains.html
    quotes:
      - 'contains the user accounts that correspond to the visitors to the website'
      - 'contains all the users who can access the Sitecore clients'
  - url: https://doc.sitecore.com/xp/en/developers/105/platform-administration-and-architecture/the-user-accounts.html
    quotes:
      - 'if this field is selected, the user can access everything regardless of their security settings'
      - 'you must change the password of the Admin user'
  - url: https://doc.sitecore.com/xp/en/developers/105/platform-administration-and-architecture/create-a-user.html
    quotes:
      - 'on the Sitecore Launchpad, click User Manager'
      - 'in the Users group, click New'
  - url: https://doc.sitecore.com/portal/en/developers/sitecore-cloud-portal/portal-administration/roles.html
    quotes:
      - 'People with the Organization Owner or Organization Admin role automatically have the highest role for all apps in the organization.'
      - 'By default, an Organization User does not have access to any apps in the organization and needs to be assigned app roles.'
      - 'We strongly recommend that you have more than one Organization Owner'
  - url: https://doc.sitecore.com/sai/en/developers/sitecoreai/user-security/users-roles-and-domains/creating-users-in-sitecoreai.html
    quotes:
      - 'you must invite them to your Sitecore Cloud Portal organization and give them access to your app'
      - 'The User role has the same access rights as a Sitecore Client Content Reader by default.'
      - 'can also create and manage Forms'
      - 'You must remove the team member or change their role from the Sitecore Cloud Portal.'
      - 'either use the Access Management section of the Settings tab or use claims mapping'
      - 'set both the User name and Email to an email address that you will use later'
  - url: https://doc.sitecore.com/sai/en/developers/sitecoreai/user-security/users-roles-and-domains/assign-sitecoreai-roles-with-claims-mapping.html
    quotes:
      - 'Roles added through claims mapping are not visible in the Role Manager or User Manager.'
  - url: https://doc.sitecore.com/sai/en/developers/sitecoreai/experience-edge/limitations-and-restrictions-of-experience-edge.html
    quotes:
      - "Experience Edge doesn't enforce security constraints on Sitecore content. You must apply publishing restrictions to avoid publishing content that you do not want to be publicly accessible."
  - url: https://doc.sitecore.com/sai/en/developers/sitecoreai/sitecoreai/limitations-and-restrictions.html
    quotes:
      - 'Marketing applications, including Experience Analytics, Experience Profile'
order: 1
---

In self-hosted XM and XP, a person needs two things. A **role** opens a tool, such as publishing or analytics. An **access right** on a content item, or on something above it in the tree, says what they can do to that item. Someone who can open the Content Editor but cannot change an item may have the first without the second.

SitecoreAI keeps that system and puts another in front of it, the [Cloud Portal](#sitecoreai-start-in-the-cloud-portal). The next two sections were checked in the documentation for XP 10.5.

## Roles that open tools

Accounts are grouped in domains. `sitecore` holds the people who use the editing tools, and `extranet` holds visitors to the website.[^4] These are the built-in roles you will use most:[^1]

| Role | Gives |
|---|---|
| Sitecore Client Users | Login and nothing else. Every other Sitecore Client role includes it |
| Author | Editing content and media. Includes Client Authoring and Client Users |
| Designer | Changing layout. It does not allow editing items |
| Sitecore Client Publishing | Incremental and smart publish |
| Sitecore Client Advanced Publishing | The same, plus republish |
| Analytics Reporting | Experience Analytics, Campaign Creator and the Marketing Control Panel |
| Analytics Testing | Creating and editing test variations |
| Analytics Personalization | Creating and editing personalization rules |
| Sitecore Client Account Managing | Managing users, roles and domains |

Leaving out the publishing role does not stop a person from publishing. A workflow that publishes automatically still does it for them.[^1]

To add someone, open **User Manager** from the Launchpad and click **New** in the **Users** group.[^6] An account with the **Administrator** field selected ignores every other setting,[^5] so keep that for the few who need it, and change the password of the supplied `sitecore\admin` account.[^5]

## Rights on items

Rights such as Read, Write, Create, Delete and Rename are set per item, for a user or a role.[^2] Items inherit them from above.[^3] When settings disagree:[^3]

- a right granted on the item itself beats a denied inheritance
- a right set on the user beats one set on a role the user has
- inheritance denied to one role beats inheritance allowed to another

Set rights on roles, never on people. A right on a person wins silently and stays when their role changes. To find out why someone can or cannot do something, open the **Access Viewer** and click the right in question. It explains where the answer came from.[^3]

Three effects surprise people:[^2]

- **Read** also applies to the published website, so denying it can hide a page from visitors.
- **Language Read** applies only to the editing tools. It does not hide a language on the website.
- **Delete** on a parent removes all its children, including those where Delete is denied.

## SitecoreAI: start in the Cloud Portal

People are invited to an organization in the Cloud Portal and given access to an app. Their Sitecore account is created when they first log in.[^8] Organization Owners and Organization Admins get the highest role in every app, while an Organization User gets none until you assign one.[^7] Keep at least two Owners, as Sitecore itself advises.[^7]

| App role | Gives |
|---|---|
| User | Read access to content, until you add more |
| Advanced User | The same, plus creating and managing forms |
| Admin | Everything. It can be removed only in the Cloud Portal |

These app roles are a starting point.[^8] To let someone edit or publish, add security roles under **Settings**, in **Access Management**. To prepare an account before the invitation, create it in User Manager with the email address as the user name.[^8]

With single sign-on, roles can come from your identity provider instead. Those roles are not shown in Role Manager or User Manager,[^9] so an account that looks empty there may not be.

The analytics roles above belong to XP. SitecoreAI has no Experience Analytics or Marketing Control Panel.[^11]

## Published SitecoreAI content has no access control

Experience Edge, which serves published content, ignores Sitecore's security settings.[^10] Denying Read hides an item from editors but not from anyone who can query the API. Do not publish members-only or confidential items. Set publishing restrictions on them, and serve protected content from a system that checks who is asking.
