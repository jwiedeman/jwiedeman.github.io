---
title: "Domain expiry"
group: "Domains and certificates"
order: 3
summary: "What happens to a domain after its expiry date, how long you have to get it back, and how to keep it from lapsing."
status: proven
checked: 2026-12-22
recheck: 2027-05-11
sources:
  - url: https://www.icann.org/en/contracted-parties/consensus-policies/expired-registration-recovery-policy/expired-registration-recovery-policy-21-02-2024-en
    quotes:
      - "One of these notices must be sent approximately one month prior to expiration and one must be sent approximately one week prior to expiration."
      - "within five days after the expiration of the registration, the registrar must transmit at least one additional expiration notice"
      - "registrars may delete registrations at any time after they expire"
      - "For at least the last eight consecutive days (after expiration) that the registration is renewable by the RAE, the existing DNS resolution path specified by the RAE must be interrupted"
      - "all gTLD registries must offer a Redemption Grace Period"
      - "of 30 days immediately following the deletion of a registration"
      - "During the Redemption Grace Period, the registry must disable DNS resolution"
      - "the registrar must restore the DNS resolution path set by the RAE immediately or as soon as is commercially reasonable"
  - url: https://www.icann.org/resources/pages/epp-status-codes-2014-06-16-en
    quotes:
      - "This grace period is provided after a domain name registration period expires and is extended (renewed) automatically by the registry."
      - "After five calendar days following the end of the redemptionPeriod, your domain is purged from the registry database and becomes available for registration."
      - "This status code tells your domain's registry to not activate your domain in the DNS and as a consequence, it will not resolve."
      - "This status code tells your domain's registry to reject requests to transfer the domain from your current registrar to another."
  - url: https://www.godaddy.com/help/what-happens-after-domains-expire-609
    quotes:
      - "+5 days: The domain will be parked and any connected website or email will stop working."
      - "+18 days: The domain is no longer active in your account. You can attempt to recover the domain, with an additional redemption fee."
      - "+26 days: Domain is listed on Expired Domains Auction"
      - "+72 days: The domain is removed from your account and you cannot renew it any more."
  - url: https://registrars.nominet.uk/uk-namespace/registration-and-domain-management/renewals/uk-renewal-reminder/
    quotes:
      - "Sent 30 days after the expiry date to advise the registrant that the domain name has been suspended"
      - "Sent 83 days after the expiry date. This email warns the registrant that the domain name will be cancelled in 7 days."
      - "Please note the .UK Standardisation transition is now 11th May 2027."
  - url: https://registrars.nominet.uk/registry/dot-uk/transition/
    quotes:
      - "lasting precisely 45-days after expiry"
      - "with the end time of redemption period being expiry plus 75 days"
      - "with an RFC3915 5-day pendingDelete period"
  - url: https://www.icann.org/resources/pages/domain-name-renewal-expiration-faqs-2018-12-07-en
    quotes:
      - "Most registrars offer auto-renewal option for domain name registrations. If you sign up for this service, be sure to keep payment information up-to-date."
      - "typically between one to ten years"
      - "Options and fees for renewing domain names, including expired ones, vary by registrar"
  - url: https://www.icann.org/en/announcements/details/icann-update-launching-rdap-sunsetting-whois-27-01-2025-en
    quotes:
      - "As of 28 January 2025, the Registration Data Access Protocol (RDAP) will be the definitive source"
      - "in place of sunsetted WHOIS services"
      - "RDAP-based Lookup service at https://lookup.icann.org/en"
---

When a domain lapses, the website and all email on it stop. You can usually get it back in the first weeks by renewing, then for about a month at a higher price, and after that anyone can register it. Act on the first day, because the early deadlines are set by your registrar and can be short.

## What happens after the expiry date

These are the rules for generic endings such as `.com`, `.org` and `.shop`. Country endings set their own.

| Stage | How long | What you can do |
|---|---|---|
| Expired, still with the registrar | Up to the registrar, which may delete the name at any time after expiry[^1] | Renew in your account |
| Redemption (`redemptionPeriod`) | 30 days from deletion; the domain does not resolve[^1] | Ask the same registrar to restore it, usually for an extra fee |
| Pending delete | About 5 days[^2] | Nothing |
| Released | | Register it, if nobody else is faster |

There is no guaranteed grace period in the first row. GoDaddy's published timeline shows how quickly it can move for most domains: website and email stop on day 5, a redemption fee applies from day 18, the name goes to auction on day 26, and on day 72 it leaves your account.[^3]

**The site may go down before the deadline, or long after.** Registrars must interrupt the domain for at least the last eight days in which you could still renew.[^1] An outage is therefore part of the warning. After you renew, the registrar must restore the old DNS settings as soon as is commercially reasonable,[^1] and [cached answers](doc:concepts/infrastructure/dns-configuration#why-a-change-takes-time-to-show) add to the wait.

### .uk domains

A `.uk` name is suspended 30 days after expiry and cancelled at 90 days.[^4] That changes when Nominet moves `.uk` to a new platform, now planned for 11 May 2027.[^4] The new cycle is up to 45 days of automatic renewal, 30 days of redemption and 5 days of pending delete.[^5]

## Read the registry record

WHOIS was retired for generic domains on 28 January 2025. Its replacement is RDAP, and ICANN's lookup page at `lookup.icann.org` uses it.[^7] Four status codes matter here:[^2]

| Status | Meaning |
|---|---|
| `autoRenewPeriod` | The registration ran out and the registry extended it automatically. You may still owe the registrar for it |
| `clientHold` | The registrar has taken the domain out of DNS, for example over non-payment |
| `redemptionPeriod` | Deleted, and can be restored for a fee |
| `clientTransferProhibited` | Transfers to another registrar are locked. This is what you want to see |

Because of that automatic extension, the registry can show an expiry date a year away while your registrar still considers the domain unpaid. A monitor that reads only the date will miss it. Trust the date in your registrar account, and alert on the status codes as well.

## Keep it from happening

- Turn on auto-renewal and keep the payment card valid.[^6] An expired card is the ordinary way for auto-renewal to fail.
- Registrars must send reminders about a month and a week before expiry, and another within five days after it.[^1] Make sure they reach a shared mailbox that is **not on the domain itself**, or the last one will bounce.
- Register the names that matter for several years. Terms usually run from one to ten.[^6]
- Keep the domain in an account the company controls, not that of an agency or a former employee.
- Keep a list of every domain you own, with its registrar and what depends on it. Forgotten names used only for redirects, tracking or email are the ones that lapse.

Fees and terms for late renewal differ by registrar,[^6] so look them up before you need them.
