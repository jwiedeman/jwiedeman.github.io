---
title: "API"
summary: "Read and change containers from code: authentication, the resource tree, a working publish sequence, and quotas."
status: reviewed
checked: 2026-12-16
sources:
  - https://developers.google.com/tag-platform/tag-manager/api/v2
  - https://developers.google.com/tag-platform/tag-manager/api/v2/authorization
  - https://developers.google.com/tag-platform/tag-manager/api/v2/limits-quotas
  - https://developers.google.com/tag-platform/tag-manager/api/reference/rest
  - https://developers.google.com/tag-platform/tag-manager/api/reference/rest/v2/accounts.containers.workspaces/create_version
  - https://developers.google.com/tag-platform/tag-manager/api/reference/rest/v2/accounts.containers.versions/publish
order: 8
---

The Tag Manager API v2 lets code audit containers, copy tags, manage users and publish. Version 1 still appears in the reference; do not start with it.

## Structure

```text
accounts/{id}
  user_permissions
  containers/{id}
    environments, destinations, version_headers, versions
    workspaces/{id}
      tags, triggers, variables, built_in_variables, folders,
      templates, clients, transformations, zones, gtag_config
```

Paths use the numeric account and container IDs from the address bar, not `GTM-XXXXXXX`. To convert, call `GET /tagmanager/v2/accounts/containers:lookup`.

## Access

1. In a Google Cloud project, enable the Tag Manager API.
2. Create OAuth credentials for a tool people sign in to, or a service account for a scheduled job.
3. Add the service account's email address as a GTM [user](doc:google-tag-manager/admin/add-users). Cloud permissions alone give it nothing.
4. Request only the scopes you need:

| Scope, after `https://www.googleapis.com/auth/` | Allows |
|---|---|
| `tagmanager.readonly` | Read |
| `tagmanager.edit.containers` | Change containers and workspace contents |
| `tagmanager.edit.containerversions` | Create versions |
| `tagmanager.publish` | Publish |
| `tagmanager.delete.containers` | Delete containers |
| `tagmanager.manage.users` | Manage access |
| `tagmanager.manage.accounts` | Manage accounts |

## Change and publish

This sequence is written from the reference. We have not run it against an account, so try it on a test container first.

```bash
API=https://tagmanager.googleapis.com/tagmanager/v2
C=accounts/1234567/containers/7654321
AUTH="Authorization: Bearer $TOKEN"

# 1. Create a workspace. Note "workspaceId" in the answer.
curl -s -X POST -H "$AUTH" -H 'Content-Type: application/json' \
  -d '{"name":"API change"}' "$API/$C/workspaces"

# 2. Add a constant variable.
curl -s -X POST -H "$AUTH" -H 'Content-Type: application/json' \
  -d '{"name":"Const - GA4 ID","type":"c","parameter":[{"type":"template","key":"value","value":"G-XXXXXXX"}]}' \
  "$API/$C/workspaces/WORKSPACE_ID/variables"

# 3. Turn the workspace into a version. Note "containerVersionId".
curl -s -X POST -H "$AUTH" -H 'Content-Type: application/json' \
  -d '{"name":"Add GA4 ID","notes":"Created by script"}' \
  "$API/$C/workspaces/WORKSPACE_ID:create_version"

# 4. Publish it.
curl -s -X POST -H "$AUTH" "$API/$C/versions/VERSION_ID:publish"
```

Creating a version deletes the workspace. Check `compilerError` and `syncStatus` in the answer before publishing.

To learn how a tag or variable is written as JSON, build one in the interface and read it with the API, or [export](doc:google-tag-manager/use/import-export) the container, which uses the same format.

## Quotas

[[fact:google-tag-manager#api_daily_quota]], and [[fact:google-tag-manager#api_rate_quota]]. This is slow: reading 100 containers at four calls each takes over 25 minutes. Read whole versions (`versions:live`) instead of item lists. Going over returns 403, the same code as missing permission, so read the message. You can ask for more in the Google Cloud console.

We found no test mode in the documentation. A script with the publish scope changes live sites, so leave that scope out unless the script needs it.
