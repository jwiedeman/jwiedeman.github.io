---
title: "Certificate Transparency"
group: "HTTPS"
order: 3
summary: "Public logs list every certificate issued for your domain. How to watch them, and what they reveal about you."
status: proven
checked: 2026-12-22
sources:
  - url: https://certificate.transparency.dev/howctworks/
    quotes:
      - "Certificates are deposited in public, transparent logs"
      - "If you subscribe to a CT monitor for your domain, you get updates when precertificates and certificates for those domains are included in any of the logs checked by that monitor."
  - url: https://googlechrome.github.io/CertificateTransparency/ct_policy.html
    quotes:
      - "all publicly-trusted TLS certificates are required to be CT Compliant to successfully validate"
  - url: https://developer.mozilla.org/en-US/docs/Web/Security/Defenses/Certificate_Transparency
    quotes:
      - "Apple requires a varying number of SCTs in order for Safari and other servers to trust server certificates."
      - "Firefox desktop, starting from version 135, and Firefox for Android, starting from version 145, require CT log inclusion"
      - "most actively used and valid publicly-trusted certificates contain transparency data embedded in this extension. This method should not require web servers to be modified."
  - url: https://sansec.io/research/brevo-supply-chain-attack
    quotes:
      - "An SSL certificate for cdn.sendibt1.com was created on August 25th."
      - "this shows that the attacker had write access to Brevo's DNS records"
  - url: https://crt.sh/
    quotes:
      - "Enter an Identity (Domain Name, Organization Name, etc)"
  - url: https://developers.cloudflare.com/ssl/edge-certificates/additional-options/certificate-transparency-monitoring/
    quotes:
      - "Alerts are turned off by default."
      - "CT Monitoring does not detect phishing attempts."
      - "or was it requested by a service you use?"
      - "Cloudflare filters out the certificates it issues for you"
  - url: https://datatracker.ietf.org/doc/html/rfc8659
    quotes:
      - "allows a DNS domain name holder to specify one or more Certification Authorities (CAs) authorized to issue certificates for that domain name"
---

Certificate Transparency (CT) is a system of public logs that record the certificates issued for websites.[^1] It lets you notice when somebody obtains a certificate for your domain. You do not have to set anything up to comply. You do have to choose to look.

## Browsers require it, and your certificate already complies

Chrome rejects a publicly trusted certificate that lacks proof of logging.[^2] Safari and Firefox (from version 135 on desktop, 145 on Android) have similar rules.[^3] The proof is normally inside the certificate itself, so the web server needs no change.[^3]

If a browser complains about missing transparency information, get a new certificate from the issuer.

## Watch your own domain

An unexpected certificate usually means one of three things: a colleague or vendor set something up, somebody controls part of your DNS, or a certificate authority made a mistake. The second is worth catching early. In the 2026 [attack on the marketing platform Brevo](doc:concepts/security/script-injection), the security firm Sansec found that a certificate for a new subdomain had been created weeks before the malware was served.[^4]

- **Look now.** Search your domain at [crt.sh](https://crt.sh/).[^5] Look for hosts that nobody remembers.
- **Get alerts.** A monitor sends word whenever a certificate for your domain is logged.[^1] Cloudflare has one for domains it manages, but it is off until you turn it on at **Edge Certificates → Certificate Transparency Monitoring**. It leaves out the certificates that Cloudflare itself issues for you.[^6]

Marketing vendors cause many of these alerts. When you point a subdomain such as `links.example.com` or `go.example.com` at a vendor, the vendor requests a certificate for it. Keep a list of those subdomains with the vendor's name, so that the person who reads the alert can tell a known tool from a stranger.

An alert for your exact domain does not cover imitations. Cloudflare says that its monitor does not raise an alert for lookalike names.[^6] For those, see [domain spoofing](doc:concepts/security/domain-spoofing).

## Limit who can issue

A CAA record in your DNS names the authorities that may issue certificates for your domain.[^7] Before you add one, ask each vendor with a subdomain which authority it uses. If you leave it out, the vendor's next renewal can fail, and the tracking links or landing pages on that subdomain fail with it.

## The logs also publish your plans

Everyone can read the logs, competitors included. A certificate for `summer-sale-2027.example.com` or `staging-newbrand.example.com` announces the name the moment it is issued. Use a wildcard certificate (`*.example.com`) or a neutral name for anything you want to keep quiet, and protect test sites with a login. An unlisted address is not a secret.
