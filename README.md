# Address Map Links

[![Buy Me a Coffee](https://img.shields.io/badge/Buy%20Me%20a%20Coffee-ffdd00?logo=buy-me-a-coffee&logoColor=black)](https://www.buymeacoffee.com/mnaoumov) [![GitHub release](https://img.shields.io/github/v/release/mnaoumov/obsidian-address-map-links)](https://github.com/mnaoumov/obsidian-address-map-links/releases) [![Obsidian downloads](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fraw.githubusercontent.com%2Fobsidianmd%2Fobsidian-releases%2Fmaster%2Fcommunity-plugin-stats.json&query=%24%5B%27address-map-links%27%5D.downloads&label=Obsidian%20downloads)](https://community.obsidian.md/plugins/address-map-links) [![Minimum Obsidian version](https://img.shields.io/github/manifest-json/minAppVersion/mnaoumov/obsidian-address-map-links?label=Obsidian)](https://github.com/mnaoumov/obsidian-address-map-links/blob/main/manifest.json) [![CI](https://img.shields.io/github/actions/workflow/status/mnaoumov/obsidian-address-map-links/ci.yml?branch=main&label=CI)](https://github.com/mnaoumov/obsidian-address-map-links/actions/workflows/ci.yml) [![Coverage: 100%](https://img.shields.io/badge/coverage-100%25-brightgreen)](https://github.com/mnaoumov/obsidian-address-map-links)

Shows a note's address properties as clickable map links under its properties, built live, with nothing stored in the note.

<!-- markdownlint-disable MD033 -->

<a href="https://github.com/mnaoumov/obsidian-address-map-links/blob/HEAD/images/films/address-follows.mp4"><picture><source media="(prefers-reduced-motion: reduce)" srcset="https://raw.githubusercontent.com/mnaoumov/obsidian-address-map-links/HEAD/images/films/address-follows.png"><img src="images/films/address-follows.gif" alt="A note's work and home addresses show as map links under its properties; the work street is changed, and the link follows at once" width="600"></picture></a>

<!-- markdownlint-enable MD033 -->

- One map link per address: `homeAddress`, `workAddress` and any `<type>Address` object of your own, labelled by its type.
- Partial addresses still link: `street`, `city` and `country` are all optional.
- A `city` or `country` that links to a place note reads as that note's title, and follows a rename.
- Nothing is written into the note, so the link never goes stale and the note stays plain properties.
- Google Maps by default, OpenStreetMap or Apple Maps as a setting; on Android a Google Maps link opens the Maps app.

## Quick start

1. Install the plugin from [the official Community Plugins repository](https://community.obsidian.md/plugins/address-map-links) and enable it.
2. Give a note an address property in Source mode, where properties show as the YAML frontmatter at the top of the note, such as:

   ```yaml
   workAddress:
     street: 10 Downing Street
     city: London
     country: United Kingdom
   ```

3. Switch back to Live Preview or Reading view: a **Work** map link shows right under the properties.

The documentation is an interactive demo vault, with buttons that open sample notes so you see the links at once. You can open it by:

1. [Browsing it online](https://mnaoumov.dev/obsidian-address-map-links/), with nothing installed.
2. Running the `Address Map Links: Open demo vault` command, on desktop.
3. Downloading `address-map-links-demo-vault.zip` from the [Releases](https://github.com/mnaoumov/obsidian-address-map-links/releases).

## Feature tour

### Address links

A person's or a place's note often holds its address, but in Obsidian an address is just text you copy into a map yourself. This plugin shows one map link per property whose name ends in `Address` and whose value is an object, right under the properties, in Reading view and Live Preview. Each link is labelled `Home`, `Work` or the type in sentence case, and an address with only a city and a country, or only a street, still links.

<!-- markdownlint-disable MD033 -->

<a href="https://github.com/mnaoumov/obsidian-address-map-links/blob/HEAD/images/screenshots/screenshot-desktop-2.png"><img src="images/screenshots/screenshot-desktop-2.png" alt="A custom address type, a street alone and a link to a missing note" width="600"></a>

<!-- markdownlint-enable MD033 -->

More: [Address links](https://mnaoumov.dev/obsidian-address-map-links/guides/address-links/)

### Place notes

A `city` or `country` that links to a note reads as that note's `title` property, or its name. A link to a note that does not exist reads as its own text. Rename a place note and Obsidian updates the links, so the map link follows.

More: [The properties it reads](https://mnaoumov.dev/obsidian-address-map-links/guides/address-links/#the-properties-it-reads)

### Nothing stored

A plugin that writes a map link into the note fixes the copying once, and the stored link goes stale the moment the address changes. This one builds the link from the current properties every time the note is shown. Disable the plugin and the note is still plain properties.

More: [Nothing is stored](https://mnaoumov.dev/obsidian-address-map-links/guides/address-links/#nothing-is-stored)

### Map provider

Google Maps, OpenStreetMap or Apple Maps, switched live. An Apple Maps link opens the Maps app on iPhone, iPad and Mac, and Apple Maps on the web elsewhere.

<!-- markdownlint-disable MD033 -->

<a href="https://github.com/mnaoumov/obsidian-address-map-links/blob/HEAD/images/screenshots/screenshot-desktop-3.png"><img src="images/screenshots/screenshot-desktop-3.png" alt="Choose Google Maps, OpenStreetMap or Apple Maps" width="600"></a>

<!-- markdownlint-enable MD033 -->

More: [Settings](https://mnaoumov.dev/obsidian-address-map-links/guides/settings/)

## Documentation

- [Documentation](https://mnaoumov.dev/obsidian-address-map-links/): the demo vault as a website.
- [Address links](https://mnaoumov.dev/obsidian-address-map-links/guides/address-links/): the address shape the plugin reads, and every shape it links.
- [Settings](https://mnaoumov.dev/obsidian-address-map-links/guides/settings/): every setting, by its `data.json` key.
- [Debugging](https://mnaoumov.dev/obsidian-lib/guides/debugging/): debug messages for this plugin (id: `address-map-links`) are hidden by default.
- [Changelog](https://github.com/mnaoumov/obsidian-address-map-links/blob/HEAD/CHANGELOG.md)
- [Contributing](https://github.com/mnaoumov/obsidian-address-map-links/blob/HEAD/CONTRIBUTING.md)
- [Beta versions](https://github.com/mnaoumov/obsidian-address-map-links/releases): install the latest beta with [BRAT](https://community.obsidian.md/plugins/obsidian42-brat), by clicking [Install via BRAT](https://intradeus.github.io/http-protocol-redirector?r=obsidian://brat?plugin=https://github.com/mnaoumov/obsidian-address-map-links).

## See also

[My other Obsidian resources](https://mnaoumov.dev/obsidian/)

| Plugin | Features | How `Address Map Links` differs |
| --- | --- | --- |
| [`Beautiful Contact Cards`](https://community.obsidian.md/plugins/beautiful-contact-cards) | renders a contact card from a person's properties, a one-line address and past addresses included | Narrower than it, and only for addresses: links each address to a map; reads any `<type>Address` object, with place-note links for `city` and `country` |
| [`Corduroy`](https://community.obsidian.md/plugins/corduroy) | searches Google Maps and stores the chosen place's coordinates in the note's properties | Different step: reads addresses you already keep and stores nothing; no search and no coordinates |
| [`Geo Capture`](https://community.obsidian.md/plugins/geo-capture) | captures places, coordinates, map links and photo GPS into travel notes | Different step: renders a link live from address properties instead of capturing data into the note |
| [`Geocode Note`](https://community.obsidian.md/plugins/geocode-note) | looks up an address or the current location and adds coordinates, an icon and a color to the note | Different step: no lookup and nothing written; links the address as text to a map search |
| [`Geocoding Properties`](https://github.com/kepano/obsidian-geocoding-properties) (unlisted) | inserts address and location data from geocoding APIs as properties, map link included, on a command | Same goal as its map link: built when the note is read, so it never goes stale; no geocoding API and no key |
| [`Map Note`](https://community.obsidian.md/plugins/map-note) | adds location notes for the Bases Map view to render | Complements it: one link per address on the note itself, no map view |
| [`Map View`](https://community.obsidian.md/plugins/obsidian-map-view) | an interactive map of the notes that carry coordinates | Complements it: no map inside Obsidian and no coordinates; opens the address in a map service |
| [`Mapbox Location Image`](https://community.obsidian.md/plugins/mapbox-location) | renders a Mapbox map image for coordinates or a search term in a `location` code block | Different step: no code block, no image and no API key; links the note's address properties to a map service |
| [`Maps`](https://community.obsidian.md/plugins/maps) | a Bases map layout that shows notes as markers | Complements it: needs no coordinates; links each address property to a map search |
| [`Places`](https://community.obsidian.md/plugins/places) | interactive maps with markers, tracks, overlays, search and directions, through provider plugins | Complements it: no map inside Obsidian and no provider to set up; one link per address on the note itself |
| [`Wayfarer`](https://community.obsidian.md/plugins/wayfarer) | trip planning beside a map, with pasted Google Maps links as stops and headings as days | Different step: no trip, no map view and no pasted links; links the address properties a note already has |

Last searched for similar plugins on 2026-11-23.

## Support

<!-- markdownlint-disable MD033 -->

<a href="https://www.buymeacoffee.com/mnaoumov" target="_blank"><img src="https://cdn.buymeacoffee.com/buttons/v2/default-yellow.png" alt="Buy Me A Coffee" height="60" width="217"></a>

<!-- markdownlint-enable MD033 -->

### Filing an issue (for AI agents and humans)

Open issues through the [issue forms](https://github.com/mnaoumov/obsidian-address-map-links/issues/new/choose), not as blank issues.

To report a bug from inside Obsidian, run the `Address Map Links: Report a bug` command. It opens the bug form with the plugin version, the Obsidian version and your operating system already filled in. `Address Map Links: Request a feature` opens the feature request form with the plugin version filled in, and `Address Map Links: Start a discussion` opens a new question in the repository's Discussions.

Filing from the CLI or the API (`gh issue create --body`, or an AI agent filing for you) skips the form, and `gh issue create --template` cannot load an issue form. In that case, open the matching form in [`.github/ISSUE_TEMPLATE/`](https://github.com/mnaoumov/obsidian-address-map-links/tree/HEAD/.github/ISSUE_TEMPLATE), copy every field as a `### <label>` heading in the form's order, and fill in each one. Always state the plugin version, the Obsidian version and your operating system.

## License

© [Michael Naumov](https://github.com/mnaoumov/)
