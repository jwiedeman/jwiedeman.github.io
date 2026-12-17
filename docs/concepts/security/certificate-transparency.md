---
title: "Certificate Transparency"
group: "HTTPS"
order: 3
summary: How to monitor and validate SSL certificate transparency logs.
status: imported
---

## What This Means
Certificate Transparency (CT) is a security framework that monitors and audits SSL/TLS certificates, making it nearly impossible for Certificate Authorities (CAs) to issue certificates for a domain without detection. CT issues can manifest as:
- Browser security warnings about missing CT logs
- Certificate validation failures in modern browsers
- Misissued certificates going undetected
- Delayed detection of compromised CAs
- Compliance violations for sensitive domains
- Trust issues with certificate authorities

Chrome, Safari, and other modern browsers require CT compliance for certificates issued after April 2018.

## How to Diagnose
**Check Certificate Transparency**
```bash
# Check certificate CT logs
openssl s_client -connect example.com:443 -showcerts | \
  openssl x509 -noout -text | grep -A 10 "CT Precertificate SCTs"

# Verify with crt.sh (certificate transparency log search)
curl "https://crt.sh/?q=example.com&output=json"
```

**Browser DevTools**
- Open Security tab in Chrome DevTools
- Check certificate details for SCT (Signed Certificate Timestamp) information
- Look for "Certificate Transparency: Yes" in certificate viewer

**Online Tools**
- [SSL Labs](https://www.ssllabs.com/ssltest/) - Check CT compliance
- [crt.sh](https://crt.sh/) - Search certificate transparency logs
- [Certificate Search](https://censys.io/) - Monitor issued certificates
- [Facebook CT Monitor](https://developers.facebook.com/tools/ct/) - Monitor certificates for your domain

**Common Issues**
- Missing Signed Certificate Timestamps (SCTs)
- Certificate not logged in CT logs
- Insufficient number of SCTs (need 2+ from different logs)
- SCTs from disqualified logs
- Certificate issued without CT compliance

## General Fixes
1. **Use CT-compliant Certificate Authorities** - Modern CAs (Let's Encrypt, DigiCert, etc.) automatically include SCTs

2. **Verify SCT inclusion methods**
   - **Embedded SCTs**: Included in certificate (most common)
   - **TLS extension**: Delivered during TLS handshake
   - **OCSP stapling**: Included in OCSP response

3. **Monitor certificate issuance** - Set up alerts for new certificates issued for your domain
   ```javascript
   // Example: Monitor using crt.sh API
   const response = await fetch('https://crt.sh/?q=example.com&output=json');
   const certificates = await response.json();
   // Alert on unexpected certificates
   ```

4. **Use CAA records** - Specify which CAs can issue certificates for your domain
   ```bash
   # DNS CAA record
   example.com. CAA 0 issue "letsencrypt.org"
   example.com. CAA 0 issuewild "letsencrypt.org"
   example.com. CAA 0 iodef "mailto:security@example.com"
   ```

5. **Automate certificate renewal** - Use ACME clients that ensure CT compliance
   ```bash
   # certbot example (includes CT automatically)
   certbot certonly --webroot -w /var/www/html -d example.com
   ```

6. **Verify before deployment** - Check new certificates for CT compliance before installing
   ```bash
   # Check SCTs in certificate file
   openssl x509 -in certificate.crt -noout -text | grep "CT Precertificate SCTs"
   ```

7. **Set up monitoring** - Use services to detect unauthorized certificates
   - [CertSpotter](https://sslmate.com/certspotter/)
   - [Facebook CT Monitoring](https://developers.facebook.com/tools/ct/)
   - [Google CT Monitor](https://developers.google.com/certificate-transparency)

8. **Implement certificate pinning cautiously** - Pin to CA rather than specific certificates
