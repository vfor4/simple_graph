# AGENTS.md

"Knowledge Garden": single-page React 19 + TS + Vite app for learning a topic tree. `motion/react` for animation, `i18next` (en, vi) for UI text. `ui-ref.png` is the visual reference.

## Commands

- `npm run dev` / `npm run build` (`tsc -b` + build + content validation) / `npm run preview`
- `npm run check:content`: validate `content/` only (lists `[verify: …]` marks too)
- `npm run content:index [-- <id>]`: compact topic index (see below)

No tests, no linter; strict TS with `noUnusedLocals`/`noUnusedParameters`. A passing build doesn't mean the page runs: load it in a browser after structural or dependency changes.

Don't remove `root: realpathSync.native(process.cwd())` in `vite.config.ts` (lowercase `c:\` cwd makes Rollup bundle React twice → "reading 'useContext'" crash).

## Working with `content/` (large: don't scan it)

`content/` is the topic database (admin guide: `content/README.md`). Don't read, glob or grep it broadly. **Start with `npm run -s content:index`** (whole tree, ~2.5k tokens) or `npm run -s content:index -- <topic-id>` (one subtree): one line per topic with its title, which sections it has and item counts, code file names and `[verify]` counts. The indentation gives the folder path. Then open only the files you need, and validate with `npm run check:content`. Step-by-step recipes: `.claude/skills/add-topic/SKILL.md` and `.claude/skills/add-animation/SKILL.md`.

- `content/` = root topic (id `root`; title in `content/<lang>.yaml`; `schema/`, `README.md` aren't topics). Each subfolder is a topic; folder name = id, unique across the tree.
- Topic folder: `topic.yaml` (`order`), `<lang>.yaml` per language (title, description, optional reminder/explanation/examples/pitfalls/useCases/questions.common/deep), optional `code/<name>.java` referenced as `code: <name>`.
- Schemas: `content/schema/*.schema.json`. `src/content/types.ts` (`TopicText`) mirrors `lesson.schema.json` by hand: change both.
- `tools/content/loadContent.ts` validates everything (schema, ids, languages from `src/i18n/locales/`, code refs, equal sections/item counts across languages); `vitePlugin.ts` exposes `virtual:knowledge-content`. YAML is parsed at build time only.
- Animations live in `src/content/animations/<id>.ts` (not in `content/`, deliberately), registered in `animations/index.ts` (a topic may list several, e.g. one per algorithm: each then needs `text.<lang>.name` for the switcher); caption count = steps, `line` refers to the topic's code file. Scenes register in `StepAnimation/scenes/index.ts`.
- Scenes are SVG (`className="kit-scene"`, viewBox 420 wide) built from `scenes/sceneKit.tsx` (`Arrow`, `Chip`, `Tone`, `fade`/`swap`). Per-step state is a `FRAMES` array indexed by `step`. `TwoThreadsScene` = two threads + one shared value: a scene on it is just frames (`RaceConditionScene`). `DiagramScene` = boxes/arrows/moving tokens from a data spec in `scenes/diagrams/<name>.ts`, registered as `diagram(SPEC)`. Code text in scenes is literal; UI words go through `t('scenes.<scene>.*')`. Planned animations and the `DiagramScene` design: `docs/animation-plan.md`.

## Rules

- No `style` props in TSX, no CSS in `index.html`. CSS lives beside each component (`components/<Name>/`). Runtime geometry goes through motion `initial`/`animate`.
- Colors are `var(--…)` tokens from `styles/global.css` (light on `:root`; themes `sepia`, `dark`, `claude`, `academic` override them on `:root[data-theme='…']`; add new tokens to every theme, or default them to an existing token as `--code-bg` does). No hex literals in CSS or TSX, including motion `animate`: toggle a class. Fonts are `var(--font-sans)` / `var(--font-mono)`, never font names. The web fonts load from a `<link>` in `index.html` (not a CSS `@import`, which starts too late and makes the text reflow: layout shift).
- All UI text (incl. aria-labels, titles) via `t()`; uppercase via CSS. `en.json` is the source of truth (`vi satisfies typeof en`). Plurals `_one`/`_other`.
- Topic text never goes in locales or TSX; read it with `useTopicText()` / `useTopicContent()`.
- New language: locale JSON + `resources`/`LANGUAGES` + `language.<code>` label + `<code>.yaml` in every topic + `TopicAnimation.text` + `.vscode/settings.json` glob.
- localStorage keys: `knowledge-garden.language`, `.treeView` (`outline`|`map`|`path`; legacy `graph` = `map`), `.theme` (keep in sync with the inline script in `index.html`), `.learned` (JSON array of leaf ids, `lib/learned.ts`), `.place` (last topic + panel open + focus mode, `lib/place.ts`; restored on load), `.shortcutHint` (`hidden` once the focus-mode shortcut card is dismissed for good; the / key (or ?) still toggles it).

## Architecture (non-obvious bits)

- `LearningWorkspace` owns `focusId`, `panelOpen`, `view`. Selecting a node opens its panel; selecting the open one closes it. Selecting in Map switches to Path; choosing Map closes the panel. Panel open (≥1000px): `.tree-column` shrinks to `compactTreeWidth(leaf)` (path) or `OUTLINE_SIDEBAR_WIDTH` (list); below 1000px the panel is a drawer; ≤700px always list view.
- `KnowledgeTree` views: Map `layoutMap`, Path `layoutFocus` (REGULAR/COMPACT metrics in `layout.ts`), List `TopicOutline`. `NodeCard` stays mounted and animates real width/height. `TreeConnections` edges must each stay a single `M … C …` cubic so `d` can morph.
- Focus mode (`F` key / panel button; Esc leaves it first) lives in `App` (hides header/footer); `LearningWorkspace` folds the tree to width 0 and makes it `inert`, and leaves focus mode whenever the panel closes. In focus mode ←/→ open the previous/next topic (`LearningWorkspace`) and ↑/↓ scroll the lesson (`LearningPanel`). With a lesson open, `1`–`5` pick a section tab (`TopicDetails`) and Space opens the next hidden answer in Questions (`QuestionsTab`); both skip while fading out (`useIsPresent`). All single-key shortcuts check `isPlainKey` from `lib/keyboard.ts`.
- Only leaves are marked learned; parents show progress from `leafIds()`. The panel footer has `previousLesson()` (previous leaf in reading order) and `nextLesson()` (first unlearned leaf after the current one, wrapping).
- `LearningPanel` is positioned at its final `left` immediately (only slides/fades), content keyed by topic id. A parent with no lesson shows header only; a leaf with no lesson shows disabled "Soon" sections.
- Shareable links (`lib/deepLink.ts`): hash `#<topic>[/<section>[/<item>]]`, items 1-based (`examples/2`, `questions/common-3`). A hash on load wins over `.place`; `hashchange` opens it via `LearningWorkspace`'s `target` (its `seq` re-keys the lesson). The address bar is kept in sync with `history.replaceState` (workspace writes the topic, `TopicDetails` the section, plus the question last opened). No copy buttons: the address bar is the link. `useLinkTarget` (scroll + flash on arrival) lives in `components/ShareLink/`.
- Search: `SearchPalette` (in `App`, Ctrl/⌘ K or the header button) opens topics through `LearningWorkspace`'s `ref` handle (`open(id)`, unlike `select` never closes). `searchIndex.ts` (pure, no content/DOM imports) builds a MiniSearch index of lesson text (not code) per language and searches it, inside `searchWorker.ts`; the main thread talks to it through `searchClient.ts` (sends the texts on idle; `searchTopics` returns a promise); words are indexed as written and accent-folded, so a query word with accents must match them exactly. AND of words, last word as prefix, typo tolerance from 5 letters, exact-phrase bonus.
- `CodeBlock` uses in-house `highlightJava.ts`; `LINE_HEIGHT`/`PADDING_TOP` must match `CodeBlock.css`.
