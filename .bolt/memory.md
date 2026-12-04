# Project memory

## Product intent & audience

- Landing page for a psychology consultation service.
- Primary audience: Russian-speaking visitors; page content is in Russian.

## Brand personality & voice

- Supportive, calm, professional tone typical of psychology/therapy services (inferred from recreated content).

## Visual design & UX direction

- Single-page landing built with Vite + React (`/src/main.tsx` entry referenced from `index.html`).
- Uses Meta Pixel tracking.
- Design colors exist in project config and were used to rebuild the page (specific palette not yet confirmed).

## Decisions, constraints & rationale

- A deployment failure occurred because app source files were missing; only configuration files remained. Entry point `index.html` failed to resolve `/src/main.tsx`.
- Assistant recreated a minimal working landing page from remaining config clues (title, Meta Pixel, colors) so production build succeeds.
- User was advised that the exact original page can be restored via Version History if the recreation doesn't match.

## Open questions & assumptions

- Original page content/design may differ from the recreation; awaiting user confirmation or a Version History restore.
- Exact brand colors and full copy are unconfirmed.
- Meta Pixel ID reused from config — verify it's correct.