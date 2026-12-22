---
title: Roles and permissions
summary: What each Bolt role can do by default, how the three permission layers combine, and how to stop editors from publishing.
status: proven
checked: 2026-12-22
applies_to: Bolt 6
sources:
  - url: https://github.com/bolt/project/blob/HEAD/config/packages/security.yaml
    quotes:
      - "ROLE_DEVELOPER: [ ROLE_ADMIN, ROLE_CAN_SWITCH_USER ] ROLE_ADMIN: [ ROLE_CHIEF_EDITOR ] ROLE_CHIEF_EDITOR: [ ROLE_EDITOR ] ROLE_EDITOR: [ ROLE_USER ]"
      - "ROLE_WEBSERVICE: [ ]"
  - url: https://github.com/bolt/project/blob/HEAD/config/bolt/permissions.yaml
    quotes:
      - "assignable_roles: [ROLE_DEVELOPER, ROLE_ADMIN, ROLE_CHIEF_EDITOR, ROLE_EDITOR, ROLE_USER, ROLE_WEBSERVICE]"
      - "clearcache: [ ROLE_CHIEF_EDITOR ]"
      - "bulk_operations: [ ROLE_CHIEF_EDITOR ]"
      - "media_edit: [ ROLE_CHIEF_EDITOR ]"
      - "dashboard: [ IS_AUTHENTICATED_REMEMBERED ]"
      - "managefiles:files: [ ROLE_EDITOR ]"
      - "upload: [ ROLE_EDITOR ]"
      - "list_files:files: [ ROLE_EDITOR ]"
      - "managefiles:themes: [ ROLE_ADMIN ]"
      - "user:edit: [ ROLE_ADMIN ]"
      - "extensions: [ ROLE_ADMIN ]"
      - "api:post: [ ROLE_WEBSERVICE ]"
      - "contenttype-default: edit: [ ROLE_EDITOR, CONTENT_OWNER ] create: [ ROLE_EDITOR ]"
      - "contenttype-base: edit: [ ROLE_CHIEF_EDITOR ] create: [ ROLE_CHIEF_EDITOR ] change-status: [ ROLE_CHIEF_EDITOR ]"
      - "delete: [ ROLE_CHIEF_EDITOR ]"
      - "granted through contenttype-base cannot be revoked here, merely"
      - "if the permission is not mentioned, the # corresponding entry in contenttype-default applies."
      - "Note change-ownership is available as a setting but is not implemented in the bolt admin at the moment"
  - url: https://github.com/bolt/docs/blob/5.2/docs/configuration/permissions.md
    quotes:
      - "the `contenttype-base`, `contenttype-default`, and `contenttypes` sections"
      - "`CONTENT_OWNER` is assigned automatically by Bolt"
      - "Ownership of a content item defaults to the user who created it"
      - "you can lock yourself out"
      - "This means they can give themselves roles with more permissions"
      - "`ROLE_DEVELOPER` can 'switch user'"
  - url: https://github.com/bolt/core/blob/6.1.10/src/Controller/Backend/ContentEditController.php
    quotes:
      - "// deny if we detect the status field being changed if ($originalStatus !== $content->getStatus()) { $this->denyAccessUnlessGranted(ContentVoter::CONTENT_CHANGE_STATUS, $content); }"
  - url: https://github.com/bolt/core/blob/6.1.10/src/Entity/Content.php
    quotes:
      - "// Content is new. Set the default status. $this->setStatus($this->contentTypeDefinition->get('default_status', 'published'));"
  - url: https://github.com/bolt/docs/blob/5.2/docs/contenttypes/intro.md
    quotes:
      - "Use this to set the default status for new records in this ContentType, i.e. `published`, `held`, `draft` or `timed`."
  - url: https://github.com/bolt/core/blob/6.1.10/src/Command/AddUserCommand.php
    quotes:
      - "are non-assignable and will be ignored"
order: 3
---

Each role includes everything below it in this table, except `ROLE_WEBSERVICE`, which stands alone.[^1] These are the defaults of a new project:[^2]

| Role | Adds |
|---|---|
| `ROLE_DEVELOPER` | Switching to another user's account[^3] |
| `ROLE_ADMIN` | Users, configuration files, templates, the extensions list, the log |
| `ROLE_CHIEF_EDITOR` | Changing the status of content, deleting it, bulk actions, media details, clearing the cache |
| `ROLE_EDITOR` | Creating content, editing **everyone's** content, uploading files |
| `ROLE_USER` | The dashboard, and nothing to edit |
| `ROLE_WEBSERVICE` | Writing and deleting through the API |

Someone who may edit users can also give themselves a higher role,[^3] so treat `user:edit` as full control.

## Where permissions are set

Two files matter. `config/bolt/permissions.yaml` says what a role may do. `config/packages/security.yaml` says which role includes which. The roles of each person are in the database.

For content, `permissions.yaml` has three layers:[^2]

1. **`contenttype-base`** applies to every content type. What it grants cannot be taken away further down.
2. **`contenttypes`** holds rules for one content type. A rule here replaces the default for that action.
3. **`contenttype-default`** fills in for any action that the content type does not mention.

An empty list is not the same as a missing line. `edit: []` under a content type means that nobody gets it from this layer. Leaving `edit` out means that the default applies.[^2]

Because chief editors are in the base layer, you cannot keep them out of one content type. Replace them with `ROLE_ADMIN` in `contenttype-base`, and add them to `contenttype-default`. Without `ROLE_ADMIN` in the base layer, administrators lose the same access, because they only have it by including the chief editor.[^1]

## Let editors change only their own content

Bolt gives the author of an item the temporary role `CONTENT_OWNER`.[^3] Remove `ROLE_EDITOR` from the `edit` line, and only the author and the chief editors are left:

```yaml
contenttype-default:
    edit: [ CONTENT_OWNER ]
    create: [ ROLE_EDITOR ]
    change-ownership: [ CONTENT_OWNER ]
    view: [ ROLE_EDITOR ]
```

Plan for people who leave. The admin has no way to pass an item to another owner.[^2] After that, only chief editors can change it.

## Stop editors from publishing

By default an editor may not change the status of an existing item. New items are the gap. A new item starts with the `default_status` of its content type, which is `published` if the file does not say otherwise.[^5] Bolt only checks the permission when the status differs from that starting value.[^4] So an editor's new page goes live when it is first saved, and the editor cannot take it down again. We read this in the 6.1.10 source and did not test it on a live site.

Set the starting status in `config/bolt/contenttypes.yaml`:

```yaml
pages:
    # keep the existing settings
    default_status: draft
```

`held` works as well.[^6] A chief editor then publishes the item.

## Add a role

1. Add it to `role_hierarchy` in `config/packages/security.yaml`, for example `ROLE_NEWS_EDITOR: [ ROLE_USER ]`.
2. Add it to `assignable_roles` in `config/bolt/permissions.yaml`. Otherwise it is not offered in the user form, and `bolt:add-user` drops it when it asks for the details.[^2][^7]
3. Name it in the rules of the content types it should reach. To let it upload pictures, add it to `upload`, `managefiles:files` and `list_files:files` too.[^2]
4. Log in as such a user and try to do what should be forbidden.

Keep a copy of `permissions.yaml` before you edit it. A mistake can lock everyone out, for example a change to the `dashboard` line.[^3] Then the file has to be repaired on the server.
