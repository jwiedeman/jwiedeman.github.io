---
title: Recordings
summary: Turn recordings on for each domain, choose which landing pages start them, set a sampling rate so the monthly allowance lasts, and optionally start or label them from JavaScript.
status: proven
checked: 2026-12-22
sources:
  - url: https://support.crazyegg.com/knowledge-base/setting-up-recordings-and-page-targeting/
    quotes:
      - "Click on Customize Recordings in the top right-hand corner."
      - "Click on Settings beside the domain you want recordings to be turned on for."
      - "Click on the radio button to enable recordings for the domain. Be sure to click Save."
      - "Record NO MATTER where visitors land on your site"
      - "This will trigger a recording when a visitor lands on a specific page."
  - url: https://support.crazyegg.com/knowledge-base/how-to-customize-your-recordings-sampling-rate/
    quotes:
      - "you will now have two options for setting your sampling rate across all your website(s) or domain(s)"
      - "Manual – allows you to choose between a percentage or an actual number of recordings you want to record."
      - "Remember that recordings are based on your page targeting."
  - url: https://www.crazyegg.com/pricing
    quotes:
      - "When you hit your monthly tracking limits, data collection pauses and automatically resumes on the 1st of the following month."
      - "50 Recordings/mo"
      - "sampling rate for each of your website domains, which you can adjust separately for each individual domain"
  - url: https://support.crazyegg.com/knowledge-base/track-by-name-for-video-recordings/
    quotes:
      - "When enabled, Crazy Egg does not automatically record sessions."
      - "Under What should we record select Start recording sessions when triggered via JavaScript"
      - "CE2.startRecording();"
      - "After the Crazy Egg base script has loaded"
  - url: https://support.crazyegg.com/knowledge-base/visitor-identifier/
    quotes:
      - "Keep in mind that the identifier will be set only if the visitor session is being recorded."
      - "It could be an email address, a username, or a numeric user ID."
      - "identifier: A String"
      - "CE2.identify(userID);"
  - url: https://www.crazyegg.com/terms
    quotes:
      - "not use the Analysis Service to associate any data gathered from your Client Site with any Personally Identifiable Information from any source including your own records"
  - url: https://support.crazyegg.com/knowledge-base/recordings-adding-custom-tags/
    quotes:
      - "CE2.addTag(['Signed Up', 'Pro Plan'])"
      - "will add the tag to the recording if a current session is being recorded"
  - url: https://support.crazyegg.com/knowledge-base/recordings-understanding-user-session-recordings/
    quotes:
      - "If the visitor returns to your site after 30 minutes, their activity will be recorded as a new, separate session."
  - url: https://support.crazyegg.com/knowledge-base/how-to-block-ip-addresses-in-crazy-egg/
    quotes:
      - "team members with Admin permissions can exclude users, such as people in your office, by IP address"
      - "Go to Options in the left navigation and click on Advanced Tracking."
      - "Use an asterisk (*) to block a range of IP addresses."
      - "Enter a specific IP range (e.g., 127.0.0.1-127.0.1.1)"
      - "Click on Update Settings."
order: 2
---

## Turn them on

1. Click **Recordings** in the left menu, then **Customize Recordings** at the top right.
2. Click **Settings** beside the domain.
3. Select the option that enables recordings and click **Save**.[^1]

Each domain has its own switch. Set up [masking](doc:crazy-egg/setup/masking) first if pages show personal data.

## Choose where a recording starts

By default a recording can start wherever a visitor lands. The other **Page Targeting** option starts one only when a visitor lands on pages you name.[^1] Use it to study one campaign or landing page without spending the allowance elsewhere.

A session ends after [[fact:crazy-egg#session_timeout]] without activity. A visitor who comes back later gets a new recording,[^8] which counts again.

## Sampling

Recordings stop when the month's allowance is used and start again on the 1st.[^3] On Starter, which has 50 a month,[^3] a busy site could use that in a morning and show you nothing but that morning's visitors.

Set the sampling rate under **Customize Recordings**. **Manual** lets you record a percentage of sessions or a fixed number.[^2] Each domain can have its own rate.[^3] The rate applies to the sessions your page targeting lets through.[^2]

To choose a percentage, divide the allowance by the month's sessions on the targeted pages: 1,000 recordings for 40,000 sessions is 2.5%.

## Start from JavaScript

To record only after something happens, choose **Start recording sessions when triggered via JavaScript** under **What should we record**. Nothing is recorded until your page runs this, after the main script has loaded:[^4]

```js
(window.CE_API || (window.CE_API = [])).push(function () {
  CE2.startRecording();
});
```

This suits single-page apps, a step deep in a funnel, or recording only after consent. The rest of the script still runs, so it does not replace [loading the script after consent](doc:crazy-egg/setup/consent).

## Tag a recording with your user ID

```js
(window.CE_API || (window.CE_API = [])).push(function () {
  CE2.identify('USER_ID');
  CE2.addTag(['Signed Up', 'Pro Plan']);
});
```

`identify` takes a string that you can filter recordings by.[^5] `addTag` adds one label or several.[^7] Both work only if the session is being recorded.[^5][^7]

Send an internal ID, not an email address. Crazy Egg's help article says an email address is fine,[^5] but its terms forbid linking the data to personal information from any source, including your own records.[^6] By that wording even an internal ID you can look up is doubtful, so ask Crazy Egg for a written answer if you depend on it.

The samples follow Crazy Egg's articles and were not run against a live account.

## Keep your own visits out

An Admin can block IP addresses under **Options → Advanced Tracking**. Enter single addresses, wildcards such as `203.0.*.1` or ranges such as `203.0.113.1-203.0.113.50`, or click **Add My IP**, then click **Update Settings**.[^9] The article gives only IPv4 examples, so check that the block works if your office uses IPv6.
