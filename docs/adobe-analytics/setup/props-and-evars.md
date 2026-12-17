---
title: Props, eVars and list variables
summary: Props count where a value was set, while eVars remember a value and credit later events to it under the allocation and expiration you choose, which makes eVars the default choice.
status: reviewed
checked: 2026-12-16
sources:
  - https://github.com/AdobeDocs/analytics.en/blob/main/help/implement/vars/page-vars/prop.md
  - https://github.com/AdobeDocs/analytics.en/blob/main/help/implement/vars/page-vars/evar.md
  - https://github.com/AdobeDocs/analytics.en/blob/main/help/implement/vars/page-vars/list.md
  - https://github.com/AdobeDocs/analytics.en/blob/main/help/admin/tools/manage-rs/edit-settings/conversion-var-admin/conversion-var-admin.md
  - https://github.com/AdobeDocs/analytics.en/blob/main/help/components/dimensions/prop.md
  - https://github.com/AdobeDocs/analytics.en/blob/main/help/technotes/processing-order.md
order: 4
---

Adobe Analytics has three kinds of custom dimension. Each is numbered, and what each number means is your decision, recorded in the [solution design document](doc:adobe-analytics/setup/plan).

| | Props (`prop1`–`prop75`) | eVars (`eVar1`–`eVar250`) | List variables (`list1`–`list3`) |
|---|---|---|---|
| Also called | Traffic variables | Conversion variables | |
| Persists after the hit | No | Yes, until it expires | Yes |
| Values per hit | One, or several if set up as a list prop | One | Several |
| Maximum length | [[fact:adobe-analytics#prop_bytes]] | [[fact:adobe-analytics#evar_bytes]] | 255 bytes per value, no total limit |
| Query parameter | `c1`–`c75` | `v1`–`v250` | `l1`–`l3` |
| Configured in | Edit Settings → Traffic → Traffic Variables | [[fact:adobe-analytics#evars_path]] | Edit Settings → Conversion → List Variables |

How many you have depends on your contract. Values longer than the limit are cut off without warning.

Adobe's own advice is to use eVars for almost everything. Props were once needed for pathing and for counting where a value appeared; eVars with expiration set to **Hit** now do both. Props remain useful for list props and for copying a value that should never persist.

## How an eVar earns credit

When an eVar is set, Adobe stores the value against the visitor on its servers. Every success event that happens while the value is alive is credited to it. If no value is alive, the event goes to **None** (shown as "Unspecified" in some tools).

Two settings control this, per eVar, in [[fact:adobe-analytics#rs_settings_path]] → Conversion → Conversion Variables:

**Allocation** decides which value wins when several were set before the event:

| Setting | Credit goes to |
|---|---|
| Most Recent (Last) | The last value set. The default |
| Original Value (First) | The first value set; later values are ignored until it expires |
| Linear | Split evenly among values within the visit. Use only with expiration of Visit or shorter. Not for merchandising eVars |

Switching an eVar to or from Linear hides its earlier data in reports until you switch back. Adobe recommends using a new eVar instead.

**Expire After** decides how long a value lives:

| Setting | Value ends |
|---|---|
| Hit | On the same hit. Behaves like a prop |
| Visit | When the visit ends. Common for internal search terms and internal campaigns |
| Minute, Hour, Day, Week, Month, Quarter, Year | A fixed time after it was set: Month is 31 days, Quarter 93, Year 365 |
| Custom | After the number of days you enter |
| An event, such as Purchase | When that event happens. If it never happens, the value never expires |
| Never | Only when the visitor's ID is lost |

Both settings are applied when each hit is processed. Changing them affects data from that moment on; reports for earlier dates keep the old behavior. Changing expiration from 30 to 90 days does extend values already stored, because Adobe compares the current setting with when each value was set.

Workspace can also apply attribution models at report time, such as first touch, linear, time decay or J-shaped, to any eVar. That is often a better answer than changing the setting.

## Reuse an eVar

Use **Reset** in the eVar's settings when you change what it means. It expires every stored value for every visitor at once, so old meanings stop taking credit for new events. It does not erase historical data, so rename the eVar and note the date in the design document.

## Other eVar settings

- **Type: Counter.** Set the value to `"+1"` (or `"+12.49"`) to add to a running count, for example searches before purchase. Rounded to two decimals; negatives are not allowed.
- **Merchandising.** Binds a value to individual products instead of the visitor. See [ecommerce](doc:adobe-analytics/setup/ecommerce#merchandising-evars).
- **Case.** eVars are not case-sensitive; reports show the case of the first value seen. Props behave the same by default, and Customer Care can make a prop case-sensitive.

## List props and list variables

A **list prop** holds several values in one hit, split by a delimiter you choose under Traffic Variables (Adobe sets none by default). The 100-byte limit applies to the whole string, so lists fill up fast:

```js
s.prop1 = "red,large,sale";
```

A **list variable** is the persistent version: several values, each kept with its own expiration and credited to later events. You get three. Set **Max values** in the list variable settings (up to 250); older values drop off when it is exceeded.

## Set them

AppMeasurement and the Analytics extension's custom code use `s.prop1`, `s.eVar1` and `s.list1`. The Web SDK uses `xdm._experience.analytics.customDimensions.eVars.eVar1` (or `props.prop1`, `lists.list1.list[]`), or the `data` object as in [Web SDK and XDM](doc:adobe-analytics/setup/web-sdk). For link-tracking hits, AppMeasurement also needs the variable in `s.linkTrackVars`; see [link tracking](doc:adobe-analytics/setup/link-tracking).
