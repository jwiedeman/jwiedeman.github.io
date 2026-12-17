---
title: Common problems
summary: Diagnose and fix common SAP Commerce Cloud tracking issues.
status: imported
order: 1
---

This section covers common issues and solutions for analytics and tracking on SAP Commerce Cloud.

## Common Issue Categories

### Performance Issues

- [LCP (Largest Contentful Paint)](doc:sap-commerce-cloud/troubleshoot/slow-loading) - Slow page load issues
- [CLS (Cumulative Layout Shift)](doc:sap-commerce-cloud/troubleshoot/layout-shift) - Layout stability problems

### Tracking Issues

- [Events Not Firing](doc:sap-commerce-cloud/troubleshoot/events-not-firing) - Missing or incomplete tracking

## SAP Commerce Specific Considerations

### Spartacus vs Accelerator

Different storefront types have different debugging approaches:

| Issue | Spartacus | Accelerator |
|-------|-----------|-------------|
| Script loading | Angular module system | JSP include order |
| Event handling | RxJS Observables | jQuery events |
| SSR issues | Angular Universal | N/A (server-rendered) |
| Data layer | TypeScript service | JSP tag libraries |

### Server-Side Rendering (SSR)

Spartacus with Angular Universal requires special handling:

```typescript
// Check platform before browser APIs
import { isPlatformBrowser } from '@angular/common';

if (isPlatformBrowser(this.platformId)) {
  // Safe to use window, document, etc.
  window.dataLayer.push(data);
}
```

### HAC Debugging

Use Hybris Administration Console for backend debugging:

1. **Logging** - Configure log levels for analytics extensions
2. **Scripting** - Run Groovy scripts for data inspection
3. **Monitoring** - Check system performance metrics

## Quick Diagnostic Checklist

### Spartacus

- [ ] Check browser console for Angular errors
- [ ] Verify GTM/GA modules are imported
- [ ] Check Network tab for script loading
- [ ] Verify SSR hydration completed
- [ ] Test with Angular DevTools

### Accelerator

- [ ] Check JSP include order in templates
- [ ] Verify tag libraries are loaded
- [ ] Check server logs for JSP errors
- [ ] Validate data layer in console
- [ ] Test with GTM Preview

## Common Error Patterns

| Error | Platform | Solution |
|-------|----------|----------|
| `window is not defined` | Spartacus SSR | Use `isPlatformBrowser` check |
| `dataLayer is undefined` | Both | Initialize dataLayer before GTM |
| Tags not firing | Both | Check trigger conditions in GTM |
| Duplicate events | Spartacus | Check subscription unsubscribe |

## Support Resources

- [SAP Commerce Cloud Documentation](https://help.sap.com/docs/SAP_COMMERCE_CLOUD)
- [Spartacus Documentation](https://sap.github.io/spartacus-docs/)
- [Global Issues Hub](doc:concepts/tracking) - Platform-agnostic troubleshooting
