---
title: Acquia
summary: Managed cloud hosting and tools for Drupal sites, aimed at large organizations.
status: imported
---

Acquia sells hosting and related products for Drupal. Its main product, Cloud Platform, runs the servers, caching and deployment for a Drupal site that your own team builds. Dries Buytaert, who created Drupal, and Jay Batson founded the company in 2007. Vista Equity Partners bought a majority stake in 2019.

It suits organizations with important Drupal sites that want support and service levels. A small Drupal site runs well on cheaper hosting. Content, users and templates are all [Drupal](doc:drupal) topics; this book covers what Acquia adds.

What it adds:

- **Environments** for development, staging and production, with code deployed from Git.
- **Varnish** in front of the site, which serves most pages to anonymous visitors without running Drupal.
- **Cloud hooks**, scripts that run when code or databases move between environments.
- Optional products, including a CDN, personalization and digital asset management.

For outside code, and for what Varnish does to campaign links, see [Add scripts and tags](doc:acquia/setup/add-scripts).

## Data Layer Implementation

Build the data layer in a preprocess function so it is available before analytics scripts execute:

```php
// my_analytics.module

function my_analytics_preprocess_html(&$variables) {
  $node = \Drupal::routeMatch()->getParameter('node');
  $user = \Drupal::currentUser();

  $data_layer = [
    'platform' => 'acquia',
    'drupalVersion' => \Drupal::VERSION,
    'environment' => getenv('AH_SITE_ENVIRONMENT') ?: 'local',
    'pageType' => $node ? $node->getType() : 'other',
    'userRole' => $user->isAuthenticated() ? 'authenticated' : 'anonymous',
    'language' => \Drupal::languageManager()->getCurrentLanguage()->getId(),
  ];

  if ($node) {
    $data_layer['contentId'] = $node->id();
    $data_layer['contentTitle'] = $node->getTitle();
    $data_layer['contentCreated'] = date('c', $node->getCreatedTime());

    // Taxonomy terms
    if ($node->hasField('field_tags')) {
      $terms = [];
      foreach ($node->get('field_tags')->referencedEntities() as $term) {
        $terms[] = $term->getName();
      }
      $data_layer['contentTags'] = $terms;
    }
  }

  $variables['#attached']['html_head'][] = [
    [
      '#type' => 'html_tag',
      '#tag' => 'script',
      '#value' => 'window.dataLayer = window.dataLayer || []; window.dataLayer.push(' . json_encode($data_layer) . ');',
      '#weight' => -100,
    ],
    'data_layer',
  ];
}
```

The `AH_SITE_ENVIRONMENT` variable is set by Acquia Cloud and returns `dev`, `test`, or `prod`, which you can use to filter analytics data by environment.

## Common Issues

### Varnish Cache Serving Stale Data Layer Values

Anonymous pages are cached by Varnish. If your data layer includes user-specific or session-specific data, those values get cached with the page.

Solution: Move dynamic values to a client-side AJAX call:

```javascript
// Fetch user-specific data after page load
fetch('/api/analytics-context', { credentials: 'same-origin' })
  .then(r => r.json())
  .then(data => {
    window.dataLayer.push({
      event: 'context_loaded',
      ...data
    });
  });
```

Mark the API route as uncacheable in your module's routing:

```yaml
# my_analytics.routing.yml
my_analytics.context:
  path: '/api/analytics-context'
  defaults:
    _controller: '\Drupal\my_analytics\Controller\ContextController::get'
  options:
    no_cache: TRUE
```

### Campaign parameters missing in Drupal

Varnish removes parameters such as `utm_source` before the request reaches Drupal. Browser tags still see them. [Add scripts and tags](doc:acquia/setup/add-scripts) explains how to read them in PHP.

### Cloud IDE Deployment Not Updating Scripts

When deploying via Acquia Cloud IDE, changes to custom modules require a cache rebuild:

```bash
drush cr
```

If using config management, export and import:

```bash
drush config-export -y
drush config-import -y
```

## Platform-Specific Considerations

**Acquia Cloud environments** -- dev, stage, and prod environments have separate Varnish and CDN layers. Use the `AH_SITE_ENVIRONMENT` variable to conditionally load tracking IDs per environment, preventing dev traffic from polluting production analytics.

**Drupal BigPipe** -- If BigPipe is enabled (default in Drupal 9+), the initial HTML response is sent before all content is rendered. Scripts in `html_head` still load normally, but lazy-loaded BigPipe placeholders may trigger DOM mutations after your analytics snippet initializes. Use a MutationObserver or GTM's DOM Ready trigger rather than relying on synchronous DOM state.

**Multisite deployments** -- Acquia supports Drupal multisite. Each site in the multisite shares the same codebase but can have different config. Store analytics IDs in Drupal configuration (not hardcoded) and override per site using config splits:

```yaml
# config/splits/site_a/my_analytics.settings.yml
enabled: true
gtm_id: 'GTM-AAAA'

# config/splits/site_b/my_analytics.settings.yml
enabled: true
gtm_id: 'GTM-BBBB'
```

**Node.js services on Acquia** -- Acquia Cloud Next supports Node.js applications alongside Drupal. If you run a decoupled frontend, implement analytics in the Node.js layer independently, since the Drupal hooks described above only apply to server-rendered Drupal pages.
