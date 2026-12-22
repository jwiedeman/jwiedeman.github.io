---
title: Roles and permissions
summary: What the default author, editor, webmaster and admin groups can do, which userrole opens which feature, and how to limit a group to one folder.
status: proven
checked: 2026-12-22
sources:
  - url: https://docs.content.bloomreach.com/content/user-management/users-and-roles
    quotes:
      - 'Request publication of documents and experience pages'
      - 'Publish documents and experience pages directly'
      - 'Create channels (if blueprints are configured)'
      - 'Modify page templates in a channel'
      - 'Publish channel'
      - 'Modify system configuration (through the Console)'
  - url: https://docs.content.bloomreach.com/about/for-architects/security-architecture/userroles
    quotes:
      - 'Implies all standard userroles required for a default webmaster user or group.'
      - 'xm.cms.user xm.dashboard.user xm.channel.webmaster xm.project.editor xm.targeting.editor'
      - 'xm.cms.user xm.dashboard.user xm.content.editor xm.channel.viewer xm.project.editor'
      - 'The xm.report.user userrole is not automatically included in any default xm.default-user.* userroles or groups.'
      - 'Experience Manager: xm.channel.user'
      - 'Content Audiences: xm.targeting.user'
      - 'Allows administration of users and groups; implies xm.security.viewer.'
      - 'xm.console.user xm.repository.admin xm.security.user-admin xm.security.application-admin'
      - 'xm.cms.user xm.dashboard.user xm.content.admin xm.channel.admin xm.project.admin xm.targeting.editor xm.form.user xm.repository.admin xm.security.user-admin xm.security.application-admin'
      - 'Document Types: xm.system.admin'
      - 'Projects: xm.project.user'
      - 'Allows unlocking content locked by another user through the admin role; implies xm.content.editor.'
  - url: https://docs.content.bloomreach.com/about/for-architects/security-architecture/groups
    quotes:
      - 'Members can edit HST configuration and configure channels.'
      - 'Members have CMS administrative privileges.'
      - 'Every logged-in user is automatically a member of this group.'
  - url: https://docs.content.bloomreach.com/about/for-architects/security-architecture/default-author---editor-setup
    quotes:
      - 'Authors cannot publish documents or take them offline.'
      - 'Both can create folders, create new documents, move, rename, and copy documents.'
      - 'In earlier versions, authors had more restricted permissions'
      - 'Editors cannot modify channels by default.'
  - url: https://docs.content.bloomreach.com/about/security/authorization-use-cases/grant-access-to-one-channel
    quotes:
      - 'Assigning these default user roles to the French groups would grant access to non-French documents'
      - 'required for writing to asset and gallery documents'
  - url: https://docs.content.bloomreach.com/about/security/core-security/custom-author---editor-setup
    quotes:
      - 'Use the existing userroles and create custom groups that do not have the global xm.default-user.author or xm.default-user.editor roles.'
      - 'If not, new deployments may remove custom domains, domain rules, or auth roles.'
      - 'reconcile them into the bootstrap configuration before the next deployment'
      - 'hipposys:value: /content/documents/subfolder'
  - url: https://docs.content.bloomreach.com/about/security/core-security/configure-the-unlock-document-for-non-admin-users
    quotes:
      - 'By default, only administrators can unlock documents.'
      - 'Granting the unlock privilege also grants publish and unpublish privileges.'
      - 'This approach makes the user an admin for all content, but does not grant access to Setup applications.'
  - url: https://docs.content.bloomreach.com/about/security/core-security/potentially-destructive-configuration
    quotes:
      - 'any members or user roles added at runtime are not overwritten'
order: 3
---

brXM starts with five groups that people can be put in:[^3]

| Group | Can do | Cannot do |
|---|---|---|
| `author` | Create and edit documents, images and folders; ask for publication[^1] | Publish or take offline[^4] |
| `editor` | All of that, and publish directly[^1] | Change a channel[^4] |
| `webmaster` | Create and publish channels, change their pages and templates[^1] | Edit documents: its userroles include none for content[^2] |
| `cms-admin` | Manage users and groups, and administer all content, channels and projects[^2] | [Open the Console](doc:bloomreach/admin/access-overview#three-doors-three-rights) or Document Types[^2] |
| `admin` | Everything, including the Console[^1] | |

Somebody who writes articles and also arranges pages needs both `editor` and `webmaster`. Everyone who logs in is also in `everybody`, which you do not manage.[^3]

Authors can rename and move documents, not only write them. Before version 14 they had fewer rights,[^4] so review who is in the group after upgrading from an old version.

## Userroles that open a feature

Give one of these to a person or group when a single feature is missing:[^2]

| Feature | Userrole |
|---|---|
| Experience manager | `xm.channel.user` |
| Projects | `xm.project.user` |
| Content Reports, which no default group has | `xm.report.user` |
| Audiences | `xm.targeting.user` |
| Manage users and groups | `xm.security.user-admin` |
| Document Types | `xm.system.admin` |

The ones that end in `.user` show the menu item. Seeing or changing what is behind it may need more.

`xm.system.admin` is far more than access to Document Types. It includes the Console, all rights in the repository, and the management of users and security.[^2] Give it only to somebody you would put in `admin`.

`xm.content.admin` lets a person release a document that a colleague left locked,[^2] which otherwise only administrators can do. It is a large grant for a small job: it makes them administrator of all content, including publishing.[^7]

## Limit a group to one folder

Do not start from the `author` or `editor` group. Their userroles cover all content, and adding a narrower rule does not take that away.[^5] Instead:

1. Create a group with only the userroles that open the applications, such as `xm.cms.user`, `xm.dashboard.user` and `xm.content.user`.[^6]
2. Add a security domain that selects the folder and gives the group a role there. This is Bloomreach's pattern, for `/hippo:configuration/hippo:domains`:[^6]

```yaml
/content-subfolder:
  jcr:primaryType: hipposys:domain
  /content-domain:
    jcr:primaryType: hipposys:domainrule
    /content-and-descendants:
      jcr:primaryType: hipposys:facetrule
      hipposys:equals: true
      hipposys:facet: jcr:path
      hipposys:type: Reference
      hipposys:value: /content/documents/subfolder
  /editor:
    jcr:primaryType: hipposys:authrole
    hipposys:groups: [news-editors]
    hipposys:role: editor
```

3. Cover images and assets too. They live in other folders (`/content/gallery` and `/content/assets`), and uploading there also needs a `readwrite` role.[^5] Forget this and the group can write articles but not add pictures.

## Keep changes after a deployment

Security domains count as project configuration. If you add one only on the live server, the next deployment may remove it.[^6] Have a developer add the same change to the project. For groups defined in the project, the members and userroles need the `system` category in the YAML, so that a release does not overwrite people added since.[^8]
