# Contributing to KadrFlow Studio

Thank you for helping independent AI filmmakers plan their projects more reliably.

- Describe the bug or feature in an issue, with a minimal non-private reproducible example.
- Test changes on desktop and mobile widths; keyboard controls should remain usable.
- Keep project data local by default. Do not add a network service, analytics or required API keys without a deliberate design change and clear user consent.
- Add tests for changed core logic and run `node --test tests/core.test.cjs`.
- Keep provider names/model assumptions clearly labeled, and avoid asserting that a prompt guarantees face lock.
- Do not commit copyrighted assets or private face references from real projects.
- Open a PR with a summary, test results, and screenshots for UI changes.

## Maintenance guidance

Maintain a clear release changelog and respond to issues. Prioritize accessibility, portability, reliable data export and reproducible bug reports. Do not fabricate usage, stars, contributors or activity; let adoption grow through genuine use.
