---
title: Delete data
summary: Export or purge one person in Compliance Hub, delete event keys in Data Manager or the API, and clear old data per app. Clearing old data in the interface leaves raw events behind, and Countly's expiry scripts work on MongoDB, which no longer holds raw events from version 26.01.
status: proven
checked: 2026-12-22
sources:
  - url: https://support.countly.com/api/v2/help_center/en-us/articles/30339638678556.json
    quotes:
      - "tab, search for the device ID and find the profile."
      - "gathers what Countly holds for that profile into a file."
      - "once it completes the row menu offers Download export instead of Export"
      - "A stored export stays until you remove it with Delete export"
      - "removes the profile's properties, custom events, and consent records permanently"
      - "It asks you to confirm first, and there is no undo."
      - "it is visible to global administrators only"
      - "No. Both the Profiles and Consent history searches match the device ID only."
      - "To keep the evidence, use the table's download."
  - url: https://countly.com/learn/gdpr-data-deletion-analytics
    quotes:
      - "If you may need to show later what they agreed to, download their consent history before you purge."
      - "Raw exports, warehouse tables and data sent to other tools keep a person’s events after the analytics profile is gone."
  - url: https://support.countly.com/api/v2/help_center/en-us/articles/30394433229084.json
    quotes:
      - "it removes the event and all of its recorded data, permanently"
      - "A hidden event keeps recording. It only disappears from the analytics screens"
  - url: https://github.com/Countly/countly-server/blob/master/api/utils/requestProcessor.js
    quotes:
      - "@api {get} /i/events/delete_events Delete event"
      - "@apiQuery {String} app_id Application id"
      - "@apiQuery {String} events JSON array of event keys to delete."
      - 'Missing parameter \"api_key\" or \"auth_token\"'
  - url: https://support.countly.com/api/v2/help_center/en-us/articles/26976067117468.json
    quotes:
      - "/i/events/delete_events?apikey=APIKEY&amp;appid=APP_ID"
      - "Countly will automatically re-create the key in its metadata collections the next time an event with that name arrives"
      - "as both are subject to server and HTTP timeouts"
      - "It does not delete raw drill data, nor does it remove event or view keys from lists"
      - "It removes aggregated data for Events and Views older than a time frame you choose."
      - "Deleting view metadata requires running a custom script."
      - "field of drill collections. MongoDB runs the cleanup job approximately every 60 seconds."
  - url: https://support.countly.com/api/v2/help_center/en-us/articles/30226651799708.json
    quotes:
      - "holds Clear data, with the choice of everything older than one month, three months, six months, one year or two years, and a separate option for all data"
      - "Event definitions stay"
      - "Clearing cannot be undone, and it is a global admin's action. A locked project refuses it"
  - url: https://support.countly.com/api/v2/help_center/en-us/articles/15805817131804.json
    quotes:
      - "These scripts delete data by setting a TTL (Time To Live) index"
      - "The database will start building the TTL indexes, which will increase resource usage."
      - "this script deletes data immediately based on the"
      - "must be rerun as needed to handle new data"
  - url: https://support.countly.com/api/v2/help_center/en-us/articles/29560181163164.json
    quotes:
      - "In v26.01, your raw events are stored in ClickHouse, not in MongoDB."
  - url: https://github.com/Countly/countly-server/blob/master/frontend/express/public/javascripts/countly/countly.template.js
    quotes:
      - 'code: "management", permission: "core", text: "sidebar.utilities"'
  - url: https://github.com/Countly/countly-server/blob/master/plugins/compliance-hub/frontend/public/javascripts/countly.views.js
    quotes:
      - 'app.addSubMenu("management", {code: "compliance", permission: "compliance_hub"'
  - url: https://github.com/Countly/countly-server/blob/master/plugins/views/frontend/public/javascripts/countly.views.js
    quotes:
      - 'app.route("/analytics/views/manage", "views"'
  - url: https://github.com/Countly/countly-server/blob/master/plugins/views/frontend/public/templates/manageViews.html
    quotes:
      - '@click="deleteManyViews" >{{i18n(''common.delete'')}}'
order: 4
---

## One person

1. Open [[fact:countly#compliance_path]], tab **Profiles**. In the classic version and in Lite, Compliance Hub is under **Utilities**.[^9][^10] Check that the right app is selected, and search for the device ID.
2. From the row's menu, choose:
   - **Export profile data** for an access request. A large export runs in the background, and the menu then offers **Download export**. Use **Delete export** once you have handed the file over, because the stored copy stays until you remove it.
   - **Purge profile data** for erasure. It removes the profile's properties, custom events and consent records. There is no undo.[^1]

Each export and purge is logged under **Export & purge history**, which only global administrators see.[^1]

**Save the consent history first.** The purge deletes it too, so download it beforehand if you may have to prove what the person agreed to.[^2]

The search matches device IDs and nothing else.[^1] If you never [set your own ID](doc:countly/setup/identify-users), you need some other way to link a person to their device IDs before a request arrives. A purge also does not reach exports, warehouse tables or tools you sent data to.[^2]

## Event keys

In **Data Manager**, deleting an event removes it and everything recorded for it, permanently. If you only want it off the screens, hide it instead; a hidden event keeps recording.[^3]

The API does the same:

```text
/i/events/delete_events?api_key=API_KEY&app_id=APP_ID&events=["event1","event2"]
```

The names `api_key` and `app_id` come from the server's source code.[^4] Countly's deletion guide prints `apikey` and `appid`,[^5] which the server does not read. We have not run this call.

- **Block the key afterwards** with a filtering rule. If any old app version still sends it, Countly creates the event again.[^5]
- Large deletions can hit the server's HTTP timeout. Countly offers a database script for them.[^5]
- **Views** are deleted separately. Countly's guide says that takes a script on the server,[^5] but the public server has a screen at `#/analytics/views/manage`[^11] with a **Delete** button.[^12]

## Old data in one app

In Countly 27, the menu at the right of the project header has **Clear data**: everything older than 1, 3 or 6 months or 1 or 2 years, or all data. Event definitions stay. It needs a global administrator, cannot be undone, and is refused while the project is locked.[^6]

In the classic version, the same choice is under **Management → Applications**.

**The age options clear totals, not raw events.** Countly's deletion guide says they leave the raw (Drill) events in place.[^5] The Countly 27 guide does not mention raw events at all. Do not count on it alone to meet a retention rule.

## Automatic expiry

Countly publishes scripts that set a MongoDB time-to-live index on raw events, for example one year, so old ones are removed continuously. Building the index raises database load. Another script deletes by event time at once and has to be run again for new data.[^7]

These scripts work on MongoDB collections.[^5] From version 26.01 raw events are stored in ClickHouse,[^8] so do not count on them there. Ask Countly for the current method, and test any deletion on a copy.
