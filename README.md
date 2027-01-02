# KadrFlow Studio · v0.2.1

An offline-first, trilingual (Uzbek / English / Russian), open-source workspace for planning AI-assisted films. Organize projects, character references, scenes, video previews, prompt packs, continuity notes, estimates and corrections.

[Open KadrFlow Studio](https://polatmilyazov.github.io/kadrflow-studio/) · [O‘zbekcha qo‘llanma](README.uz.md)

## Quick start

Use the online app or serve the repository locally with a current browser:

```sh
python3 -m http.server 8080
```

Visit http://localhost:8080. No installation, account, API key, or backend is required. The bundled example is fictional.

## Workflow

1. **Projects:** Create or import different films and switch between them. v0.1 projects saved on the same browser and origin migrate into the new workspace without erasing the legacy storage key. Imports add a new project rather than replacing your current one.
2. **Project settings:** Choose model, resolution, aspect ratio, style, dialogue and audio rules, and a generic, Seedance, Kling or HappyWan prompt profile. Profiles provide creative guidance, not provider integration or validated API syntax.
3. **Characters:** Define reference labels, identity, clothing, props, voice and continuity. In **References & video**, attach up to five images per character (15 MB each), or one clip per scene (300 MB). Selecting files replaces the previous attachment set. Media stays in the current browser; attach the actual references separately in your generator.
4. **Scenes:** Plan duration, location, cast, action, camera, approved dialogue and beginning/end state. Edit, reorder, duplicate or delete scenes and track their manual production status. Mark dialogue as pending, approved, absent or automatic.
5. **Continuity:** Review missing fields, pending dialogue and matching adjacent states. These are text checks; passing does not certify the footage or change scene status.
6. **Credit calculator:** Enter the actual rate per generation or per second, planned attempts per scene and an optional balance. The calculation is an estimate, not a current provider price or credit charge.
7. **Issue log:** Record problems, corrections and linked scenes. Resolve or reopen issues, with a timestamped status history.
8. **Export:** Download the selected project's JSON and prompt pack. JSON includes settings, scenes, characters and issues, but not media. Back up each project and retain original media files separately.

## Data and limitations

This is a planning and preview tool, not a video generator or vision model. No provider API calls, analytics or upload service are included. It cannot guarantee face lock, physical realism, dialogue accuracy, output format or real visual continuity. Browser local storage and IndexedDB are device/profile/origin-specific. Available storage and video playback depend on the browser, quota and codecs; clearing site data can erase the workspace and attachments. Export regularly. Imported JSON does not restore media, and this version does not sync projects across devices. It supports up to 100 projects locally, subject to the available browser storage.

## Tests

Node.js 18+ (no npm packages):

```sh
node --test tests/core.test.cjs
```

Regression tests exercise prompt building, continuity, project imports, legacy migration, workspace roundtrips, model profiles, dialogue decisions, issue history and credit calculations.

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md). Do not commit private scripts, reference photos, footage, API keys or exported projects. Future improvements could include media backup/restore, timeline export and automated browser testing.

## License

MIT. See [LICENSE](LICENSE).
