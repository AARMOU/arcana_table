<p align="center"><img src="assets/arcana-logo.png" alt="Arcana Table logo" width="180"></p>

# Arcana Table

Arcana Table is an Android app for testing **Magic: The Gathering** decks, built with Commander in mind. Play against AI opponents offline, or with friends over Wi-Fi and online.

**[Get it on Google Play](https://play.google.com/store/apps/details?id=com.arcanatable)** · [Project page](https://aarmou.github.io/arcana_table/) · [Changelog](https://github.com/AARMOU/arcana-chimera/blob/main/CHANGELOG.md)

## What it does

- Runs the rules and AI opponents with the open-source [Forge](https://github.com/Card-Forge/forge) engine.
- Plays Commander, Standard, Pioneer, Modern, Legacy, Vintage, Pauper and Historic.
- Seats up to four players: AI, friends on the same Wi-Fi, or friends in an online room.
- Imports deck lists, and has a deck editor with legality checks and a Commander power level.

Arcana Table is in active beta. Some cards and prompts may not work as expected.

## Source code

The current app is built from **[AARMOU/arcana-chimera](https://github.com/AARMOU/arcana-chimera)**, which combines this project's interface with Forge under GPL-3.0. The source for each build is on its [releases page](https://github.com/AARMOU/arcana-chimera/releases); the latest is [Build 165](https://github.com/AARMOU/arcana-chimera/releases/tag/chimera-0.35.0-chimera-165).

This repository holds the interface that app is based on and the project site. The [android/](android/) folder on `main` is an older snapshot, not the current release. See [android/README.md](android/README.md) for its build notes.

## Project page and Pages deployment

- [index.html](index.html): the project page.
- [closed-testing.html](closed-testing.html): the old invitation page, which now points to Google Play.
- [.github/workflows/pages.yml](.github/workflows/pages.yml): publishes the site and control dashboard when changes land on `main`.

Site changes go through a pull request, which runs [tools/verify_site.test.cjs](tools/verify_site.test.cjs).

## Disclaimer

Arcana Table is an independent fan-made project and is not affiliated with, endorsed, sponsored, or specifically approved by Wizards of the Coast. Magic: The Gathering is a trademark of Wizards of the Coast LLC.
