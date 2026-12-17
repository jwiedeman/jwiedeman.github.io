---
title: "Environments"
summary: "Run a different container version on staging than on the live site, and when a lookup table is the simpler answer."
status: reviewed
checked: 2026-12-16
sources:
  - https://support.google.com/tagmanager/answer/6311518
  - https://support.google.com/tagmanager/answer/6107056
  - https://support.google.com/tagmanager/answer/7182738
  - https://support.google.com/tagmanager/answer/7683362
order: 9
---

An environment is a pointer to a version, with its own snippet. Staging can run version 42 while the live site runs version 41.

Many sites do not need this. If you only want test traffic kept out of live reports, use the normal snippet everywhere and a Lookup Table that turns the hostname into a GA4 ID. Use environments when a release must be approved on staging before it goes live.

## Set up

1. **Admin → Environments → New**. Give it a name and, optionally, the site's address.
2. Optionally tick **Enable Debugging by Default**, so previews of it open with the debugger.
3. Create it and choose which version to publish to it.
4. From its Actions menu choose **Get Snippet** and install that code on the staging site only. The live site keeps the standard snippet, which is faster.

The Live environment always exists and points to the published version.

## Publish to one

**Submit**, then pick the environment before **Publish**. To promote the same version later, open **Versions → Actions → Publish To** and choose Live. Promote; do not rebuild the change, or you will publish something nobody tested.

## Know which one you are in

The built-in variable **Environment Name** returns the name on pages that use an environment snippet or a share link, and an empty string with the standard snippet.

## Watch out

- The snippet contains an authorization code. **Reset Link** cancels old preview links and also breaks every installed snippet for that environment.
- If the snippet is stored in page templates or content, copying live to staging copies the live snippet too, and copying staging to live does the opposite. Set it from server configuration instead.
