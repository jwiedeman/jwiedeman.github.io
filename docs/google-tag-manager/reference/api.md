---
title: "API"
summary: "Read and change containers from code: authentication, the resource tree, a publish sequence, and quotas."
status: proven
checked: 2026-12-23
sources:
  - url: https://developers.google.com/tag-platform/tag-manager/api/reference/rest
    quotes:
      - "REST Resource: v2.accounts.containers.workspaces.transformations"
      - "REST Resource: v2.accounts.containers.workspaces.gtag_config"
      - "REST Resource: v2.accounts.user_permissions"
      - "REST Resource: v1.accounts.containers"
      - "Quick previews a workspace by creating a fake container version from all entities in the provided workspace."
  - url: https://developers.google.com/tag-platform/tag-manager/api/reference/rest/v2/accounts.containers/lookup
    quotes:
      - "GET https://tagmanager.googleapis.com/tagmanager/v2/accounts/containers:lookup"
      - "Tag ID for a GTM Container, e.g. GTM-123456789. Only one of destinationId or tagId should be set."
  - url: https://developers.google.com/tag-platform/tag-manager/api/v2/authorization
    quotes:
      - "No other authorization protocols are supported."
      - "Useful for automated/offline/scheduled access your own Google Tag Manager account."
      - "If the authorized user does not have access to the Google Tag Manager account or container you get a 403 status code in the response."
      - "View your Google Tag Manager containers."
      - "Manage your Google Tag Manager container versions."
      - "Publish your Google Tag Manager containers."
      - "Manage user permissions of your Google Tag Manager data."
  - url: https://developers.google.com/tag-platform/tag-manager/api/reference/rest/v2/accounts.containers.workspaces/create_version
    quotes:
      - "Creates a Container Version from the entities present in the workspace, deletes the workspace, and sets the base container version to the newly created version."
      - "Whether version creation failed when syncing the workspace to the latest container version."
      - "Auto generated workspace path created as a result of version creation."
  - url: https://developers.google.com/tag-platform/tag-manager/api/reference/rest/v2/accounts.containers.versions/publish
    quotes:
      - "When provided, this fingerprint must match the fingerprint of the container version in storage."
      - "https://www.googleapis.com/auth/tagmanager.publish"
  - url: https://developers.google.com/tag-platform/tag-manager/api/v2/limits-quotas
    quotes:
      - "10,000 requests per project per day."
      - "0.25 queries per second (QPS) per project."
      - "QPS quotas are enforced on a 100 second sliding window (i.e. 25 requests per 100 seconds)."
      - "HTTP status code 403 Forbidden and a message indicating that the specific account has insufficient quota to proceed."
      - "You can apply for an increased quota"
  - url: https://developers.google.com/tag-platform/tag-manager/api/reference/rest/v2/accounts.containers.versions/live
    quotes:
      - "Gets the live (i.e. published) container version"
      - "the response body contains an instance of ContainerVersion"
  - url: https://developers.google.com/tag-platform/tag-manager/api/v2/errors
    quotes:
      - "clients which choose to retry failed requests do so using exponential backoff"
order: 8
---

The Tag Manager API v2 lets code audit containers, copy tags, manage users and publish. Version 1 still appears in the reference;[^1] do not start with it.

## Structure

The parts of version 2 nest like this:[^1]

```text
accounts/{id}
  user_permissions
  containers/{id}
    environments, destinations, version_headers, versions
    workspaces/{id}
      tags, triggers, variables, built_in_variables, folders,
      templates, clients, transformations, zones, gtag_config
```

Paths use numeric account and container IDs, not `GTM-XXXXXXX`. To convert, call `GET /tagmanager/v2/accounts/containers:lookup?tagId=GTM-XXXXXXX`.[^2]

## Access

1. In a Google Cloud project, enable the Tag Manager API.
2. Create OAuth credentials for a tool people sign in to, or a service account for a scheduled job. API keys do not work: OAuth 2.0 is the only method.[^3]
3. Add the service account's email address as a GTM [user](doc:google-tag-manager/admin/add-users). An identity without access to the GTM account or container gets a 403 error.[^3]
4. Request only the scopes you need:[^3]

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

Run each block separately in the same Bash session. The example assumes `TOKEN` is already set. Replace the sample account and container numbers with a test container you control. These requests change that container. We have not run them against a Google account.

```bash
API=https://tagmanager.googleapis.com/tagmanager/v2
C=accounts/1234567/containers/7654321
AUTH="Authorization: Bearer ${TOKEN:?Set TOKEN before running this example}"

# 1. Create a workspace. Note "workspaceId" in the answer.
curl -sS --fail-with-body -X POST -H "$AUTH" -H 'Content-Type: application/json' \
  -d '{"name":"API change"}' "$API/$C/workspaces"
```

Copy the returned `workspaceId` into the next block. Replace `G-XXXXXXX` with your test measurement ID.

```bash
# 2. Add a constant variable.
WORKSPACE_ID=123
curl -sS --fail-with-body -X POST -H "$AUTH" -H 'Content-Type: application/json' \
  -d '{"name":"Const - GA4 ID","type":"c","parameter":[{"type":"template","key":"value","value":"G-XXXXXXX"}]}' \
  "$API/$C/workspaces/$WORKSPACE_ID/variables"
```

Check the variable returned by the API and review the workspace changes. Stop if the request failed or you see unrelated changes.

```bash
# 3. Turn the workspace into a version. Note "containerVersionId".
curl -sS --fail-with-body -X POST -H "$AUTH" -H 'Content-Type: application/json' \
  -d '{"name":"Add GA4 ID","notes":"Created by script"}' \
  "$API/$C/workspaces/$WORKSPACE_ID:create_version"
```

Creating a version deletes the workspace. The answer names a new, automatically created one in `newWorkspacePath`; use that for the next change. Check `compilerError` and `syncStatus` before publishing: the second one reports whether the version failed because someone else had published in the meantime.[^4]

Only publish if the version passed those checks and you intend to deploy it. Replace both placeholders with values from the version you reviewed. The fingerprint must match the stored version.[^5]

```bash
# 4. Publish the reviewed version.
curl -sS --fail-with-body -X POST -H "$AUTH" -H 'Content-Type: application/json' -d '' \
  "$API/$C/versions/VERSION_ID:publish?fingerprint=VERSION_FINGERPRINT"
```

To learn how a tag or variable is written as JSON, build one in the interface and read it with the API, or [export](doc:google-tag-manager/use/import-export) the container and look in the file.

## Quotas

[[fact:google-tag-manager#api_daily_quota]], and [[fact:google-tag-manager#api_rate_quota]].[^6] If you already know the container IDs and want only published settings, read each published version with `versions:live`.[^7]

For example, four calls each for 100 containers cost 400 requests. One live-version read each costs 100. At an even pace of one call every four seconds, budget about 27 minutes for the first approach and seven minutes for the second, before retries. Leave room for other scripts using the same project.

Going over the quota returns 403, the same code as missing permission, so read the message. You can ask for more in the Google Cloud console.[^6] When retrying, Google expects the wait to double each time.[^8]

There is no switch that makes calls harmless. `quick_preview` builds a temporary version from a workspace,[^1] which finds errors before you create a real one. A script with the publish scope changes live sites, so leave that scope out unless the script needs it.
