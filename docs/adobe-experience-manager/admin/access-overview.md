---
title: How access works
summary: On the Cloud Service, a product profile in Adobe's Admin Console lets a person in, and a group inside AEM decides what they can do. Most people need both.
status: proven
checked: 2026-12-22
sources:
  - url: https://experienceleague.adobe.com/en/docs/experience-manager-learn/cloud-service/accessing/aem-users-groups-and-permissions
    quotes:
      - 'Assigning a product profile in Admin Console is necessary but not sufficient'
      - 'correct AEM-local group membership has no effect if the user was never granted an Admin Console product profile for the environment'
      - 'Explicit deny rules take precedence over allow rules.'
      - 'compare their effective ACLs (Tools > Security > Permissions, or the Repository Browser), not just their group membership lists'
      - 'treat IMS-synced groups purely as entry points that map administrator console assignments into AEM'
  - url: https://experienceleague.adobe.com/en/docs/experience-manager-cloud-service/content/onboarding/concepts/aem-cs-team-product-profiles
    quotes:
      - 'two Product Instances appear per environment, containing Product Profiles for author and publish, respectively'
      - 'Intended for unrestricted access to AEM author and publish environment features.'
      - 'Intended for very limited access to AEM author environment features. Users in this product profile will be members of the "Contributors" AEM group'
      - 'The AEM group permissions should be configured in AEM with the desired access level.'
      - 'Changing the name of the AEM Administrators product profile removes administrator rights from all users assigned to that profile.'
      - 'Every user assigned to an AEM as a Cloud Service product profile has read-only access to Cloud Manager'
      - 'users must belong to one of two product profiles: AEM Users or AEM Administrators. Permissions to administer Cloud Manager do not suffice.'
      - 'Environments created before early April 2024 are missing the Org-Level product instance described in sections above, as well as certain product profiles.'
      - 'In this role, you have the permission to add or update an environment, run any pipeline, and deploy code to an AEM environment, or run code quality checks.'
      - 'In this role, you have the permission to generate personal access tokens to access git.'
  - url: https://experienceleague.adobe.com/en/docs/experience-manager-cloud-service/content/security/ims-support
    quotes:
      - 'It does not offer support for external end users of customer sites like site visitors.'
      - 'Customers can use their own SAML 2 compliant Identity Providers'
      - 'You can manually create users in Admin Console, upload a .csv file, or sync users from the customer''s enterprise Active Directory.'
      - 'In AEM, the User Groups synced from IMS can be added as members to existing local groups, like DAM Users.'
  - url: https://experienceleague.adobe.com/en/docs/experience-manager-learn/cloud-service/debugging/debugging-aem-as-a-cloud-service/developer-console
    quotes:
      - 'Sometimes it can take up to 30 minutes for the Adobe IMS Product Profile membership to sync into AEM as a Cloud Service.'
  - url: https://experienceleague.adobe.com/en/docs/experience-manager-65/content/security/security
    quotes:
      - 'Group responsible for content editing. Requires read, modify, create, and delete permissions.'
      - 'Does not allocate any privileges for access to the /content tree itself.'
      - 'Group that is allowed to edit tags.'
      - 'Authorizes user administration, that is, the right to create users and groups.'
      - 'Group that is allowed to create and modify workflow models.'
      - 'A user participating in a workflow must be a member of group workflow-users.'
      - 'Even if you set a ''deny-everyone'' on a node, the administrators can still access the node'
      - 'Do not assign permissions directly to users. Assign them only to groups.'
      - 'Always use Allow statements to specify the group''s rights (wherever possible). Avoid using a Deny statement.'
      - 'the Deny statements from one group may cancel the Allow statement from another group or the opposite way'
      - 'Default password: admin'
  - url: https://experienceleague.adobe.com/en/docs/experience-manager-65/content/security/ims-config-and-admin-console
    quotes:
      - 'This feature is available to Adobe Managed Services customers only.'
  - url: https://experienceleague.adobe.com/en/docs/experience-manager-65/content/security/cug
    quotes:
      - 'Go to Tools - Security from the AEM homescreen.'
      - 'Closed User Groups (CUGs) are used to limit access to specific pages that reside within a published internet site.'
  - url: https://experienceleague.adobe.com/en/docs/experience-manager-cloud-service/content/sites/authoring/page-editor/templates
    quotes:
      - 'This is a specific author who is member of the group template-authors'
  - url: https://experienceleague.adobe.com/en/docs/experience-manager-cloud-service/content/implementing/developing/generating-access-tokens-for-server-side-apis
    quotes:
      - 'Service Account (JWT) credentials are deprecated in favor of OAuth Server-to-Server.'
      - 'An IMS organization administrator who is also a member of the AEM Users or AEM Administrators product profile on AEM Author must create the technical account.'
      - 'The client secret is shown only to the user who creates it, at creation time.'
      - 'Customers can create up to 20 technical accounts. Deleted accounts count toward this limit.'
      - 'A local development access token is valid for a maximum of 24 hours.'
order: 1
---

## AEM as a Cloud Service: two locks

1. **A product profile in Adobe's Admin Console** lets a person log in to one environment.
2. **A group inside AEM** decides what they can do there.

A group does nothing for a person who has no profile, and a profile alone leaves most people unable to do their work.[^1] The exception is the AEM Administrators profile, which brings full rights with it.[^2] Someone who can open Cloud Manager but not AEM is missing the profile: Cloud Manager roles do not open AEM.[^2]

Author and publish servers have separate sets of profiles in every environment, so adding a person to production does not add them to staging. These are the ones for Sites:[^2]

| Profile on the author server | What it gives |
|---|---|
| AEM Administrators | Everything, on author and publish |
| AEM Users | Very little. Members land in AEM's Contributors group |
| AEM Sites Content Managers | Membership of a group in AEM whose permissions you have to set yourself |

Adobe says that everyone needs AEM Users or AEM Administrators to get in, so give a content manager AEM Users as well. Environments created before April 2024 may lack some of the newer profiles until someone adds them in Cloud Manager.[^2]

**Never rename the AEM Administrators profile.** Everyone in it loses administrator rights.[^2]

### Give someone access

1. In the Admin Console, add the person to a product profile of the right environment. You can also upload a CSV file or sync from Active Directory.[^3]
2. In AEM, make the group that comes across from the Admin Console a member of a local group that has the permissions, such as DAM Users.[^3] Adobe advises against giving permissions to the synced group itself.[^1]
3. Wait. A new membership can take up to 30 minutes to arrive.[^4]

Company single sign-on works through any SAML 2 identity provider. This login is for your staff only, not for visitors who log in to your website.[^3]

## AEM 6.5

Self-hosted AEM keeps its own users and groups, under **Tools → Security**.[^7] Admin Console login is only for Adobe Managed Services customers.[^6] A new installation has an `admin` user with the password `admin`.[^5] Change it first.

## Groups that come with AEM

Adobe lists these for 6.5:[^5]

| Group | For |
|---|---|
| `administrators` | Full access. Deny rules do not stop them |
| `content-authors` | Editing content |
| `contributor` | The basics only. Access to pages under `/content` has to be added |
| `dam-users` | Uploading and sharing assets |
| `tag-administrators` | Editing AEM's content tags, which are not marketing tags |
| `user-administrators` | Creating users and groups |
| `workflow-editors` | Changing workflow models |
| `workflow-users` | Taking part in a workflow. People have to be added by hand |

Give permissions to groups, never to single users, and avoid deny rules.[^5] On the Cloud Service, a deny beats an allow from any other group.[^1] Adobe's 6.5 guide is less certain: it says either one may cancel the other, depending on the order in which they are applied.[^5] When two people in the same groups see different things, compare their real permissions under **Tools → Security → Permissions** and look for one.[^1]

## Who can add a tracking script?

Not a content author. The main [ways to add a script](doc:adobe-experience-manager/setup/add-scripts) need one of these:

- **A code change.** On the Cloud Service, someone with the Developer role in Cloud Manager can reach the code, and a Deployment Manager can run the pipeline.[^2]
- **A change to a page policy**, which a member of `template-authors` can make.[^8] It can only load a client library that a developer has already deployed.

If an agency manages your tags, access to the tag manager is enough. It does not need an AEM account.

## Access for other systems

On the Cloud Service, create a technical account in the AEM Developer Console with OAuth Server-to-Server credentials. Only an administrator of your Adobe organization who also has an AEM profile on the author server can do this. The older JWT type is deprecated. The secret is shown once, and only to the person who creates it. There is a limit of 20 accounts, and deleted ones count, so do not create one per test. For a quick test, use a local development token, which lasts at most 24 hours.[^9]

## Pages only some visitors may see

That is a Closed User Group, set in the page's properties.[^7] It has nothing to do with staff access.
