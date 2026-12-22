---
title: "Testing mobile apps"
group: "Collection methods"
order: 4
summary: "How to see an app's analytics events as they happen, read its network traffic, and test consent prompts and Apple's ad attribution."
status: proven
checked: 2026-12-22
sources:
  - url: https://firebase.google.com/docs/analytics/debugview
    quotes:
      - "events logged by your app are batched together over the period of approximately one hour and uploaded together"
      - "-FIRDebugEnabled"
      - "-FIRDebugDisabled"
      - "Arguments Passed On Launch"
      - "adb shell setprop debug.firebase.analytics.app PACKAGE_NAME"
      - "adb shell setprop debug.firebase.analytics.app .none."
      - "This behavior persists until you explicitly disable debug mode"
      - "These events are included in your daily BigQuery export by default."
      - "use the Device selector to choose the specific device"
  - url: https://developer.android.com/privacy-and-security/security-config
    quotes:
      - "apps targeting Android 6.0 (API level 23) and lower also trust the user-added CA store by default"
      - "you can specify debug-only CAs, which are trusted only when android:debuggable is true"
      - "app stores do not accept apps that are marked debuggable"
  - url: https://support.apple.com/en-us/102390
    quotes:
      - "go to Settings > General > About > Certificate Trust Settings"
      - "that certificate isn't automatically trusted for SSL"
  - url: https://www.charlesproxy.com/documentation/using-charles/ssl-certificates/
    quotes:
      - "This means that you can only use SSL Proxying with apps that you control."
  - url: https://developer.apple.com/documentation/apptrackingtransparency.md
    quotes:
      - "Your app needs to use the App Tracking Transparency framework if it collects data about people and shares it with other companies to track them across apps and websites."
      - "to determine the current authorization status"
  - url: https://developer.apple.com/documentation/adattributionkit/testing-adattributionkit-with-developer-mode.md
    quotes:
      - "scroll down to the Ad Attribution Testing section and enable the AdAttributionKit Developer Mode switch"
      - "reduces each development postback's conversion window to 3 minutes"
      - "Developer Mode reduces the postback delay from 24 to 48 hours to 5 to 10 minutes."
      - "This setting automatically turns off after two weeks."
      - "AdAttributionKit doesn't support sandbox Apple IDs."
      - "Developer Mode is compatible with both AdAttributionKit and SKAdNetwork."
      - "For devices running OS versions earlier than iOS 18, use the AdAttributionKit testing profile"
      - "Postbacks that the system generates from production impressions use the full time-windows."
  - url: https://developer.apple.com/documentation/adsupport/asidentifiermanager/advertisingidentifier.md
    quotes:
      - "In Simulator, regardless of any settings."
      - "framework and the user declines, which results in an authorization status of"
      - "The advertising identifier returns all zeros"
---

Testing an app differs from testing a site in two ways. The SDK holds events back and sends them in batches, so silence is normal. And the traffic is hidden until you make the phone trust your proxy.

## See events as they happen

The Firebase SDK, which GA4 uses in apps, collects events for about an hour before uploading them. Debug mode sends them almost at once and shows them in DebugView. These are the switches:[^1]

| | Turn on | Turn off |
|---|---|---|
| iOS | Launch argument `-FIRDebugEnabled`, set in the Xcode scheme under **Arguments Passed On Launch** | `-FIRDebugDisabled` |
| Android | `adb shell setprop debug.firebase.analytics.app PACKAGE_NAME` | `adb shell setprop debug.firebase.analytics.app .none.` |

Removing the iOS argument is not enough: debug mode stays on until you pass the one that disables it.[^1] If several people test at once, pick your phone in the device selector.[^1]

Debug events are not kept apart from real ones. They go into the daily BigQuery export by default,[^1] so [filter developer traffic](doc:google-analytics/setup/filter-traffic) or point test builds at a separate project. A separate project also protects you from a forgotten filter.

Other analytics SDKs have their own switches. Look for a debug or logging option and a "flush" call before you decide that an event is missing.

## Read the traffic

A proxy such as Charles or mitmproxy shows what every SDK in the app sends, including those with no debug view. The phone must use the proxy and trust its certificate.

**iOS.** Installing the certificate profile is only half of it. You also have to switch on full trust in **Settings → General → About → Certificate Trust Settings**.[^3]

**Android.** Apps that target anything newer than Android 6.0 ignore certificates added by the user, unless told otherwise.[^2] The app has to allow them, in `res/xml/network_security_config.xml`:

```xml
<?xml version="1.0" encoding="utf-8"?>
<network-security-config>
  <debug-overrides>
    <trust-anchors>
      <certificates src="user" />
    </trust-anchors>
  </debug-overrides>
</network-security-config>
```

Reference the file from the manifest with `android:networkSecurityConfig="@xml/network_security_config"`. The `debug-overrides` block applies only to debuggable builds, which app stores refuse, so it cannot weaken the released app.[^2] It also means that you can inspect only apps you build yourself.[^4] An SDK that checks for its own certificate in code will still refuse the proxy.

## Test every answer to the tracking prompt

An iOS app must use App Tracking Transparency if it shares data with other companies to track people across apps and sites.[^5] Run the main journey after allowing and after refusing, and compare the proxy logs. After a refusal, Apple's advertising identifier must appear only as zeros.[^7] The simulator always returns zeros,[^7] so do this on a real phone. Read the current status at launch as well, because someone can change the answer later. Do the same for your own [consent](doc:concepts/consent-and-privacy/cookie-consent) screen.

## Test Apple's ad attribution without waiting days

Apple's postbacks normally wait for a conversion window to end and then for another 24 to 48 hours. On iOS 18 or later, shorten that on a test phone:[^6]

1. Turn on Developer Mode for the phone.
2. In **Settings**, open the developer settings, scroll to **Ad Attribution Testing**, and turn on **AdAttributionKit Developer Mode**.
3. Sign in with a production Apple account. Sandbox accounts do not work.

Conversion windows shrink to 3 minutes and the postback delay to 5 to 10 minutes. This covers SKAdNetwork too, but only for development impressions; real ones keep their full windows. The switch turns itself off after two weeks. Older versions of iOS need Apple's testing profile instead.[^6]

## Cases a simulator will not show you

- **No connection.** Use the app in airplane mode, close it, reconnect and reopen. Check that the events arrive, once, with the time they happened.
- **Upgrade.** Install the released version over the store's previous one, not on a clean phone. A changed user ID shows up as a new user.
- **Background.** Leave the app for longer than your session timeout, return, and see whether a new session starts.
- **The release build.** Shrinking, obfuscation and production keys usually appear only there. Repeat the key events on the build you will ship.
