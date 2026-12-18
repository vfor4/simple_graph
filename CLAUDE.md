# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project

"Knowledge Garden": a single-page React 19 + TypeScript + Vite app for learning a topic tree (currently Java). The tree is shown as a two-column focus view: the left column stacks the path (ancestors) directly above the focused node, and the right column lists its subtopics. Clicking a node opens a lesson panel on the right. Animations use `motion` (`motion/react`), and i18n uses `i18next` + `react-i18next` with English and Vietnamese. `ui-ref.png` at the repo root is the visual reference.

## Commands

- `npm run dev`: Vite dev server
- `npm run build`: type-check (`tsc -b`) then production build into `dist/`
- `npm run preview`: serve the built `dist/`

There is no test runner and no linter. `npm run build` is the only automated check; the TS config is strict and includes `noUnusedLocals` / `noUnusedParameters`. **A passing build does not mean the page runs.** Load it in a browser after structural or dependency changes.

`vite.config.ts` sets `root` to `realpathSync.native(process.cwd())`. Without it, a working directory with a lowercase drive letter (`c:\…`, which is what VS Code uses) makes Rollup bundle React twice, and the production page crashes with "Cannot read properties of null (reading 'useContext')". Don't remove it.

## Layout of `src/`

- `main.tsx`: imports `./i18n` (initializes i18next as a side effect) and `styles/global.css`, wraps `App` in `MotionConfig reducedMotion="user"`.
- `App.tsx` + `App.css`: page shell (header, heading, footer); renders `LearningWorkspace`.
- `components/<Name>/`: each folder holds its `.tsx` and its own `.css`, imported by the `.tsx`.
- `data/tree.ts`: tree **structure only** (`id`, `children`) plus `findPath()`. No display text.
- `content/`: lesson content (see below).
- `state/learningStatus.ts`: per-topic learning status (`useSyncExternalStore` over `localStorage`).
- `lib/motion.ts`: the shared `spring` transition.
- `i18n/`: setup, `locales/en.json` / `vi.json`, and `useTopicText()`.

## Conventions

- **No `style` props in TSX, and no CSS in `index.html`.** Visual rules go in the component's CSS file. Geometry computed at runtime is applied through motion's `initial`/`animate` (`x`, `y`, `width`, `height`, `left`, `top`).
- **All user-visible UI text goes through `t()`**, including aria-labels and titles. Uppercase labels are normal case in the locales and uppercased with CSS.
- **`en.json` is the source of truth.** `i18n/index.ts` checks `vi satisfies typeof en`, so a missing Vietnamese key fails the build. Plurals use `_one` / `_other`. To add a language: add a locale JSON, register it in `resources` and `LANGUAGES`, add a `language.<code>` label, and add it to every `TopicModule.text`.
- **Topic titles and descriptions** live in the locales under `topics.<id>`; read them with `useTopicText()`. Adding a node = id in `data/tree.ts` + entries in every locale.
- Language and learning status persist in `localStorage` (`knowledge-garden.language`, `knowledge-garden.status`).

## Lesson content (`src/content/`)

Each topic with a lesson is a folder in `content/topics/<id>/`, registered in `content/index.ts`:

- `definition.ts` (`TopicDefinition`, language-neutral): Java snippets keyed by id, and the optional animation script (`scene` id, linked `codeId`, and one `{ line }` per step for code highlighting).
- `en.ts` / `vi.ts` (`TopicText`): reminder, explanation, examples, pitfalls, use cases and step captions. These reference snippets by `codeId`. Backticks in any text render as inline code (`RichText`).
- `TopicModule.text` is a `Record<Language, TopicText>`, so a missing language fails the build. Caption count must match `animation.steps`.

Topics without a module still open the panel: the reminder falls back to the locale description, and the five sections show as disabled ("Soon").

## Architecture

- **`LearningWorkspace`** owns the navigation state: `focusId` and `panelOpen`. Selecting any node (tree card, path pill, breadcrumb) focuses it and opens the panel; selecting the topic whose panel is already open (normally the focus card) closes it. Esc closes the panel first, then walks up the tree. **The panel is the main content and the tree is navigation only:** while the panel is open (and the screen is at least 1000px wide), the `.tree-column` wrapper animates its width from `100%` to `COMPACT_TREE_WIDTH` (exported from `layout.ts` and derived from the `COMPACT` metrics), and the panel fills the rest.
- **`KnowledgeTree`** is controlled (`focusId`, `onSelect`, `compact`). `layout.ts` → `layoutFocus(root, focusId, compact)` places visible nodes in two columns using `REGULAR` or `COMPACT` metrics. The left column holds the `path` pills with the `focus` card directly under them; the focus card is centered on the same line as the `child` column. The `path` and `focus` roles share `columnX`; compact is used while the panel is open, and `.is-compact` hides the focus card's description.
  - `NodeCard`: one component for all roles; stays mounted across focus changes and animates real width/height, so it morphs without stretching text. Role styling is CSS transitions on `.role-*`.
  - `TreeConnections`: one edge per child, keyed by child id. Edges leaving a `path` pill are vertical rails down the left column; edges leaving the focus card are horizontal connectors. Every edge is a single `M … C …` cubic so motion can morph `d` between the two. Keep that structure.
- **`LearningPanel`** is absolutely positioned in the workspace. Motion sets `left` to `COMPACT_TREE_WIDTH + gap`, so the panel is laid out at its final size right away and only slides and fades in; its text never rewraps while the tree shrinks. Header and body are capped at 880px for readable line length. Content is keyed by topic id, so switching topics cross-fades, scrolls to top and resets open sections and the animation step. Below 1000px it becomes a fixed drawer.
  - `TopicDetails`: sticky top bar (breadcrumb + close), header, Quick Reminder, then five `Accordion` sections (multiple can be open). It owns the animation `step`; while the Animation section is open, the step's line is also highlighted in the matching Code Examples block.
- **`StepAnimation`** is a reusable, user-driven player (play/pause, prev/next, reset, step dots; never autoplays). It renders a scene looked up in `StepAnimation/scenes/index.ts` (`SCENES`), and each scene draws one step from a `step` prop. To add an animation: write a scene, register it, and reference it from a topic's `definition.animation.scene`.
- **`CodeBlock`** uses the in-house tokenizer `highlightJava.ts` (no highlighting library). It renders numbered lines, a copy button, and a motion highlight bar positioned by `LINE_HEIGHT` / `PADDING_TOP`, which must match `CodeBlock.css`.
