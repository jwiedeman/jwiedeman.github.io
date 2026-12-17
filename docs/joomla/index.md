---
title: Joomla
summary: A free, open-source PHP content management system with built-in languages, access levels and menus, extended through installable extensions.
status: imported
---

Joomla runs on your own hosting. It suits sites that need several languages or fine control over who sees what, both of which are in the core. It began in 2005 as a fork of Mambo and is maintained by volunteers. Ecommerce comes from third-party extensions such as VirtueMart and HikaShop, not from Joomla itself.

## How pages are built

- The **component** produces the main content, such as an article.
- **Modules** fill named positions around it, such as a menu or sidebar.
- The **template** holds the outer HTML. A child template keeps your changes safe from updates.
- **Plugins** react to events. `onBeforeCompileHead` runs just before Joomla writes the head, and `onAfterRender` runs when the whole page is ready.

From Joomla 4, scripts are registered with the Web Asset Manager, which controls order and dependencies. [Add scripts and tags](doc:joomla/setup/add-scripts) shows the options.

The page cache plugin stores finished pages for visitors who are not logged in. Anything a plugin prints about the visitor is stored too, so read personal values in the browser.

## Data Layer Setup

### Via System Plugin

These two methods belong in a system plugin. They add page details to the head as each page is built:

```php
public function onBeforeCompileHead()
{
    $app = Factory::getApplication();
    if (!$app->isClient('site')) {
        return;
    }

    $doc = $app->getDocument();
    $input = $app->getInput();

    // Build data layer
    $dataLayer = [
        'pageLanguage' => $app->getLanguage()->getTag(),
        'pageType' => $input->getCmd('option', 'unknown'),
        'pageView' => $input->getCmd('view', 'default'),
    ];

    // Get article data if viewing com_content article
    if ($input->getCmd('option') === 'com_content' && $input->getCmd('view') === 'article') {
        $id = $input->getInt('id', 0);
        if ($id > 0) {
            $article = $this->getArticleData($id);
            if ($article) {
                $dataLayer['contentTitle'] = $article->title;
                $dataLayer['contentCategory'] = $article->category_title;
                $dataLayer['contentAuthor'] = $article->author;
                $dataLayer['contentId'] = (string) $article->id;
                $dataLayer['contentPublished'] = $article->publish_up;
            }
        }
    }

    $script = 'window.dataLayer = window.dataLayer || [];'
        . 'window.dataLayer.push(' . json_encode($dataLayer, JSON_HEX_TAG) . ');';
    $doc->addScriptDeclaration($script);

}

private function getArticleData($id)
{
    $db = Factory::getContainer()->get('DatabaseDriver');
    $query = $db->getQuery(true)
        ->select(['a.id', 'a.title', 'a.publish_up', 'c.title AS category_title', 'u.name AS author'])
        ->from('#__content AS a')
        ->leftJoin('#__categories AS c ON c.id = a.catid')
        ->leftJoin('#__users AS u ON u.id = a.created_by')
        ->where('a.id = ' . (int) $id);
    $db->setQuery($query);

    return $db->loadObject();
}
```

This produces output like:

```javascript
window.dataLayer = window.dataLayer || [];
window.dataLayer.push({
  "pageLanguage": "en-GB",
  "pageType": "com_content",
  "pageView": "article",
  "contentTitle": "Summer Product Launch",
  "contentCategory": "Blog",
  "contentAuthor": "Jane Smith",
  "contentId": "147",
  "contentPublished": "2025-06-15 08:00:00"
});
```
