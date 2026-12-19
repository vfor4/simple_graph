# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project

"Knowledge Garden": a single-page React 19 + TypeScript + Vite app for learning a topic tree (currently Java). The tree has three views, switched with a List / Map / Path control in the tree's corner (hidden on phones, which always get the list). **List** (the default) is an indented outline; while a lesson is open it becomes a sidebar beside the lesson panel. **Map** is a left-to-right mind map of the whole tree; clicking a node opens its lesson panel on the right and switches to **Path**, a two-column view: the left column stacks the path (ancestors) directly above the focused node, and the right column lists its subtopics. Animations use `motion` (`motion/react`), and i18n uses `i18next` + `react-i18next` with English and Vietnamese. `ui-ref.png` at the repo root is the visual reference.

## Commands

- `npm run dev`: Vite dev server
- `npm run build`: type-check (`tsc -b`) then production build into `dist/`
- `npm run preview`: serve the built `dist/`
- `npm run check:content`: validate `content/` without building (runs `tools/content/check.ts` directly with Node's type stripping)

There is no test runner and no linter. `npm run build` (which also validates `content/`) is the only automated check; the TS config is strict and includes `noUnusedLocals` / `noUnusedParameters`. **A passing build does not mean the page runs.** Load it in a browser after structural or dependency changes.

`vite.config.ts` sets `root` to `realpathSync.native(process.cwd())`. Without it, a working directory with a lowercase drive letter (`c:\…`, which is what VS Code uses) makes Rollup bundle React twice, and the production page crashes with "Cannot read properties of null (reading 'useContext')". Don't remove it.

## Layout of `src/`

- `main.tsx`: imports `./i18n` (initializes i18next as a side effect) and `styles/global.css`, wraps `App` in `MotionConfig reducedMotion="user"`.
- `App.tsx` + `App.css`: page shell (header, heading, footer); renders `LearningWorkspace`.
- `components/<Name>/`: each folder holds its `.tsx` and its own `.css`, imported by the `.tsx`.
- `content/`: app-side access to the topic data (see below): `tree.ts` (`knowledgeTree`, `findPath()`), `index.ts` (`useTopicText()`, `useTopicContent()`), `types.ts`, `animations/`.
- `lib/motion.ts`: the shared `spring` transition.
- `lib/theme.ts`: light/dark theme state (see Conventions).
- `i18n/`: setup and `locales/en.json` / `vi.json` (UI strings only, no topic text).

## Conventions

- **No `style` props in TSX, and no CSS in `index.html`.** Visual rules go in the component's CSS file. Geometry computed at runtime is applied through motion's `initial`/`animate` (`x`, `y`, `width`, `height`, `left`, `top`).
- **All user-visible UI text goes through `t()`**, including aria-labels and titles. Uppercase labels are normal case in the locales and uppercased with CSS.
- **`en.json` is the source of truth.** `i18n/index.ts` checks `vi satisfies typeof en`, so a missing Vietnamese key fails the build. Plurals use `_one` / `_other`. To add a language: add a locale JSON, register it in `resources` and `LANGUAGES`, add a `language.<code>` label, add a `<code>.yaml` to every topic folder, add it to `TopicAnimation.text`, and add the file glob to `.vscode/settings.json`.
- **Topic text never goes in the locales or in TSX.** It lives in `content/`; read titles and descriptions with `useTopicText()`.
- The language persists in `localStorage` (`knowledge-garden.language`), and the tree view (`outline`, `map` or `path`; the older value `graph` reads as `map`) in `knowledge-garden.treeView` (owned by `LearningWorkspace`).
- **Colors are theme tokens.** Every color in component CSS is a `var(--…)` defined in `styles/global.css`, with light values on `:root` and dark overrides on `:root[data-theme='dark']`. Never write a hex literal in component CSS or TSX (motion `animate` included; toggle a class instead). Add a new token to both blocks.
- The theme (`lib/theme.ts`, `useTheme()` / `setTheme()`) follows the OS setting until the user picks one with `ThemeToggle` in the header, then persists in `localStorage` (`knowledge-garden.theme`). The inline script in `index.html` applies it before first paint to avoid a flash; keep its key in sync.

## Topic data (`content/` at the repo root)

`content/` is the topic database, edited by admins as files; `content/README.md` is their guide. `content/` itself is the root of the tree (id `root`, reserved; title in `content/<lang>.yaml`, no `topic.yaml`; `schema/` and `README.md` beside it are not topics). Each folder below it is a topic (folder name = id, unique across the tree), so top-level topics like `java/` and `spring/` are siblings, and nested folders are subtopics. A topic folder holds `topic.yaml` (`order` among siblings), one `<lang>.yaml` per language (title, description, and optionally reminder, explanation, examples, pitfalls, useCases, questions), and an optional `code/<name>.java` folder that the YAML refers to as `code: <name>`.

- The format is defined by `content/schema/*.schema.json` (JSON Schema, draft-07). `.vscode/settings.json` maps them onto the YAML files for in-editor validation. `src/content/types.ts` (`TopicText`) mirrors `lesson.schema.json` by hand: change both together.
- `tools/content/loadContent.ts` reads and validates everything: schema, YAML syntax, unknown files and folders, topic id format and uniqueness, missing languages, `code` references, and that every language has the same sections with the same item counts (including `questions.common` / `questions.deep`). It also collects `[verify: note]` marks, which `check:content` lists and `RichText` renders as a badge. Languages come from the file names in `src/i18n/locales/`. It collects all problems and throws one `ContentError`.
- `tools/content/vitePlugin.ts` serves the result as `virtual:knowledge-content` (`{ tree, topics }`, typed in `src/content/virtual.d.ts`). Invalid content fails `vite build` and shows the overlay in dev; any change under `content/` reloads the dev page. `yaml` and `ajv` are dev dependencies only: nothing is parsed in the browser.
- **Animations are not in `content/` yet** (deliberately deferred). Each lives in `src/content/animations/<id>.ts` (`TopicAnimation`: scene id, linked `code` name, one `{ line }` per step, and per-language title and step captions), registered in `animations/index.ts` by topic id. Caption count must match `steps`, and `line` numbers refer to the topic's `code/<name>.java`.

Topics without lesson sections still open the panel. A parent topic (one with subtopics) with no lesson content shows only its header (breadcrumb, title, description) with no tabs or body. A leaf without lesson content gets the full layout: the reminder falls back to the description, and the five sections show as disabled ("Soon").

## Architecture

- **`LearningWorkspace`** owns the navigation state: `focusId`, `panelOpen` and the tree `view`. Selecting any node (map card, path pill, breadcrumb) focuses it and opens the panel; selecting the topic whose panel is already open (normally the focus card) closes it. Selecting a topic in map view switches to path view; choosing Map closes the panel (the map never sits beside a lesson). Closing the panel (close button or Esc) keeps the current view. **The panel is the main content and the tree is navigation only:** while the panel is open (and the screen is at least 1000px wide), the `.tree-column` wrapper animates its width from `100%` to `compactTreeWidth(leaf)` in path view (exported from `layout.ts` and derived from the `COMPACT` metrics) or `OUTLINE_SIDEBAR_WIDTH` in list view, and the panel fills the rest. A leaf focus has no subtopics column (its canvas is only the left column wide, and the Subtopics label fades out), so the tree shrinks further and the panel widens.
- **`KnowledgeTree`** is controlled (`focusId`, `onSelect`, `compact` = panel open, `view`, `onViewChange`) and renders the view switch. **Map**: `layoutMap(root, expanded)` lays out the whole tree left to right (role `map`), one column per depth with each parent centered on its visible children. The tree owns `expanded` (default: root and top-level topics; the last focused topic's ancestors are re-expanded on return), shows a `+N` / `−` chip beside nodes with subtopics, lights up the hovered node's trail to the root, and pans by dragging the background. Each top-level branch gets a color through `.branch-<index>` classes (`PlacedNode.branch`, -1 for the root). **List** (`'outline'`, and always on phones ≤700px, where the switch is hidden): `TopicOutline` renders a vertical, indented outline (title opens the lesson, chevron toggles the branch) that shares `expanded`, while a lesson is open the tree column is `OUTLINE_SIDEBAR_WIDTH` wide (on phones the lesson covers the screen). **Path**: `layoutFocus(root, focusId, compact)` places visible nodes in two columns using `REGULAR` or `COMPACT` metrics. The left column holds the `path` pills with the `focus` card directly under them; the focus card is centered on the same line as the `child` column. The `path` and `focus` roles share `columnX`; compact is used while the panel is open, and `.is-compact` hides the focus card's description.
  - `NodeCard`: one component for all roles; stays mounted across focus changes and animates real width/height, so it morphs without stretching text. Role styling is CSS transitions on `.role-*`.
  - `TreeConnections`: one edge per child, keyed by child id. Edges leaving a `path` pill are vertical rails down the left column; edges leaving the focus card are horizontal connectors. Every edge is a single `M … C …` cubic so motion can morph `d` between the two. Keep that structure.
- **`LearningPanel`** is absolutely positioned in the workspace. Motion sets `left` to `compactTreeWidth(leaf) + gap`, so the panel is laid out at its final size right away and only slides and fades in; its text never rewraps while the tree shrinks. Header and body are capped at 880px for readable line length. Content is keyed by topic id, so switching topics cross-fades, scrolls to top and resets open sections and the animation step. Below 1000px it becomes a fixed drawer.
  - `TopicDetails`: header with the breadcrumb (ancestors), the title row with the close button, and the `LessonTabs` switch (Concept / Questions). Concept shows Quick Reminder, then five `Accordion` sections (multiple can be open); Questions renders `QuestionsTab`: the topic's `questions.common` and `questions.deep` as numbered cards whose answers open on click (plus show/hide all), or a placeholder when the topic has none. It owns the animation `step`; while the Animation section is open, the step's line is also highlighted in the matching Code Examples block.
- **`StepAnimation`** is a reusable, user-driven player (play/pause, prev/next, reset, step dots; never autoplays). It renders a scene looked up in `StepAnimation/scenes/index.ts` (`SCENES`), and each scene draws one step from a `step` prop. To add an animation: write a scene, register it, and reference it from a topic's `TopicAnimation.scene`.
- **`CodeBlock`** uses the in-house tokenizer `highlightJava.ts` (no highlighting library). It renders numbered lines, a copy button, and a motion highlight bar positioned by `LINE_HEIGHT` / `PADDING_TOP`, which must match `CodeBlock.css`.
