---
title: Common problems
summary: Fixes for changes that do not show, images only editors can see, and code that stopped working after an update to version 6 or 6.3.
status: proven
checked: 2026-12-22
sources:
  - url: https://userhelp.silverstripe.org/en/6/creating_pages_and_content/creating_and_editing_content/saving_changes_and_publishing/
    quotes:
      - 'The changes will be saved as a Draft, but not published to the live version.'
      - 'will be marked with a Modified label in the site tree'
  - url: https://docs.silverstripe.org/en/6/developer_guides/files/file_security/
    quotes:
      - 'A file which hasn''t been published (default after upload).'
      - 'Note that draft files are always protected'
      - 'Files are often published indirectly as part of the objects who own them'
  - url: https://docs.silverstripe.org/en/6/developer_guides/debugging/url_variable_tools/
    quotes:
      - 'Used mainly during development, e.g. when adding new classes or templates. Requires "dev" mode or ADMIN login'
  - url: https://docs.silverstripe.org/en/6/developer_guides/cli/sake/
    quotes:
      - 'Otherwise you will have a separate filesystem cache for CLI and you won''t be able to flush or warm your webserver cache using Sake.'
  - url: https://docs.silverstripe.org/en/6/changelogs/6.0.0/
    quotes:
      - 'Removed deprecated class SilverStripe\ORM\DataExtension - subclass SilverStripe\Core\Extension instead'
      - 'If you have implemented any of those methods in an Extension subclass, you will need to rename them for them to continue working.'
      - '$MyGetter.JSON rendered JSON in CMS 5 but renders nothing in CMS 6'
      - 'To continue using TinyMCE as an HTML editor in your existing project, you must add silverstripe/htmleditor-tinymce as an explicit dependency.'
      - 'PHP 8.1 and PHP 8.2 (which were supported in Silverstripe CMS 5) are no longer supported.'
  - url: https://docs.silverstripe.org/en/6/changelogs/6.3.0/
    quotes:
      - 'now appear verbatim in the sent email'
      - 'those requests now receive the confirmation screen instead of running the task'
      - 'run sake db:build --flush, sake flush, or a request with ?flush=1 yourself'
      - 'We recommend running tasks from the command line with sake instead.'
      - 'An existing project only picks up the new rules once its assets store is flushed.'
      - 'you need to configure the equivalent protection yourself'
      - 'The high severity fixes were released for the CMS 5.4 and 6.2 release lines, except for CVE-2026-91115, which does not affect CMS 5 and was only released for CMS 6.2.'
  - url: https://docs.silverstripe.org/en/6/getting_started/environment_management/
    quotes:
      - 'Try to detect deployments through file system modifications and flushes the cache on the first request after every deploy.'
  - url: https://github.com/silverstripe/silverstripe-cms/blob/6.3.5/code/Model/SiteTree.php
    quotes:
      - '->setURLSuffix(''?stage=Stage'')'
  - url: https://github.com/silverstripe/silverstripe-framework/blob/6.3.22/src/Security/Member.php
    quotes:
      - '$lock_out_after_incorrect_logins = 10;'
      - '$lock_out_delay_mins = 15;'
  - url: https://docs.silverstripe.org/en/6/developer_guides/files/file_management/
    quotes:
      - 'it is necessary to configure ownership'
      - 'private static $owns = [''Banner''];'
order: 1
---

Most trouble comes from one of three things: a draft that was never published, a cache that was not flushed, or an update that renamed something.

| What you see | Go to |
|---|---|
| You see a change, visitors do not | [A change shows for you only](#a-change-shows-for-you-only) |
| An image is broken for visitors | [An image or file is missing for visitors](#an-image-or-file-is-missing-for-visitors) |
| New code or a new template is ignored | [New code is ignored](#new-code-is-ignored) |
| Something broke after an update | [After the move to version 6](#after-the-move-to-version-6) or [after the 6.3 update](#after-the-63-update) |
| Login is refused with the right password | [Locked out](#locked-out) |

## A change shows for you only

**Save** stores a draft. The live page changes only when someone clicks **Publish**.[^1] A page with waiting changes has a **Modified** label in the page tree.[^1]

Check the address too. A preview link ends in `?stage=Stage`[^8] and shows you the draft. Compare with a private window and the plain address.

If the page is published and visitors still see old text, look at a CDN or [static copies](doc:silverstripe/troubleshoot/events-not-firing#static-copies-keep-the-old-tag).

## An image or file is missing for visitors

An uploaded file starts as a draft,[^2] and the public cannot open drafts.[^2] Publishing the page usually publishes the files it uses.[^2] That goes wrong when a developer's page type has an image field that is not marked as owned by the page.

1. Open the file in **Files** and publish it. This fixes the one image.
2. Ask the developer to add the field to `$owns` on the class.[^10] This fixes the cause.

## New code is ignored

New classes, templates and YAML settings need a flush. Open any page with `?flush=1` while logged in as an administrator,[^3] or run `vendor/bin/sake flush`.[^6]

If `sake flush` changes nothing, it may have run as a different user or PHP version from the web server. It then clears a cache of its own.[^4] Run it as the web server's user.

To flush after each release without thinking about it, set `SS_FLUSH_ON_DEPLOY` to `true` in `.env`.[^7] It does not rebuild the database, so new fields still need `vendor/bin/sake db:build --flush`.[^6]

## After the move to version 6

| Symptom | Cause |
|---|---|
| "Class not found" for `DataExtension` | It was removed. Extend `SilverStripe\Core\Extension`[^5] |
| An extension runs no code, with no error | Many hook methods were renamed. Rename yours to match[^5] |
| `$Something.JSON` prints nothing | It no longer works on a method that returns an array.[^5] Return a string from `json_encode()` and print it with `.RAW` |
| The TinyMCE editor is gone | Add `silverstripe/htmleditor-tinymce` with Composer[^5] |
| Composer refuses to install | PHP 8.1 and 8.2 are not supported[^5] |

The silent ones cost the most time. Search your extensions for every hook in the 6.0 changelog, and check any tracking code that used `.JSON` in a template.

## After the 6.3 update

These changes came with security fixes that were also released as patches in October 2026. Version 6.2 got all three, and 5.4 got the first and the last.[^6]

- **Form emails show template code.** `<% if %>` blocks in the email fields of the forms and workflow modules are now printed as text.[^6] Use plain `$FieldName` values, or move the logic to a template file.
- **A scheduled task stopped.** If a scheduler opens a `/dev/tasks/` address, it now gets a confirmation screen. Run the task with `sake` instead.[^6]
- **Uploads need one more step.** The update tightens the Apache rules that stop uploaded files from running as code, but only after a flush.[^6] On nginx you have to add those rules yourself.[^6]

## Locked out

Ten wrong passwords lock an account for 15 minutes.[^9] Wait, or have someone with server access use the [login in the .env file](doc:silverstripe/admin/access-overview#the-login-that-lives-in-env).
