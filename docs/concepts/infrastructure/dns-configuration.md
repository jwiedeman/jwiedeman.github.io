---
title: "DNS records"
group: "Domains and certificates"
order: 1
summary: "Which DNS records a website needs, the rules that break sites when ignored, and how to change them without an outage."
status: proven
checked: 2026-12-22
sources:
  - url: https://www.rfc-editor.org/rfc/rfc1034.html
    quotes:
      - "If a CNAME RR is present at a node, no other data should be present"
      - "CNAME identifies the canonical name of an alias"
      - "MX identifies a mail exchange for the domain."
      - "the authoritative name server for the domain"
  - url: https://www.rfc-editor.org/rfc/rfc9460.html
    quotes:
      - "The primary purpose of AliasMode is to allow aliasing at the zone apex, where CNAME is not allowed"
      - "Connecting directly to HTTP/3 (QUIC transport) alternative endpoints"
  - url: https://developers.cloudflare.com/dns/cname-flattening/
    quotes:
      - "allows you to use a CNAME record at your zone apex"
      - "Cloudflare then returns the final IP address instead of a CNAME record"
      - "turning on CNAME flattening for all CNAME records may cause the verification to fail"
  - url: https://www.rfc-editor.org/rfc/rfc8659.html
    quotes:
      - "to specify one or more Certification Authorities (CAs) authorized to issue certificates for that domain name"
  - url: https://www.rfc-editor.org/rfc/rfc7208.html
    quotes:
      - "A domain name MUST NOT have multiple records that would cause an authorization check to select more than one record."
      - "implementations MUST limit the total number of those terms to 10 during SPF evaluation"
      - "this limit is exceeded, the implementation MUST return \"permerror\""
  - url: https://developers.cloudflare.com/dns/manage-dns-records/reference/ttl/
    quotes:
      - "controls how long each record is cached"
      - "proxied records have a TTL of Auto, which is set to 300 seconds. This value cannot be edited."
      - "as your local DNS cache may take longer to update"
  - url: https://www.rfc-editor.org/rfc/rfc2308.html
    quotes:
      - "is set from the minimum of the MINIMUM field of the SOA record and the TTL of the SOA itself, and indicates how long a resolver may cache the negative answer"
  - url: https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/migrate-dns-domain-in-use.html
    quotes:
      - "The typical TTL setting for the NS record is 172800 seconds, or two days."
      - "If you don't lower the TTL, your domain could be unavailable on the internet for up to two days"
      - "remove the Delegation Signer (DS) record from the parent zone"
      - "wait for two days after you lowered the TTL"
  - url: https://developers.google.com/speed/public-dns/docs/troubleshooting/domains
    quotes:
      - "DNSSEC problems can occur after a domain switches from a registrar or DNS service that supports DNSSEC to one that doesn't."
      - "validating resolvers like Google Public DNS cannot resolve the domain"
      - "ask your domain registrar to remove stale DS records"
  - url: https://learn.microsoft.com/en-us/azure/security/fundamentals/subdomain-takeover
    quotes:
      - "A subdomain takeover can occur when you have a DNS record that points to a deprovisioned Azure resource."
      - "Traffic sent to the subdomain greatapp.contoso.com is now routed to the malicious actor's resource where they control the content."
      - "It's common for web apps to expose session cookies to subdomains"
  - url: https://www.rfc-editor.org/rfc/rfc8482.html
    quotes:
      - "A DNS responder that receives an ANY query MAY decline to provide a conventional ANY response"
  - url: https://developers.cloudflare.com/dns/zone-setups/full-setup/setup/
    quotes:
      - "Since the quick scan is not guaranteed to find all existing DNS records, you need to review your records"
  - url: https://developers.cloudflare.com/dns/manage-dns-records/how-to/email-records/
    quotes:
      - "you add DNS TXT records (text-based entries in your domain's DNS settings) that allow receiving mail servers to verify whether an email actually came from you"
---

A website needs one or two records that point its names at the host. The rest of the zone belongs to email, certificates and ownership checks, and that is what gets lost when someone moves the DNS. This page covers what the records do and how to change them safely. How long lookups take is a separate subject: [DNS lookup time](doc:concepts/infrastructure/dns-resolution).

## The records and what depends on them

| Record | Holds | If it is wrong |
|---|---|---|
| A / AAAA | The IPv4 / IPv6 address of a name | The site does not load, or loads from the old server |
| CNAME | An alias to another name[^1] | The subdomain fails |
| NS | The DNS servers that answer for the domain[^1] | Everything fails |
| MX | Where mail is delivered[^1] | Incoming mail is lost |
| TXT | SPF, DKIM and DMARC for mail,[^13] and ownership checks | Mail may be rejected or marked as spam; tools that check ownership may stop trusting you |
| CAA | The authorities allowed to issue [certificates](doc:concepts/infrastructure/ssl-certificates)[^4] | Renewal fails |
| HTTPS | Connection details, including that [HTTP/3](doc:concepts/infrastructure/http3-adoption) is available[^2] | Usually nothing visible |

An AAAA record that points to a dead server is a fault worth knowing. Visitors with IPv6 have trouble while you, on IPv4, see a working site.

## Rules that catch people out

**No CNAME on the bare domain.** A name with a CNAME may hold no other records,[^1] and `example.com` always has at least its NS and SOA records. So `www` can be a CNAME, but the bare domain cannot.[^2] When a host tells you to point the bare domain at a hostname, use your DNS provider's workaround, called ALIAS, ANAME or CNAME flattening. The provider looks up the target and returns its address.[^3] If yours has none, use the host's fixed IP addresses or change DNS provider.

**Do not flatten a CNAME that a service checks.** Some tools verify a domain by reading the CNAME itself. Flattening every record hides it, and verification can fail.[^3]

**One SPF record only.** Adding a second TXT record that starts with `v=spf1` for a new mailing tool breaks both; a domain must not have more than one. Merge them. The merged record may need no more than 10 DNS lookups, or checks end in a permanent error.[^5]

**Delete the record when you cancel the service.** A CNAME that still points to a deleted cloud resource can let a stranger claim that resource and publish on your subdomain. They may also be able to read cookies shared across your domain.[^10]

## Why a change takes time to show

Nothing is pushed out. Resolvers around the world keep the old answer until its time to live (TTL) runs out, so the wait is set by the TTL the record had **before** your change.[^6] Lowering it at the moment of the switch is too late. Computers may also hold an answer a little longer themselves.[^6]

"This name does not exist" is cached too, for a period set in the zone's SOA record.[^7] If you open a new subdomain before creating its record, you may go on seeing the error after the record is live.

To see the truth, ask the domain's own DNS server and then a public resolver:

```bash
dig NS example.com +short
dig A www.example.com @ns1.your-dns-provider.com   # what is published now
dig A www.example.com @8.8.8.8                     # what a resolver has, with seconds left
```

If the two differ, wait. If the first is wrong, fix the record. Ask for one record type at a time, because servers may decline to answer `ANY` queries in full.[^11]

## Move a website to a new host

1. Set the TTL of the A, AAAA and CNAME records you will change to 300 seconds.
2. Wait for the old TTL to pass.
3. Set up the site and its certificate on the new host and test it there.
4. Change the records. Leave the old host running for a few days.
5. Raise the TTL again.

## Move the DNS itself

This is riskier, because it replaces every record at once.

1. Copy the whole zone to the new provider. Compare it line by line, above all MX and TXT. Automatic imports guess at common names, so they miss unusual ones. Cloudflare says its scan is not guaranteed to find every record.[^12]
2. If the domain uses DNSSEC, remove the DS record at the registrar first[^8] and let its TTL pass. A leftover DS record makes validating resolvers reject the new, unsigned answers, so the site disappears for their users and works for everyone else.[^9]
3. Lower the TTL on the NS records and wait. AWS gives two days as the usual value, and advises waiting two days after lowering it.[^8]
4. Change the name servers at the registrar.
5. Keep the old zone in place, with the same records, until its traffic stops. Then turn DNSSEC back on.
