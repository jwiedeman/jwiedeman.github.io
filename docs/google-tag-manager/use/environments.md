---
title: "Environments"
summary: "Run a different container version on staging than on the live site, and when a lookup table or a shared link is the simpler answer."
status: proven
checked: 2026-12-23
sources:
  - url: https://support.google.com/tagmanager/answer/6311518
    quotes:
      - "you can publish any version of your container to any environment you have defined"
      - "Share the preview link for whatever version of the environment you'd like to preview."
      - "In the Container menu, click Environments."
      - "Optional: Enter a Description and Destination URL."
      - "Optional: Check Enable Debugging by Default if you need the environment to always use preview mode."
      - "You will have the option to change the version of the container published to the environment with the Version menu."
      - "Select Get Snippet."
      - "you should install the standard Tag Manager container snippet on live/production websites"
      - "Every container is set up with a \"Live\" environment by default, which always points to the container version that is currently published."
      - "Click Reset and Relink to cancel the old code and create a new one."
      - "This also will invalidate any container snippets that may be installed."
  - url: https://support.google.com/tagmanager/answer/7683362
    quotes:
      - "The Lookup Table allows you to create a variable for which the value varies according to the value of another variable."
  - url: https://support.google.com/tagmanager/answer/6107163
    quotes:
      - "use the Publish to Environment section to select which environment you'd like to publish to"
      - "Identify the version you'd like to publish and then select Publish To... from the Actions menu."
  - url: https://support.google.com/tagmanager/answer/7182738
    quotes:
      - "Returns the user-provided name of the current environment, if the container request was made from an environment \"Share Preview\" link or from an environment snippet."
      - "For the built-in environments, it will return \"Live\", \"Latest\", or \"Now Editing\"."
      - "In all other cases it returns an empty string."
  - url: https://www.analyticsmania.com/post/google-tag-manager-preview-mode-not-working/
    quotes:
      - "AND you try to enable the preview mode by clicking the PREVIEW button, it will not work"
      - "you must go to Admin > Environments > Choose the environment that you want to preview"
  - url: https://www.analyticsmania.com/post/tag-in-google-tag-manager-is-not-firing/
    quotes:
      - "Also, it will not fire in your testing environments."
order: 9
---

An environment is a pointer to a container version, with its own snippet. Staging can run version 42 while the live site runs version 41.[^1]

Many sites do not need this. If you only want test traffic kept out of live reports, use the normal snippet everywhere and a Lookup Table that turns the hostname into a GA4 ID.[^2] If one person needs to check a version, an environment's share link does that without a second snippet.[^1] Use environments when a release must be approved on staging before it goes live.

## Set up

Google's steps:[^1]

1. **Admin → Environments** (in the Container column) **→ New**. Give it a name and, optionally, a destination URL.
2. Optionally tick **Enable Debugging by Default**, if this environment should always run in preview mode.
3. Click **Create**, then choose the version to publish to it.
4. From its **Actions** menu choose **Get Snippet** and install that code on the staging site only. Google advises the standard snippet on live sites, for performance.

The Live environment always exists and points to the published version.[^1]

## Publish to one

Click **Submit** and pick the environment under **Publish to Environment**. To promote the same version later, open **Versions**, then **Publish To...** in that version's Actions menu, and choose Live.[^3] Promote the version you tested; if you rebuild the change, you publish something nobody has checked.

## Know which one you are in

The built-in variable **Environment Name** returns the name you gave the environment, on pages that use its snippet or a share link. For GTM's own environments it returns `Live`, `Latest` or `Now Editing`. In all other cases it is an empty string,[^4] so do not rely on it to recognize the live site.

### Check the destination after a site copy

Suppose the live and staging sites use the same container ID. Each environment can point to a different version.[^1] Check the published version and the account that receives the events separately. The container ID alone tells you neither.

| Where you are testing | What to confirm |
|---|---|
| Staging with an environment snippet | Open the environment's **Share Link** and inspect **Environment Name**.[^4][^5] Check the outgoing measurement ID against the test property. |
| Production without a preview session | Check that an ordinary visit sends to the production property. An empty environment name alone cannot establish this.[^4] |
| A newly copied site | Compare the installed snippet with the target environment and check the destination before placing any test orders. |

If the site uses a [hostname lookup](doc:google-tag-manager/use/variables#transform-without-code), include an unexpected hostname in the test. A fallback to the live measurement ID would send traffic from every unlisted preview domain into production.

## Watch out

- **Preview.** The normal Preview button does not work on a page with an environment snippet, according to Analytics Mania. Start from **Admin → Environments → Actions → Share Link** instead.[^5]
- **Tags that stay silent.** A tag set to "Only fire this tag in published containers" does not fire in test environments.[^6]
- **Reset Link** cancels old preview links and also every installed snippet for that environment. You must then install a new one.[^1]
- **Copied sites.** If the snippet is stored in page templates or content, copying live to staging copies the live snippet too, and copying staging to live does the opposite. Set it from server configuration instead.
