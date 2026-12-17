---
title: "Export and import"
summary: "Copy tags between containers, keep backups, and choose safely between overwrite and merge."
status: reviewed
checked: 2026-12-16
sources:
  - https://support.google.com/tagmanager/answer/6106997
  - https://support.google.com/tagmanager/answer/7106144
  - https://www.analyticsmania.com/post/google-tag-manager-limits/
order: 10
---

A container can be saved as a JSON file and loaded into another. Uses: copying a setup to a new site, installing a ready-made recipe, keeping copies in version control, and making bulk edits in a text editor.

## Export

1. [[fact:google-tag-manager#export_path]].
2. Choose a version or workspace.
3. Select everything or only some items, then download.

If you leave out something the selection depends on, GTM warns you. Continuing removes references to missing tags and triggers but keeps the *names* of missing variables, so the import will point at variables that do not exist.

## Import

1. Export the target container first, as a backup.
2. [[fact:google-tag-manager#import_path]] and choose the file.
3. Pick a **new workspace**, so the result can be deleted if it is wrong.
4. Choose:

| Option | What happens |
|---|---|
| Overwrite | Every existing tag, trigger and variable is **removed** and replaced by the file |
| Merge → rename conflicting | Both are kept; the incoming item gets a new name. Nothing of yours is lost |
| Merge → overwrite conflicting | An incoming item replaces yours when the names match and the contents differ |

5. Read the preview of what will be added, changed and deleted, then **Confirm**.
6. Change the IDs. Imported tags still point at the source site's accounts, and publishing as is sends your data to them.
7. Check triggers and consent settings, preview, publish.

Only import files from people you trust. A recipe can contain Custom HTML, which runs on your visitors' browsers.

## What is not in the file

Google describes the export as a container's tags, triggers, variables and templates. We found no statement about users, environments, notifications or version history, so do not count on the file as a backup of those. To script them, use the [API](doc:google-tag-manager/reference/api).
