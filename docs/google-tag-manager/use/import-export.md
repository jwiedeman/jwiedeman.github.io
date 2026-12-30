---
title: "Export and import"
summary: "Copy tags between containers, keep backups, and choose safely between overwrite and merge."
status: proven
checked: 2026-12-23
sources:
  - url: https://support.google.com/tagmanager/answer/6106997
    quotes:
      - "Google Tag Manager containers can be exported as JSON."
      - "stored in a version control system, and imported back into Tag Manager"
      - "use a text editor to modify items that need to change (e.g. conversion IDs, domain names,)"
      - "In the Container section, click Export Container."
      - "Click Choose a version or workspace."
      - "references to missing tags and triggers will be removed. Variable references will be preserved."
      - "In the Container section, click Import Container."
      - "Select if you would like to add the imported file to a new or existing workspace."
      - "Overwrite will remove all your existing tags, triggers and variables, and will replace them with those in the imported container."
      - "A new container version will be created before the import."
      - "has the same name but the contents are different, overwrite the old one with the new one"
      - "has the same name but the contents are different, rename the new one"
      - "If the contents are the same, there is no conflict."
      - "The preview dialog shows how many tags, triggers and variables will be added, modified, or deleted."
      - "A set of tags, triggers, variables, and/or templates can be exported from one container and imported into another."
  - url: https://www.simoahava.com/analytics/partial-container-export-google-tag-manager/
    quotes:
      - "offering an easy Add All option to add all the dependencies in one go"
      - "If items are in folders, then the respective folders are exported as well"
  - url: https://support.google.com/tagmanager/answer/7106144
    quotes:
      - "Deleted containers may be exported while they remain in the Trash Can"
  - url: https://www.analyticsmania.com/post/google-tag-manager-limits/
    quotes:
      - "You can import readymade containers into GTM (they are also known as recipes)."
      - "The maximum size of that file can be 10MB (megabytes)."
  - url: https://developers.google.com/tag-platform/tag-manager/api/reference/rest
    quotes:
      - "REST Resource: v2.accounts.containers.environments"
      - "REST Resource: v2.accounts.user_permissions"
order: 10
---

A container can be saved as a JSON file and loaded into another. Google suggests it for copying a setup to a new site, making bulk edits in a text editor, and keeping copies in version control.[^1] It is also how ready-made "recipes" are installed.[^4]

## Export

1. Open [[fact:google-tag-manager#export_path]].[^1]
2. Choose a version or workspace.[^1]
3. Select everything or only some items, then download.

If you leave out something the selection depends on, GTM warns you and offers to add it.[^2] If you continue anyway, references to missing tags and triggers are removed, but references to missing variables stay.[^1] The imported tags will then point at variables that do not exist.

A deleted container can still be exported while it is in the [trash can](doc:google-tag-manager/admin/accounts).[^3]

## Import

1. Export the target container first, as a backup.
2. Open [[fact:google-tag-manager#import_path]] and choose the file.[^1] Analytics Mania gives the maximum size as 10 MB.[^4]
3. Pick a **new workspace**, so the result can be deleted if it is wrong.
4. Choose how to combine the two:[^1]

| Option | What happens |
|---|---|
| Overwrite | Every existing tag, trigger and variable is **removed** and replaced by the file. GTM saves a version first |
| Merge → rename conflicting | Both are kept; the incoming item gets a new name |
| Merge → overwrite conflicting | An incoming item replaces yours |

A conflict means the same name with different contents. If the contents match, GTM reports no conflict.[^1]

5. Read the preview of what will be added, changed and deleted, then **Confirm**.[^1]
6. Check destination IDs in individual tags and in any [Constant or Lookup Table variables](doc:google-tag-manager/use/variables#transform-without-code). Replace IDs that belong to the source site before running the imported code.
7. Check triggers and consent settings. Use [Preview](doc:google-tag-manager/use/preview) to confirm the destination and event count before publishing.

### Two tags named “GA4 purchase”

Suppose your shop already has a purchase tag. The file contains a tag with the same name and a different measurement ID. Both use the same purchase trigger.

| Import choice | What to check in the draft |
|---|---|
| Merge and rename | Both tags survive.[^1] Check whether one order now fires both. |
| Merge and overwrite | The incoming tag replaces the existing one.[^1] Verify the destination ID, transaction ID and currency before testing. |
| Overwrite the container | Review everything listed for deletion, including tags unrelated to checkout.[^1] |

For a single test order, expect one purchase at each intended destination. If you need only one destination and see two hits there, check the [duplicate conversion guide](doc:google-ads/troubleshoot/common-problems#conversions-are-counted-twice) for Google Ads or [duplicate events in GA4](doc:google-analytics/troubleshoot/common-problems#everything-is-counted-twice).

Only import files from people you trust. A recipe can contain [Custom HTML](doc:google-tag-manager/use/custom-html), which runs in your visitors' browsers.

## What is not in the file

Google describes what can be moved as tags, triggers, variables and templates.[^1] Folders come along if you choose **Retain folder structure** when you export.[^2] We found no statement about users, environments, notifications or version history, so do not count on the file as a backup of those. The [API](doc:google-tag-manager/reference/api) has separate resources for users and environments.[^5]
