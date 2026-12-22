---
title: Props, eVars and list variables
summary: Props record a value on one hit, while eVars remember a value and credit later events to it under the allocation and expiration you choose. Adobe recommends eVars in most cases.
status: proven
checked: 2026-12-22
sources:
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/implement/vars/page-vars/prop.md
    quotes:
      - 'They do not persist beyond the hit that they are set.'
      - 'Adobe recommends using [eVars](evar.md) in most cases.'
      - 'Up to 75 props are available if your contract with Adobe supports it.'
      - 'values longer than 100 bytes are automatically truncated when sent to Adobe'
      - 'Adobe does not provide a default delimiter.'
      - 'List props are still subject to the 100-byte maximum length.'
      - '`data.__adobe.analytics.c1` - `data.__adobe.analytics.c75`'
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/implement/vars/page-vars/evar.md
    quotes:
      - 'Up to 250 eVars are available if your contract with Adobe supports it.'
      - 'values longer than 255 bytes are automatically truncated when sent to Adobe'
      - 'the eVar counter rounds to two decimal places. An eVar counter cannot contain negative numbers.'
      - 's.eVar1 = "+12.49";'
      - '`xdm._experience.analytics.customDimensions.eVars.eVar1`'
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/implement/vars/page-vars/list.md
    quotes:
      - 'each individual value has a maximum limit of 255 bytes'
      - 'They work similarly to eVars, except they can contain multiple values in the same hit.'
      - 'There are only three list vars available.'
      - 'Up to 250 values are supported.'
      - 'the oldest values are not attributed to metrics'
      - 'List variables have any expiration setting that you want.'
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/admin/tools/manage-rs/edit-settings/conversion-var-admin/list-var-admin.md
    quotes:
      - '> **[!UICONTROL Conversion]** > **[!UICONTROL List Variables]**'
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/admin/tools/manage-rs/edit-settings/c-traffic-variables/traffic-var.md
    quotes:
      - '**[!UICONTROL Edit Settings]** > **[!UICONTROL Traffic]** > **[!UICONTROL Traffic Variables]**'
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/admin/tools/manage-rs/edit-settings/conversion-var-admin/conversion-var-admin.md
    quotes:
      - 'Any success events that a visitor encounters while the eVar value is active are counted toward the eVar value.'
      - 'the None value receives credit for the event (no eVar was active)'
      - 'The last eVar value always receives credit for success events until that eVar expires.'
      - 'The first eVar always receives credit for success events until that eVar expires.'
      - 'use Linear allocation with an eVar expiration of Visit or shorter'
      - 'This option is not available for merchandising eVars.'
      - 'it hides historical data in reporting until you switch back'
      - 'Adobe recommends using a new eVar instead'
      - 'The value applies only to the hit on which it is set.'
      - 'Month = 2678400 seconds (31 days)'
      - 'Quarter = 8035200 seconds (93 days - 3 months of 31 days)'
      - 'Year = 31536000 seconds (365 days)'
      - 'If the event never occurs, the value never expires.'
      - 'As long as a visitor uses the same identifier, any amount of time can pass'
      - 'eVar values collected will continue to persist for the duration of the new expiration set'
      - 'immediately expires all server-side persisted values for this variable across all visitors'
      - 'Resetting does not erase historical data.'
      - 'which binds values to individual products'
      - 'Counts the number of times an action occurs before the success event.'
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/components/dimensions/evar.md
    quotes:
      - 'By default, an eVar uses last allocation.'
      - 'By default, an eVar uses an expiration of visit.'
      - 'is based on the first value that you send in a given calendar month'
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/components/dimensions/prop.md
    quotes:
      - 'You can use props in real-time reports. eVars take at least 30 minutes to appear in reporting.'
      - 'dimensions immediately become available'
      - 'Props, by default, are not case-sensitive.'
      - 'to toggle case sensitivity'
      - 'there are only three list variables available'
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/technotes/processing-order.md
    quotes:
      - 'For dimensions that have persistence'
      - 'that value is determined at this step'
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/analyze/analysis-workspace/attribution/overview.md
    quotes:
      - 'Any dimension, metric, channel or event can be applied to models'
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/implement/aep-edge/data-var-mapping.md
    quotes:
      - 'The shorthand fields `data.__adobe.analytics.l1`'
      - 'The shorthand fields `data.__adobe.analytics.v1`'
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/implement/vars/config-vars/linktrackvars.md
    quotes:
      - '*no* variables are included in link tracking image requests'
order: 4
---

Adobe Analytics has three kinds of custom dimension. Each is numbered, and what each number means is your decision, recorded in the [solution design document](doc:adobe-analytics/setup/plan).

| | Props (`prop1`–`prop75`) | eVars (`eVar1`–`eVar250`) | List variables (`list1`–`list3`) |
|---|---|---|---|
| Also called | Traffic variables[^5] | Conversion variables[^6] | |
| Persists after the hit | No[^1] | Yes, until it expires[^6] | Yes, until it expires[^3] |
| Values per hit | One, or several if set up as a list prop[^1] | One[^6] | Several[^3] |
| Maximum length | [[fact:adobe-analytics#prop_bytes]][^1] | [[fact:adobe-analytics#evar_bytes]][^2] | 255 bytes per value, no total limit[^3] |
| Short name | `c1`–`c75`[^1] | `v1`–`v250`[^11] | `l1`–`l3`[^11] |
| Configured in | Edit Settings → Traffic → Traffic Variables[^5] | [[fact:adobe-analytics#evars_path]][^6] | Edit Settings → Conversion → List Variables[^4] |

How many props and eVars you have depends on your contract. Longer values are cut off.[^1][^2]

Adobe recommends eVars in most cases.[^1] Props still have three advantages: they work in real-time reports, while eVars take at least 30 minutes to appear; any prop can hold a list; and a prop with pathing turned on gets entry and exit dimensions.[^8]

## How an eVar earns credit

When an eVar is set, Adobe remembers the value for that visitor. Every success event that happens while the value is active is credited to it. If no value is active, the event goes to **None**.[^6]

Two settings control this, per eVar, in [[fact:adobe-analytics#rs_settings_path]] → Conversion → Conversion Variables.

**Allocation** decides which value wins when several were set before the event:[^6]

| Setting | Credit goes to |
|---|---|
| Most Recent (Last) | The last value set. The default[^7] |
| Original Value (First) | The first value set, until it expires |
| Linear | Split evenly among values within the visit. Use only with an expiration of Visit or shorter. Not for merchandising eVars |

Switching an eVar to or from Linear hides its earlier data in reports until you switch back. Adobe recommends using a new eVar instead.[^6]

**Expire After** decides how long a value lives:[^6]

| Setting | Value ends |
|---|---|
| Hit | On the same hit. Behaves like a prop |
| Visit | When the visit ends. The default[^7] |
| Minute, Hour, Day, Week, Month, Quarter, Year | A fixed time after it was set. Month is 31 days, Quarter 93, Year 365 |
| Custom | After the number of days you enter |
| An event, such as Purchase | When that event happens. If it never happens, the value never expires |
| Never | Not by time or event. It lasts as long as the visitor keeps the same ID, unless you [reset the eVar](#reuse-an-evar) |

Adobe works out which value persists as it processes each hit,[^9] so plan both settings before launch. A longer expiration does reach back to stored values: change it from 30 to 90 days and values already collected last 90 days, because Adobe compares the current setting with the time each value was set.[^6]

Workspace can also apply attribution models at report time to any dimension,[^10] which leaves the eVar's settings alone.

## Reuse an eVar

Use **Reset** in the eVar's settings when you change what it means. It immediately expires the stored value for every visitor, so old meanings stop taking credit for new events. It does not erase historical data,[^6] so rename the eVar and note the date in the design document.

## Other eVar settings

- **Type: Counter.** Set the value to `"+1"` (or `"+12.49"`) to add to a running count, for example searches before a purchase.[^2][^6] Counters round to two decimals and cannot be negative.[^2]
- **Merchandising.** Binds a value to individual products instead of the visitor.[^6] See [ecommerce](doc:adobe-analytics/setup/ecommerce#merchandising-evars).
- **Case.** Reports group values that differ only in case and show the case of the first one received in the calendar month.[^7] Props behave the same by default, and Customer Care can make a prop case-sensitive.[^8]

## List props and list variables

A **list prop** holds several values in one hit, split by a delimiter you choose under Traffic Variables. Adobe sets none by default. The 100-byte limit applies to the whole string, so lists fill up fast:[^1]

```js
s.prop1 = "red,large,sale";
```

A **list variable** is the persistent version: several values, kept until they expire and credited with later events. You get three. **Max values** in its settings, up to 250, limits how many are kept; beyond it, the oldest stop getting credit.[^3]

## Set them

AppMeasurement and the Analytics extension's custom code use `s.prop1`, `s.eVar1` and `s.list1`. The Web SDK uses `xdm._experience.analytics.customDimensions.eVars.eVar1`[^2] (or `props.prop1`, `lists.list1.list[]`),[^1][^3] or the `data` object as in [Web SDK and XDM](doc:adobe-analytics/setup/web-sdk). For link-tracking hits, check `s.linkTrackVars` in AppMeasurement: if it is `"None"`, or a list without your variable, the value is not sent.[^12] See [link tracking](doc:adobe-analytics/setup/link-tracking).
