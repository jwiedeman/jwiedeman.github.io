---
title: 'Custom tables with an xPDO schema'
summary: 'Define an xPDO schema in MODX Revolution 3, generate the model classes, create the tables and query them, step by step, with the errors that fail silently.'
status: proven
checked: 2026-12-30
applies_to: MODX Revolution 3
sources:
  - url: https://raw.githubusercontent.com/modxorg/Docs/3.x/en/extending-modx/tutorials/using-custom-database-tables.md
    quotes:
      - 'The schema file describes these tables in XML. xPDO parses it into PHP-format "maps"'
      - 'In MODX 3, the `class` attribute of any aggregate or composite must be the full namespaced class.'
      - 'With `version="1.0"` the classes generate, but `addPackage()` never picks them up.'
      - 'This tutorial uses `xPDOSimpleObject`, which generates the auto-incrementing `id` primary key.'
      - 'The "Name" and both paths must be lowercase, and both paths must end with a trailing slash.'
      - '`bootstrap.php` loads on every request.'
      - 'or any `echo` in this file breaks the Manager and it stops loading'
      - 'the only trace is a `Could not load package metadata` warning in the MODX log'
      - '`/core/components/` is where Extras are installed.'
      - 'This methodology does not work on MODX 2.x.'
      - 'Open the Namespaces in the Manager and create a new entry.'
      - 'setting the constant to true stops `$modx->handleRequest()` from running'
  - url: https://raw.githubusercontent.com/modxorg/Docs/3.x/en/getting-started/upgrading-to-3.0/xpdo.md
    quotes:
      - '| Schema `package` | Short package folder name (`modx`) | PHP namespace (`MODX\Revolution\`) |'
      - '| Base classes | `xPDOObject`, `xPDOSimpleObject` | `xPDO\Om\xPDOObject`, `xPDO\Om\xPDOSimpleObject` |'
      - 'Table prefix override, or `null` for the site prefix'
      - '`modX` still extends `xPDO\xPDO`'
  - url: https://raw.githubusercontent.com/modxorg/Docs/3.x/en/extending-modx/xpdo/custom-models/defining-a-schema/relationships.md
    quotes:
      - 'if the object in the primary table is deleted, the related object in the secondary table should still exist'
      - 'if the object in the primary table is deleted, the related object(s) in the secondary table(s) should be removed'
      - 'you will always have _owner="foreign"_ in one alias, and _owner="local"_ in the opposite relationship'
  - url: https://raw.githubusercontent.com/modxorg/Docs/3.x/en/extending-modx/xpdo/custom-models/defining-a-schema/database-and-tables.md
    quotes:
      - 'This should point to the actual database table name, minus the tablePrefix we specified for the package.'
      - 'typically recommended to NOT define so the tablePrefix inherits from the MODX installation'
      - 'to prevent collisions with any other packages we might install'
  - url: https://raw.githubusercontent.com/modxcms/xpdo/3.x/src/xPDO/Om/mysql/xPDOManager.php
    quotes:
      - 'if ($existsStmt && $existsStmt->fetchAll()) { return true; }'
      - 'ADD COLUMN {$colDef}'
  - url: https://raw.githubusercontent.com/modxorg/Docs/3.x/en/extending-modx/xpdo/custom-models/generating-the-model/reverse-engineer.md
    quotes:
      - 'The easiest approach when dealing with a custom database table is to reverse engineer existing MySQL database tables'
      - 'The script on this page still writes the classic `model/` package layout.'
      - 'The crux of this script are 2 xPDO methods (note, however, that the methods belong to children objects): - writeSchema - parseSchema'
  - url: https://raw.githubusercontent.com/modxcms/xpdo/3.x/src/xPDO/Om/xPDOGenerator.php
    quotes:
      - '0=no, 1=regenerate platform classes, 2=regenerate all classes'
  - url: https://raw.githubusercontent.com/modxcms/revolution/3.x/core/src/Revolution/modNamespace.php
    quotes:
      - '$xpdo->getOption(''core_path'', null, MODX_CORE_PATH)'
---

To define an xPDO schema in MODX Revolution 3, write an XML file that describes your tables, run a script that turns it into PHP classes, load those classes in a `bootstrap.php`, and run a second script that creates the tables.[^1] The schema must say `version="3.0"`, and its `package` must be a PHP namespace.[^1][^2]

Use this when content does not fit pages and template variables: bookings, store locations, thousands of small records. If editors only need a few extra fields on a page, a template variable is far less work.

The example stores shops and their opening hours. It follows the MODX tutorial,[^1] shortened. We have not run it on a live MODX site, so try it on a copy first. It does not work on MODX 2.[^1]

## 1. Create the folders

Extras live in `core/components/`.[^1] Make this structure there:

```
core/components/shops/
  _build/
  schema/
    shops.mysql.schema.xml
  bootstrap.php
```

Leave `bootstrap.php` out until step 4.

## 2. Write the schema

```xml
<?xml version="1.0" encoding="UTF-8"?>
<model package="Shops\Model" baseClass="xPDO\Om\xPDOObject" platform="mysql" defaultEngine="InnoDB" version="3.0">

  <object class="shopStore" table="shop_stores" extends="xPDO\Om\xPDOSimpleObject">
    <field key="name" dbtype="varchar" precision="100" phptype="string" null="false" default="" />
    <field key="city" dbtype="varchar" precision="100" phptype="string" null="false" default="" />
    <composite alias="Hours" class="Shops\Model\shopHours" local="id" foreign="store" cardinality="many" owner="local" />
  </object>

  <object class="shopHours" table="shop_hours" extends="xPDO\Om\xPDOSimpleObject">
    <field key="store" dbtype="int" precision="10" phptype="integer" null="false" default="0" />
    <field key="label" dbtype="varchar" precision="100" phptype="string" null="false" default="" />
    <index alias="store" name="store" primary="false" unique="false" type="BTREE">
      <column key="store" length="" collation="A" null="false" />
    </index>
    <aggregate alias="Store" class="Shops\Model\shopStore" local="store" foreign="id" cardinality="one" owner="foreign" />
  </object>

</model>
```

| Part | What to know |
|---|---|
| `xPDOSimpleObject` | Adds an auto-incrementing `id`, so do not define one[^1] |
| `table` | The name without the prefix.[^4] MODX adds the site's own, usually `modx_` |
| `tablePrefix` on `model` | Leave it out, so that the site's prefix applies[^4] |
| `class` | Give it a short prefix of your own, to avoid a clash with other packages[^4] |
| `index` | Makes finding the hours of one shop fast once the table is large |
| `composite` | The parent owns the children. Deleting a shop deletes its hours[^3] |
| `aggregate` | The way back from child to parent. Deleting hours leaves the shop alone[^3] |
| `owner` | `local` on one side of the relationship and `foreign` on the other[^3] |

## 3. Generate the classes

Save this as `_build/schema.php`. `MODX_API_MODE` loads MODX without showing a page.[^1]

```php
<?php
define('MODX_API_MODE', true);
require dirname(__DIR__, 4) . '/index.php';

$path = dirname(__DIR__) . '/';
$modx->getManager()->getGenerator()->parseSchema(
    $path . 'schema/shops.mysql.schema.xml',
    $path . 'src/',
    ['compile' => 0, 'update' => 0, 'regenerate' => 1, 'namespacePrefix' => 'Shops\\']
);
```

Run `php schema.php` from the `_build` folder. A `src/Model/` folder should appear. With `regenerate` at 1, a later run rebuilds only the database-specific classes. The value 2 rebuilds all of them,[^7] which would wipe any methods you added.

## 4. Load the classes

In the Manager, open **Namespaces** and create an entry named `shops` with the core path `{core_path}components/shops/`. The name and paths must be lowercase, and the paths must end with a slash.[^1] MODX replaces `{core_path}` with the site's core folder.[^8] Then create `bootstrap.php`:

```php
<?php
$modx->addPackage('Shops\Model', $namespace['path'] . 'src/', null, 'Shops\\');
```

`null` keeps the site's table prefix.[^2] MODX runs this file on every request.[^1]

## 5. Create the tables

Save this as `_build/tables.php` and run it the same way:

```php
<?php
define('MODX_API_MODE', true);
require dirname(__DIR__, 4) . '/index.php';

$manager = $modx->getManager();
foreach ([\Shops\Model\shopStore::class, \Shops\Model\shopHours::class] as $class) {
    echo $class . ': ' . ($manager->createObjectContainer($class) ? 'ok' : 'failed') . PHP_EOL;
}
```

Remove `_build/` from the live server, or block it, when you are done.

## 6. Use the tables in a snippet

The `$modx` object has all the xPDO methods,[^2] so a snippet can write and read directly:

```php
<?php
$out = '';
foreach ($modx->getCollection(\Shops\Model\shopStore::class, ['city' => 'Portland']) as $store) {
    $out .= '<h3>' . htmlspecialchars($store->get('name')) . '</h3>';
    foreach ($store->getMany('Hours') as $hours) {
        $out .= '<p>' . htmlspecialchars($hours->get('label')) . '</p>';
    }
}
return $out;
```

To add a record, use `$modx->newObject()`, `set()` and `save()`. This loop runs one more query for every shop. That is fine for ten and [slow for a thousand](doc:modx/troubleshoot/slow-loading).

## What goes wrong

| Symptom | Cause |
|---|---|
| Classes exist but MODX never finds them | The schema says `version="1.0"`, or was copied from a MODX 2 guide[^1] |
| "Could not load package metadata" in the log, then "class not found" | `bootstrap.php` ran before the classes were generated, or its path is wrong. There is no PHP error[^1] |
| Related records do not load | The `class` in a `composite` or `aggregate` lacks its full namespace[^1] |
| The Manager stops loading | A typo or an `echo` in `bootstrap.php`[^1] |
| A new field is in the schema but not in the table | `createObjectContainer()` stops as soon as it sees that the table exists. Generate the classes again, then call `$manager->addField($class, 'fieldname')`, which adds the column[^5] |

## Start from tables you already have

xPDO can also go the other way and write a schema from existing MySQL tables with `writeSchema`. The MODX documentation calls this the easiest approach. Its sample script still produces the older `model/` layout,[^6] so for MODX 3 check the version, the namespaces and the class names against step 2, and add the relationships by hand.
