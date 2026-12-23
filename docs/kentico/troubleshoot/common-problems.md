---
title: Common problems
summary: "Old content after publishing, missing menu items, 404 at the root, invitations that never arrive, and where Kentico writes its errors."
status: proven
checked: 2026-12-22
sources:
  - url: https://docs.kentico.com/documentation/developers-and-admins/configuration/event-log
    quotes:
      - 'To view the event log, open the Event log application.'
      - 'try to examine the Source and Event code of logged events'
      - 'Set the value to 0 if you do not want the system to log any events.'
      - 'this percentage of the oldest events is deleted from the log in a batch'
  - url: https://docs.kentico.com/documentation/developers-and-admins/development/logging
    quotes:
      - 'Events with a log level of Warning or higher originating from any application code (including custom).'
      - 'Events with the Information or lower level originating from custom code are not included unless you add configuration'
  - url: https://docs.kentico.com/documentation/developers-and-admins/development/caching
    quotes:
      - 'In the Overview → Memory statistics, select Clear cache.'
  - url: https://docs.kentico.com/documentation/developers-and-admins/development/caching/output-caching
    quotes:
      - 'ensure that every page stores its own version of the cache'
      - 'you need to ensure the cache is cleared whenever such objects are modified'
  - url: https://docs.kentico.com/guides/configuration/saas/saas-performance-troubleshooting
    quotes:
      - 'Fix the cache key or the cache dependencies instead'
      - 'Preview requests are never cached.'
      - 'every visit now queries the database'
  - url: https://docs.kentico.com/documentation/developers-and-admins/development/caching/file-caching
    quotes:
      - 'The automatic clearing of the server-side file cache does not work for files in external storage.'
      - 'you need to clear the cache manually after making changes to files or wait for the cache to expire'
  - url: https://docs.kentico.com/documentation/developers-and-admins/configuration/website-channel-management
    quotes:
      - 'Without it, the root URL returns a 404 error.'
      - 'You receive a license violation warning if the resulting number of standard channels or microchannels oversteps the limits of your license.'
  - url: https://docs.kentico.com/documentation/developers-and-admins/configuration/users/user-management
    quotes:
      - 'the user appears in the listing with the Invitation not sent status'
      - 'The sign-in page gives no indication to the user, and the system logs the failure to the event log.'
  - url: https://docs.kentico.com/documentation/developers-and-admins/configuration/users/role-management
    quotes:
      - 'Applications without explicitly defined permission sets are inaccessible and hidden from the administration interface'
  - url: https://docs.kentico.com/documentation/developers-and-admins/installation/licenses
    quotes:
      - "replace the cloned instance's license key with another production key"
      - 'To resolve this immediately, disable the unused production license key in the client portal'
      - 'the license server continues to track the "abandoned" production instance for up to 14 days'
      - 'Subscriptions expire at midnight (0 hours) at the start of the expiration date.'
      - 'expiration dates include a 30-day grace period'
  - url: https://docs.kentico.com/13/configuring-xperience/configuring-caching/debugging-the-application-cache
    quotes:
      - "are currently stored in the corresponding application's server-side cache"
      - 'select Cache items in the debugging interface and open either the Live site or Administration tab'
  - url: https://docs.kentico.com/13/release-notes-xperience-13
    quotes:
      - 'Kentico no longer provides hotfixes, security patches, or technical support for Xperience 13'
order: 1
---

These notes are for Xperience by Kentico, with a section on [Xperience 13](#xperience-13) at the end. Tracking and speed have their own pages: [events not firing](doc:kentico/troubleshoot/events-not-firing), [slow loading](doc:kentico/troubleshoot/slow-loading) and [layout shift](doc:kentico/troubleshoot/layout-shift).

## Read the event log first

Open the **Event log** application and look at the **Source** and **Event code** of recent errors.[^1] Two defaults can mislead you:

- Your own code's messages appear only from Warning upward. Information messages are dropped until you add your namespace to the `XperienceEventLog` section of `appsettings.json`.[^2]
- The log has a maximum size. The oldest entries are deleted when it fills up, and a size of 0 turns logging off.[^1]

## Published changes do not show on the website

If preview shows the change and the public page does not, suspect the cache. Preview is never cached by Kentico's content retriever, so it cannot show this fault.[^5]

To confirm, open **System**, go to **Overview**, and select **Clear cache** under **Memory statistics**.[^3] If the page is then right, a cached part of it lacks a dependency on the content it shows. Have a developer add it.[^4] Turning caching off also makes the content fresh, but then every visit queries the database.[^5]

If the changed item is a file in Azure or Amazon storage, this is expected: the file cache does not clear itself there. Clear it by hand or wait for it to expire.[^6]

If pages show each other's content, look for a page template that is cached without `vary-by-route`. All pages that use it then share one copy.[^4]

## Other symptoms

| Symptom | Cause | Fix |
|---|---|---|
| The website's root address returns 404 | No home page is set[^7] | **Channel management**, **Channel settings** tab, **Home page** |
| A colleague cannot see an application | Their role has no permission set for it[^9] | Add one in [Role management](doc:kentico/admin/access-overview#create-a-role) |
| An invitation never arrives, and the user is listed as **Invitation not sent** | No service domain for system emails[^8] | Set one up, then resend from the user list |
| A password reset email never arrives, and no error is shown | The same. Only the event log mentions it[^8] | Set one up, then request the reset again |
| A license warning appears after copying production to a test machine | The copy was given a second production key, so its channels are counted again[^10] | Give the copy a non-production key and disable the extra key in the Kentico Client Portal. If you do not disable it, the count can take 14 days to drop |
| Tracking scripts vanish after a release | The deployment removed them | [Exclude them from deployment](doc:kentico/setup/add-scripts#deployments-and-updates-can-delete-scripts) |

## A subscription that is about to end

It expires at the start of the expiration date, so the day before is the last one. Live projects then have 30 days of grace. Evaluation licenses have none.[^10]

## Xperience 13

The live site and the administration are separate applications, each with its own cache. In the **Debug** application, open **Cache items** and choose the **Live site** tab to see what visitors get.[^11]

After [[fact:kentico#kx13_support_ends]] there are no more fixes, security patches or support.[^12] Finding the cause of a fault in Kentico's own code will not get it repaired, so plan [the move](doc:kentico#leaving-xperience-13).
