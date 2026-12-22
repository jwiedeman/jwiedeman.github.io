---
title: Roles and permissions
summary: 'What each Ghost staff role can and cannot do, including two limits the role names hide.'
status: proven
checked: 2026-12-22
sources:
  - url: https://github.com/TryGhost/Ghost/blob/v6.85.1/ghost/core/server/auth/permissions/permissions-data.ts
    quotes:
      - 'source of truth for permission checks'
      - 'Owner is not listed: it has no permissions of its own'
      - 'Contributor: { post: [''browse'', ''read'', ''edit'', ''add'', ''destroy''], setting: [''browse'', ''read''],'
      - 'Author: { post: [''browse'', ''read'', ''edit'', ''add'', ''destroy''], setting: [''browse'', ''read''],'
      - 'Administrator: { db: ''all'', content_import: ''all'', mail: ''all'', notification: ''all'', post: ''all'', setting: ''all'','
      - 'tag: [''browse'', ''read'', ''add''], user: [''browse'', ''read''],'
  - url: https://ghost.org/help/managing-your-team/
    quotes:
      - 'Contributors can create and edit their own draft posts, but they are unable to edit the drafts of others, or publish posts.'
      - 'Trusted staff users who can write, edit, and publish their own posts.'
      - 'Editors can do everything that an Author can do, but they can also edit and publish the posts of others. Editors can also invite new Contributors and Authors to the site.'
      - 'Administrators have full access to invite, manage, or remove any other site user, and import, view, and manage members.'
  - url: https://github.com/TryGhost/Ghost/blob/v6.85.1/ghost/core/server/models/relations/authors.js
    quotes:
      - '} else if ((isContributor || isAuthor) && isDestroy) { hasUserPermission = Boolean(postModel) && isPrimaryAuthor();'
      - '} else if (isAuthor && isEdit) { hasUserPermission = isCoAuthor() && !isChangingAuthors();'
  - url: https://github.com/TryGhost/Ghost/blob/v6.85.1/clients/admin/src/editor/settings/post-settings-sidebar.tsx
    quotes:
      - 'Owner, Administrator and Editor manage featured and access.'
      - 'const canTag = !!currentUser && !isContributorUser(currentUser);'
      - '''code-injection'': <MemoCodeInjectionSection postType={postType} session={session} />,'
      - 'The authors field is hidden from Authors and Contributors alike.'
  - url: https://github.com/TryGhost/Ghost/blob/v6.85.1/clients/admin-x-framework/src/api/users.ts
    quotes:
      - 'Owner, Admin, or Super Editor can manage members'
      - 'Owner, Admin or Editor can manage tags'
  - url: https://ghost.org/help/managing-staff-user-profiles/
    quotes:
      - 'There is only ever one owner user of a Ghost site which cannot be deleted.'
      - 'The owner user has all of the same permissions as the admin with some exceptions, for example, access to billing details if using Ghost(Pro).'
  - url: https://github.com/TryGhost/Ghost/blob/v6.85.1/ghost/core/server/models/post.js
    quotes:
      - 'hasUserPermission = !isChanging(''status'') && isDraft();'
      - 'only allow contributor to destroy their own draft posts'
      - 'hasUserPermission = !isChanging(''visibility'');'
  - url: https://github.com/TryGhost/Ghost/blob/v6.85.1/clients/admin/src/settings/layout/main-content.tsx
    quotes:
      - 'Contributors/Authors only see their profile modal'
      - '<Users highlight={false} keywords={EMPTY_KEYWORDS} />'
  - url: https://github.com/TryGhost/Ghost/blob/v6.85.1/clients/admin/src/settings/advanced/labs/beta-features.tsx
    quotes:
      - 'Allows newly-assigned editors to manage members and comments in addition to regular roles.'
      - 'title="Enhanced Editor role (beta)"'
  - url: https://github.com/TryGhost/Ghost/blob/v6.85.1/clients/admin/src/settings/general/invite-user-modal.tsx
    quotes:
      - 'if the editor beta is enabled, replace the editor role option with super editor options'
      - 'that doesn''t automatically convert their editors'
      - 'label: ''Editor (beta mode)'','
  - url: https://docs.ghost.org/security
    quotes:
      - 'Privilege escalation as result of trusted users publishing arbitrary JavaScript'
      - 'A basic feature of Ghost as a CMS is to allow content creators to make use of scripts'
order: 3
---

Pick the lowest role that covers the job. Details beyond Ghost's help pages were read from the code of Ghost 6.85.1, where one file lists the rights of each role and the Owner bypasses it.[^1]

| | Contributor | Author | Editor | Administrator | Owner |
|---|---|---|---|---|---|
| Write own drafts[^2] | Yes | Yes | Yes | Yes | Yes |
| Publish own posts[^2] | No | Yes | Yes | Yes | Yes |
| Edit and publish other people's posts[^2] | No | Only as co-author[^3] | Yes | Yes | Yes |
| Tag a post[^4] | No | Yes | Yes | Yes | Yes |
| Set who can read a post[^4] | No | No | Yes | Yes | Yes |
| Rename or delete tags[^5] | No | No | Yes | Yes | Yes |
| Invite staff[^2] | No | No | Authors and Contributors | All but the Owner | All but the Owner |
| See and manage members[^5] | No | No | Beta only | Yes | Yes |
| Change site settings, theme and integrations[^1] | No | No | No | Yes | Yes |
| Ghost(Pro) billing[^6] | No | No | No | No | Yes |

## Contributor

For guest writers whose work someone else checks. A Contributor loses access to editing the moment the post is no longer a draft, and can delete only their own drafts.[^7] They cannot add tags,[^4] so whoever publishes the post has to. On Ghost(Pro), Contributors [do not count towards the staff limit](doc:ghost/admin/add-users#staff-limits-by-plan).

## Author

Authors publish without review. Two limits are easy to miss:

- They cannot change a post's access level,[^7] and do not see the setting.[^4] If your posts are for paying members, an Editor has to set that, or the site default has to be right.
- Someone added as second author can edit the post but not delete it. Among Authors, only the one named first can.[^3]

## Editor

Editors run the content but not the site. In Settings they see only the staff list.[^8] They cannot see members, so an Editor cannot look up a subscriber's problem.

A beta changes that. **Settings → Advanced → Labs → Beta features → Enhanced Editor role (beta)** lets Editors manage members and comments.[^9] It applies to people given the role afterwards. Existing Editors stay as they were until you assign them again, now as **Editor (beta mode)**.[^10] While it is on, the ordinary Editor role is not offered for new invitations.[^10]

## Administrator and Owner

An Administrator can do everything except what belongs to the Owner, such as Ghost(Pro) billing. There is always exactly one Owner, and that account cannot be deleted.[^6] [Hand over ownership](doc:ghost/admin/access-overview#staff-roles) before the person leaves.

## Every role can add scripts to a post

The code injection fields in post settings are shown to all roles, Contributors included, while access and tags are held back.[^4] Whoever publishes a Contributor's draft should open **Code injection** first and read what is there. Ghost treats this as intended: staff are trusted to publish JavaScript, and it does not count as a security fault.[^11]
