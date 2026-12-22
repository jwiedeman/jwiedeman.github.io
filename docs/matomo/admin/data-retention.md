---
title: Data retention and deletion
summary: Matomo keeps raw visit data and reports separately. On-Premise keeps both forever unless you turn on deletion under Administration → Privacy → Anonymize data. Cloud's Business plan keeps raw data 24 months and reports indefinitely.
status: proven
checked: 2026-12-22
sources:
  - url: https://matomo.org/faq/general/configure-data-retention/
    quotes:
      - 'you can choose to keep both types of data indefinitely'
      - 'This shows you all of the information about a single visit to a website and is typically accessed through the visit log.'
      - 'In Matomo, go to Administration > Privacy > Anonymize data.'
      - 'Enter a number of days into the Delete logs older than (days) text field.'
      - 'These settings apply independently of the general raw data retention settings.'
      - 'which a superuser can configure from 1 to 12 months'
      - 'Automatic raw data deletion can permanently remove older heatmap and session recording data.'
      - 'This feature retains data that cannot be associated with personal data i.e. numeric metrics without labels attached.'
      - 'Select the reports you would like to Keep all data for.'
      - 'if you no longer need access, or if the data is taking up space on your server'
      - 'raw data is inherently more personal and can be used to identify the actions of a single user'
      - 'the raw visit logs must not be retained for longer than 25 months'
      - 'the 24-month maximum offered by the Matomo Cloud Business plan is a good starting point'
      - 'Store information only for as long as you actually need and use it.'
      - 'Share details of your retention policy in your privacy policy.'
  - url: https://matomo.org/pricing/
    quotes:
      - 'Raw data retention 24 months Custom Report data retention Forever'
  - url: https://github.com/matomo-org/matomo/blob/6.0.1/plugins/PrivacyManager/lang/en.json
    quotes:
      - 'you must ensure that all previous daily reports have been processed, so that no data is lost'
      - 'if you later decide to create a segment, the segmented reports won''t become available for the time frame that has been deleted'
      - 'Export selected visits'
      - 'Delete selected visits'
  - url: https://matomo.org/changelog/matomo-6-0-0/
    quotes:
      - 'Require the word delete to be typed before automatic data deletion and the CNIL retention setting are turned on'
  - url: https://github.com/matomo-org/matomo/blob/6.0.1/config/global.ini.php
    quotes:
      - 'delete_logs_enable = 0'
      - 'delete_logs_older_than = 180'
  - url: https://matomo.org/faq/new-to-piwik/how-to-exercise-user-rights-in-matomo/
    quotes:
      - 'Open Administration > Privacy > GDPR Tools'
      - 'After you have verified each visit that belongs to the data subject'
      - 'if you anonymise the personal data, then you cannot search for a data subject'
      - 'GDPR Tools can only find visits from visitors who have given consent through Hybrid Tracking'
      - 'You can search for these visits using a User ID, Visitor ID or IP address'
      - 'In Matomo Cloud, once data is deleted, it cannot be reimported.'
  - url: https://github.com/matomo-org/matomo/blob/6.0.1/plugins/PrivacyManager/Model/DataSubjects.php
    quotes:
      - '$this->invalidateArchives($datesToInvalidateByIdSite);'
      - '$invalidator->rememberToInvalidateArchivedReportsLater($siteId, $visitDate);'
  - url: https://matomo.org/faq/general/faq_69/
    quotes:
      - 'Delete visits using the GDPR privacy tools, Invalidate reports, etc.'
  - url: https://matomo.org/faq/how-to/faq_73/
    quotes:
      - 'The easiest way to delete all data for a website is to delete the Website in Matomo directly. This will delete all data.'
      - 'It is possible to keep all the websites information (names, defined goals, etc.) and only delete the stored analytics data.'
  - url: https://github.com/matomo-org/matomo/blob/6.0.1/plugins/PrivacyManager/Tasks.php
    quotes:
      - '$this->weekly("deleteLogDataForDeletedSites", null, self::LOW_PRIORITY);'
  - url: https://github.com/matomo-org/matomo/blob/6.0.1/plugins/CoreAdminHome/Tasks.php
    quotes:
      - '$this->weekly("purgeOrphanedArchives", null, self::NORMAL_PRIORITY);'
      - '$this->archivePurger->purgeDeletedSiteArchives($dateObj);'
  - url: https://github.com/matomo-org/matomo/blob/6.0.1/plugins/SitesManager/API.php
    quotes:
      - 'the check for one remaining site can''t be bypassed'
      - 'Piwik::checkUserHasSuperUserAccess();'
  - url: https://matomo.org/faq/how-to/faq_23654/
    quotes:
      - 'Go to Administration > Websites > Manage.'
order: 5
---

Matomo stores two kinds of data, and you set a lifetime for each.[^1]

| | Raw data | Report data |
|---|---|---|
| What it is | Everything recorded about each single visit[^1] | Totals built from the raw data |
| Where you see it | Visits Log; also the source for new segments[^1] | Almost every report |
| On-Premise default | Kept forever[^5] | Kept forever[^1] |
| Cloud, Business plan | [[fact:matomo#cloud_raw_retention]][^2] | Kept forever[^2] |

## Delete old raw data

1. Open [[fact:matomo#anonymize_path]].[^1]
2. Under **Regularly delete old raw data**, tick the option.[^1]
3. Enter the number of days to keep and save.[^1] The default in the config file is 180,[^5] so check the number. From Matomo 6 you have to type the word "delete" to turn this on.[^4]

Before you do, make sure every past day has been archived. Days without a finished report are lost for good.[^3]

Deletion has costs that are easy to miss. A segment you create later cannot reach back past the cutoff,[^3] and no report for those dates can be rebuilt. On-Premise, old heatmaps and session recordings go too. On Cloud those have their own setting, 1 to 12 months, whatever the raw data period.[^1]

## Delete old reports

On the same screen, **Delete old aggregated report data** removes reports older than a number of months. **Keep basic metrics** saves the headline numbers without labels, and you can pick report types to keep in full.[^1] Matomo's reasons for doing so are disk space and data you no longer need.[^1]

## Delete one person's data

For an access or erasure request, open [[fact:matomo#gdpr_tools_path]].[^6] You need Admin on the site, or Super User.[^8]

1. Search for the person, for example by user ID, visitor ID or IP address.[^6]
2. Check that each visit found belongs to them.[^6]
3. Click **Export selected visits** for an access request, or **Delete selected visits** for erasure.[^3]

Deleting visits also marks the reports for those days as out of date, so they are rebuilt without the deleted visits.[^7] Expect past totals to change slightly. On Cloud, deleted data cannot be imported again.[^6]

The search only finds what was stored. If you anonymize IP addresses or user IDs, the original values will not find the visits. In [CNIL compliance mode](doc:matomo/setup/consent#consent-free-tracking-in-france), only visits from people who consented can be found at all.[^6]

## Delete a whole website

A Super User deletes the site in [[fact:matomo#websites_path]].[^13] Matomo refuses if it is the only one left.[^12] Matomo says this deletes all the data,[^9] but not at once: in the 6.0.1 source, one weekly task removes the raw rows of deleted sites[^10] and another removes their stored reports.[^11] On-Premise, both depend on scheduled tasks running. Export what you need first.

To empty a website but keep its ID and settings, On-Premise owners have to delete the rows in the database by hand; Matomo has no button for it.[^9]

## Choose a period

Matomo's advice is to keep data only as long as you use it, to state the period in your privacy policy, and to take Cloud's 24 months as a starting point. If you rely on the French consent exemption, raw data may not be kept longer than 25 months.[^1] Raw data can identify what a single person did,[^1] so do not leave the unlimited On-Premise default in place without a reason.
