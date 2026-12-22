# AGENTS.md

This file provides guidance to AI coding agents working with code in this repository.

## Filing an issue (for AI agents and humans)

Open issues through the [issue forms](https://github.com/mnaoumov/obsidian-address-map-links/issues/new/choose), not as blank issues.

Filing from the CLI or the API (`gh issue create --body`, or an AI agent filing for you) skips the form, and `gh issue create --template` cannot load an issue form. In that case, open the matching form in [`.github/ISSUE_TEMPLATE/`](https://github.com/mnaoumov/obsidian-address-map-links/tree/HEAD/.github/ISSUE_TEMPLATE), copy every field as a `### <label>` heading in the form's order, and fill in each one. Always state the plugin version, the Obsidian version and your operating system.

## Overview

`Address Map Links` renders a note's address properties as a clickable map link when the note is read, in Reading view and Live Preview. Nothing is written into the note: no stored URL, no `map_link` property, no coordinates. The note stays valid and readable without the plugin, and the link is always built from the current property values.

What already exists, so the plugin does not rebuild it:

- **`Geocoding Properties`** writes a map link into the frontmatter when a command is run, so the link is stored and goes stale when the address changes.
- **`Geo Capture`** (`geo-capture`), **`Corduroy`** (`corduroy`) and **`Geocode Note`** (`geocode-note`) look an address up and store coordinates in the note.

None of them renders a live link from address properties the note already has. That is this plugin's whole scope.

## Current state

The repo was generated on 2026-10-29 with `create-obsidian-plugin` (preset `all-in-one`, desktop and mobile, the unofficial API subset, no editor extensions). Its answers are in `.create-obsidian-plugin.json`.

**Built: the address links.** `src/address/address.ts` reads a note's addresses from its frontmatter and indexed frontmatter links (pure, no `App`). `src/map-provider.ts` builds the URL for each provider. `src/address/address-map-links-component.ts` puts one block of links (`.address-map-links-block`) right after the properties of every open `MarkdownView` and keeps it current. The `mapProvider` setting picks the provider. The scaffold's sample commands and sample setting are gone.

**Built: the demo vault.** `01 Address links` shows the shape and the links on `Materials/01 Address links/Ada Example.md`, and every other shape (an unresolved place link, a custom `<type>Address`, a street alone, a text `*Address` property that is ignored) on `Bruno Example.md`; `02 Settings` the provider. The demo-vault coverage suite checks every `PluginSettings` field is documented. The vault's own setup code, `demo-vault/_assets/CodeScriptToolkit/demoSetup.ts` and `startup.ts`, is a separate TypeScript project (its `tsconfig.json` there, referenced from the root one), so `build:compile` type-checks it, and `obsidian-dev-toolkit`'s `ESLint` config lints it past the `demo-vault/**` ignore.

**Built: the README, its hero film and the store screenshots.** The README follows the fleet's four-audience skeleton (fold, Quick start, Feature tour with `More:` links to the documentation site, Documentation), and its detail lives in the demo-vault notes. `npm run capture:films` records the hero film `address-follows` (`src/captures/address-follows.desktop-capture.integration.test.ts`) into `images/films/` as GIF, MP4 and poster; the raw frames under `demo-films/` are gitignored. `npm run capture:screenshots` writes three desktop and three mobile frames to `images/screenshots/` from the demo vault: Ada Example in Live Preview, Bruno Example in Reading view, and the settings tab. The Android leg runs on the `obsidian_screenshots` AVD (900x1600).

**Tests:** unit tests at 100% coverage, and `src/address/address-map-links.cross-platform.integration.test.ts` drives Live Preview, the click, a property edit, Reading view, the provider setting and the way back, on desktop and Android.

**Released: 1.2.0** on 2026-12-18 (the update notice links the changelog), the first one cut on CI, after 1.1.0 on 2026-11-30 (Apple Maps provider), 1.0.0 on 2026-11-04 and 1.0.1 on 2026-11-10, with `minAppVersion` 1.15.1 (1.0.0 shipped with 1.15.0). The README links `CHANGELOG.md`.

**Three dependencies are held with a tilde, not a caret, so `update-npm-deps.ps1` resolves:** `@mnaoumov/obsidian-lib` at ~13.2 (the toolkit peer-requires it up to ^13), `obsidian-integration-testing` at ~18.4 (`obsidian-lib` 13 peer-requires ^18.1) and `sass-embedded` at ~1.109 (`vite` 8 peer-requires ^1.70). Each has a `pinned-versions.json` entry saying when to lift it. The first two lift together, once the toolkit accepts `obsidian-lib` 14. Put either back on a caret too early and the sweep fails at its resolve preflight, even though `npm ci` still accepts the lock and CI stays green.

**`dprint` is held at exactly 0.66.3** (since 2026-12-21), because GHSA-fxr8-mv7q-6p94 reports malware in `@dprint/darwin-x64` 0.67.1 with no patched version, and `npm audit` in `check:dependencies` fails the gate on any tree that resolves it. `@mnaoumov/typescript-dev-toolkit` 15.3.1 and later pins the same version. Its `pinned-versions.json` entry says when to lift it: once a newer `dprint` is clear of the advisory.

**A release is cut on CI** by `.github/workflows/release.yml`, a caller of `@mnaoumov/obsidian-dev-toolkit`'s `obsidian-plugin-release.yml`: `gh workflow run release.yml -f bump=<major|minor|patch|x.y.z>`, with `-f dry-run=true` to stop after the release script's dry run. It runs the gate and `npm run test:integration:desktop` (on Linux, where the toolkit downloads Obsidian itself) on the head of `main`, pushes the tag, publishes and attests the release, and only then fast-forwards `main`. A local `npm run release` (the script was `version` until 2026-12-17) publishes by itself, and `.github/workflows/attest-release-assets.yml` attests its assets on `release: published` (dispatch it with `-f tag=<x.y.z>` for a release whose attest run never happened). `release.yml` has no tag-push trigger, because on a push the boolean `dry-run` input gets `''` and the run fails at startup.

**Listed** in the community directory as `address-map-links` since 2026-11-05. The automated review of 1.0.0 is Satisfactory: the only findings are the `fs` and Electron IPC warnings from the demo-vault opener `@mnaoumov/obsidian-lib` bundles into every plugin, and the extra demo-vault zip release asset, both expected.

## Design

### The address shape it reads

One nested object per address type, named `<type>Address`: `homeAddress`, `workAddress`, `otherAddress`, and any other key ending in `Address` whose value is an object. Each object holds up to three keys:

```yaml
workAddress:
  street: 10 Downing Street
  city: "[[London]]"
  country: "[[United Kingdom]]"
```

- `street` is plain text.
- `city` and `country` are links to place notes, or plain text. A link is resolved to its note, and the query uses that note's title (its `title` property when present, otherwise its base name). A link that resolves to nothing uses its display text, then its link text.
- Every key is optional. The plugin renders a link when at least one of the three is non-empty, so a city and a country alone still link.

Obsidian indexes a link at a nested path: `frontmatterLinks` entries carry the dotted key (`workAddress.city`), so backlinks and the graph see them, and the rename updater writes the new link back through `key.split('.')`. Verified in `app.js` of Obsidian 1.14.5 and catalyst 1.15.0 on 2026-10-29. So a renamed place note keeps every address that links to it current without this plugin.

The Properties panel does not edit nested objects; they are edited in Source mode or with `Nested Properties`. That is a deliberate trade for several addresses per note, not something this plugin works around.

### The link

- The query is `street, city, country`, the non-empty parts joined with a comma and a space.
- Google Maps by default: `https://www.google.com/maps/search/?api=1&query=<url-encoded query>`. OpenStreetMap and Apple Maps as alternative provider settings: `https://www.openstreetmap.org/search?query=<url-encoded query>` and `https://maps.apple.com/search?query=<url-encoded query>`. The Apple form is the unified Maps URL (`/search` with `query`) Apple documents for iOS 18.4, macOS 15.4 and later. On a platform without the Maps app it opens Apple Maps on the web, which Apple supports in Chrome, Edge and Firefox on PCs and mobile devices (support.apple.com/120585, read 2026-11-23). That page does not name Android. The server returns the same web app to an Android Chrome user agent.
- The link opens externally: the default browser on desktop, and on Android the system hands a Google Maps URL to the Maps app.
- One link per address object, labelled by its type (`Home`, `Work`, or the key's prefix in sentence case for other types).

### Where it renders

**Decided (2026-10-31): one block placed right after the view's properties container, in both modes.** Neither a post-processor nor a CodeMirror widget:

- A `MarkdownView` owns one properties container, `metadataEditor.containerEl`, and moves it on every mode switch: `editMode.show()` prepends it to `editMode.sizerEl` (`.cm-sizer`), and `previewMode.show()` appends it to `renderer.header.el` (`.mod-header`). The same placement `Sibling Notes` uses for its bars. So one element, inserted as the container's next sibling, sits under the properties in Live Preview and in Reading view, and is re-placed after every `MarkdownView.setMode`, which the component patches.
- A Reading view post-processor renders inside the note's sections and a CodeMirror widget inside the document's lines, so neither would sit under the properties, and the two modes would need two implementations.
- The block sits outside `.cm-content`, so CodeMirror never treats a click on it as an edit. In Reading view `renderer.updateHeader()` re-measures the header after the block moves or changes, because the renderer lays sections out by their measured heights.
- Source mode hides it through CSS (`.markdown-source-view:not(.is-live-preview)`), since the frontmatter shows as text there.
- Values come from `metadataCache.getFileCache(file)`: `frontmatter` for the parts, `frontmatterLinks` (dotted keys) for which part is a link and its target. A link resolves with `getFirstLinkpathDest`. Every open view is refreshed, debounced 50 ms, on `metadataCache` `changed` and `resolved`, `layout-change`, `file-open` and a settings change. A block is re-rendered only when its links changed.
- A click opens the URL with `window.open`, which Obsidian sends to the system browser on desktop and to the system on Android. The integration test checks the call on both platforms; that Android then picks the Maps app is the system's choice and is not tested.

### Settings

- Map provider: Google Maps (default), OpenStreetMap or Apple Maps, an enum dropdown listed in that order.

## The documentation site is the demo vault

`https://mnaoumov.dev/obsidian-address-map-links/` is built from `demo-vault/` by `npm run docs:build` (`buildPluginDocsSite` from `@mnaoumov/obsidian-dev-toolkit/docs-site/plugin-docs-site`, configured in `scripts/docs-site-config.ts`), and deployed by `.github/workflows/build-pages.yml` on each release or a dispatch on `main`. A numbered vault-root note becomes `guides/<slug>/` with its number dropped (`01 Address links.md` is `guides/address-links/`), `00 Start.md` is the home page, and other notes are pages under `vault/`. Renaming a numbered note therefore moves its URL, which the README links to. The generated pages under `docs/src/content/docs/` are gitignored.
