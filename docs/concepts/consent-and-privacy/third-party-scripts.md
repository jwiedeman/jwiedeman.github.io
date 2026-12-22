---
title: "Third-party scripts and privacy"
group: "Personal data"
order: 5
summary: "A vendor's script can read everything on the page it runs in. What it collects just by loading, what you answer for, and how to limit it."
status: proven
checked: 2026-12-22
sources:
  - url: https://cheatsheetseries.owasp.org/cheatsheets/Third_Party_Javascript_Management_Cheat_Sheet.html
    quotes:
      - "This data can be anything available in the DOM."
      - "In addition to the originating IP address of the browser, the third-party also obtains other data such as the referrer"
      - "there is usually no guarantee that the code hosted at the third-party will remain the same as seen from the developers and testers"
      - "thus granting the third-party the exact same privileges that were granted to the user"
      - "A data layer is not a sandbox."
      - "Restrict tag-manager publishing access and review changes as application code."
      - "Vendor updates can invalidate existing integrity hashes."
      - "Each file or URL request to the tag manager site can return lots of other JavaScript files from multiple vendors."
      - "A server-side collector can filter the data sent to vendors and move eligible tags out of the browser. It does not isolate any scripts that still run in the page."
  - url: https://curia.europa.eu/jcms/upload/docs/application/pdf/2019-07/cp190099en.pdf
    quotes:
      - "regardless of whether or not he or she is a member of the social network Facebook or has clicked on the ‘Like’ button"
      - "can be considered to be a controller jointly with Facebook Ireland in respect of the operations involving the collection and disclosure by transmission"
      - "The Oberlandesgericht Düsseldorf (Higher Regional Court, Düsseldorf, Germany), which is hearing the dispute, requests the Court of Justice to interpret several provisions of the former Data Protection Directive of 1995"
      - "must provide, at the time of their collection, certain information to those visitors"
      - "that operator is not, in principle, a controller in respect of the subsequent processing of those data carried out by Facebook alone"
      - "must obtain that prior consent (solely) in respect of operations for which it is the (joint) controller"
  - url: https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/iframe
    quotes:
      - "If this token is not used, the resource is treated as being from a special origin that always fails the same-origin policy"
  - url: https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Content-Security-Policy/connect-src
    quotes:
      - "The following APIs are controlled by this directive: The ping attribute in <a> elements fetch() fetchLater() XMLHttpRequest WebSocket EventSource Navigator.sendBeacon()"
  - url: https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Content-Security-Policy-Report-Only
    quotes:
      - "helps to monitor Content Security Policy (CSP) violations and their effects without enforcing the security policies"
  - url: https://developer.mozilla.org/en-US/docs/Web/Security/Defenses/Same-origin_policy
    quotes:
      - "restricts how a document or script loaded by one origin can interact with a resource from another origin"
  - url: https://privacy.ca.gov/2026/11/federal-express-to-change-practices-and-pay-close-to-3-million-fine-over-ccpa-privacy-violations/
    quotes:
      - "the decision orders Federal Express to comply with explicit requirements"
      - "Inventorying online tracking technologies quarterly with a review process for any new tracking technology before it is added"
  - url: https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Referrer-Policy
    quotes:
      - "For cross-origin requests send the origin (only)"
      - "This is the default policy if no policy is specified"
---

A script from another company runs in your page with the same powers as your own code. It can read anything in the page,[^1] which includes the text of an account page or what someone types into a form. The vendor's settings screen shows what it means to collect, not what it is able to.

## What loading alone gives away

The browser contacts the vendor's server to get the file, so the vendor receives the visitor's IP address and any cookie it set earlier that the browser still allows.[^1] It also learns which site they are on, because browsers send your domain as the referrer by default.[^8] No event has to fire. Turning off a chat widget's tracking does not change this; not loading it does.

A script can also bring others. One request to a tag manager can return code from many vendors.[^1] The file can change at any time as well, with no guarantee that tomorrow's code is what you tested.[^1]

## What you answer for

In the Fashion ID case of 2019, a shop had put Facebook's Like button on its pages, which sent visitors' data to Facebook whether or not they clicked or had an account. The EU Court of Justice held that the shop can be jointly responsible for collecting that data and passing it on, though in principle not for what Facebook did with it later. Telling visitors falls to the site at the moment of collection, and so does getting consent for that step where consent is the basis.[^2] The case was decided under the directive that came before the GDPR.[^2]

In practice, "it is the vendor's script" is no defense for the part that happens on your page. In California, the same tags can count as [selling or sharing data](doc:concepts/compliance/ccpa-cpra#why-your-tags-count-as-selling-or-sharing).

## Limit what a script can reach

From strongest to weakest:

1. **Remove it.** Ask who looked at its data in the last three months.
2. **Keep it off sensitive pages.** Load marketing tags where they do a job, not on login, account, health or payment pages.
3. **Put it in an iframe from another origin.** The browser then keeps it from reading your page.[^6] Adding `sandbox` without `allow-same-origin` also cuts it off from its own cookies and storage,[^3] which breaks some widgets. This suits videos, maps and forms, but not analytics, which has to see the page.
4. **Send the data from your server.** A server-side collector lets you choose the fields each vendor gets. It does not restrain scripts that still run in the page.[^1] See [server-side tracking](doc:concepts/tracking/server-side-tracking).
5. **Restrict where it can send data.** In a Content Security Policy, `connect-src` limits `fetch()`, beacons and similar calls.[^4] Pixels are images, so set `img-src` too. A policy cannot stop an approved vendor from collecting too much. Start with `Content-Security-Policy-Report-Only`, which reports without blocking.[^5]

A data layer is good practice but not a barrier: scripts can still read the rest of the page.[^1] Nor are file hashes much help for marketing tags, because a vendor's update invalidates the hash.[^1] They suit files that do not change; see [subresource integrity](doc:concepts/security/subresource-integrity).

## Keep a list

For each script, write down the vendor, who asked for it, which pages load it, what it receives and which consent category it belongs to. Build the list from the network panel, not from the tag manager, because plugins and themes add scripts of their own. The [test before consent](doc:concepts/consent-and-privacy/tracking-without-consent#run-the-test) produces it as a side effect.

California's regulator ordered this from FedEx in 2026: an inventory of trackers every quarter, and a review before any new one is added.[^7] Limit who can publish in the tag manager, and review its changes as you would code.[^1]
