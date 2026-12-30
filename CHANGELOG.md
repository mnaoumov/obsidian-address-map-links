# CHANGELOG

## 1.3.0

This release has 1 new feature, 3 fixes and 4 documentation changes. 9 maintenance commits (tests, build, CI, refactoring, dependencies) are not listed.

### New

- **commands:** add `Request a feature` and `Start a discussion`

### Fixed

- **settings:** never save the defaults over settings that could not be read
- **notices:** keep plugin notices until read, close update notice on any button
- **manifest:** give manifest.json the README's one-line description

### Documentation

- **agents:** say that a CI release runs both integration suites
- add .env.example with every key of .env
- **agents:** drop the lifted `dprint` hold
- **agents:** record the 1.2.0 release and the held dependencies

## 1.2.0

This release has 1 fix and 6 documentation changes. 11 maintenance commits (tests, build, CI, refactoring, dependencies) are not listed.

### Fixed

- **captures:** keep the film stage input a stage literal

### Documentation

- say properties instead of frontmatter in the README
- **agents:** record the hero film and the four-audience README
- **readme:** follow the four-audience skeleton with the demo film as hero
- build the documentation site from the demo vault
- sign the license as Michael Naumov
- **agents:** record the 1.1.0 release

## 1.1.0

This release has 1 new feature, 1 fix and 7 documentation changes. 6 maintenance commits (tests, build, CI, refactoring, dependencies) are not listed.

### New

- **map-provider:** add Apple Maps as a third map provider

### Fixed

- **test:** hold the test:coverage gate at 100%

### Documentation

- **readme:** add the missing comma to the Debugging section
- write command names as one code span
- say the Open demo vault command is desktop-only
- **screenshots:** recapture the store screenshots with the Apple Maps provider
- **readme:** refresh the See also table with four more related plugins
- **readme:** switch to the plugin badge line
- **readme:** show the Buy Me a Coffee button in the Support section

## 1.0.1

This release has 1 fix and 2 documentation changes. 1 maintenance commit (tests, build, CI, refactoring, dependencies) is not listed.

### Fixed

- **deps:** override katex and moment past their audit advisories

### Documentation

- link the community directory listing
- link the changelog from the README

## 1.0.0

First release of `Address Map Links`: a note's address properties shown as clickable map links, right under the properties, in Reading view and Live Preview. Nothing is written into the note, so the link always follows the current values.

- **One map link per address**: every property whose name ends in `Address` and whose value is an object, such as `homeAddress`, `workAddress` or a `<type>Address` of your own, gets a link labelled `Home`, `Work` or the type in sentence case.
- **Partial addresses**: `street`, `city` and `country` are all optional, so a city and a country alone, or a street alone, still link.
- **Place notes**: a `city` or `country` that links to a note reads as that note's `title` property, or its name. A link to a missing note reads as its own text. Renaming a place note keeps the map link current.
- **Map provider**: Google Maps by default, OpenStreetMap as a setting, switched live. On Android a Google Maps link opens the Maps app.
- Works on desktop and mobile.
- A demo vault ships with the release, with an **Open demo vault** command and a **Report a bug** command.
