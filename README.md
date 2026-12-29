# plugin-db-libsql

libSQL / Turso: a [Mailflare](https://github.com/coworkinc/mailflare) plugin.

List it in Mailflare's `mailflare.config.json`; the build downloads it:

```json
{ "plugins": { "db-libsql": "1.0.2" } }
```

To work on it, clone this repository into `extensions/plugin-db-libsql` of a Mailflare checkout (a folder with `.git` is never replaced). Tests run from Mailflare's folder with `npm test`.
