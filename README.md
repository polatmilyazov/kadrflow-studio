# KadrFlow Studio

A small, offline-first, bilingual (Uzbek / English) open-source tool for AI-assisted independent film production. Plan scenes and character references, create consistent structured prompts, and catch missing continuity notes before spending video-generation credits.

## Quick start

Open `index.html` in a current desktop or mobile browser. No install, account, server, API key or external network request is required. For a local HTTP preview:

```sh
python3 -m http.server 8080
```

Visit http://localhost:8080. The sample film is fictional and provided only as a demonstration.

## Workflow

1. Open Project settings and define model, resolution, aspect ratio, visual rules, dialogue language and audio policy.
2. Create character reference cards. Reference labels (such as `@image_1`) point to images that you must attach separately in your generation platform. The app stores labels, not the actual images or biometric data.
3. Build a scene list (including duration, action, camera shots, dialogue, cast, start/end states).
4. Review continuity warnings. Adjacent scene states are compared as normalized text, not images. A legitimate scene transition may need a manual review even if the text differs.
5. Copy the structured prompt into your video-generation model, add your references there, and review the actual generated result. The app cannot enforce face lock or guarantee model compliance.
6. Export the full project as JSON or the scene prompt pack as TXT. Import a saved JSON project to continue later.

## Features

- Editable scene list, reorder, duplicate, delete, draft/review/ready statuses.
- Character cards, explicit reference mapping and persistent costume/prop rules.
- English structured prompt builder; content and dialogue are preserved verbatim.
- Model-agnostic prompt format (Seedance, Kling, HappyWan and other generators can be named).
- Continuity and missing-field checks, including adjacent scene states.
- Local storage, explicit JSON backup/import, prompt-pack export.
- No dependencies, analytics, remote calls or API credentials.

## Scope and limitations

This is a v0.1 planning tool, not an AI video generator or a video-analysis model. It does not call any provider, consume credits, upload assets, or validate actual faces, audio, physics or footage. Text checks are deliberately deterministic and conservative. Exact model settings and model-specific reference syntax must be adapted by the user. Browser local storage is device/profile-specific and may be cleared; JSON backup is essential. Imported projects replace the active one after confirmation; use one active project at a time.

## Tests

Node.js 18+ (no npm packages needed):

```sh
node --test tests/core.test.cjs
```

The tests exercise prompt generation, character references, continuity comparisons, malformed import validation and prompt-pack export.

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md). Ideas: shot duration validation against current provider capabilities, localized prompt templates, multi-project management, optional local image-reference thumbnails, accessible keyboard improvements, and timeline export. Please avoid committed private project data, API keys, footage or face images.

## License

MIT. See [LICENSE](LICENSE).
