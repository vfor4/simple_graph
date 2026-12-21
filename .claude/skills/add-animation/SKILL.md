---
name: add-animation
description: Add a step-by-step SVG animation to a Knowledge Garden topic (animation data in src/content/animations, a scene or DiagramScene spec, registrations and locale keys). Use when the user asks to add, build or animate a topic, scene or diagram, or works through docs/animation-plan.md.
---

# Add an animation

Read `docs/animation-plan.md` first: it has the recipe ("How to add one"), the `DiagramSpec` format, and a planned step list for many topics. If the topic is in the plan, follow its steps.

## 1. Gather

- Topic id and its code file: `npm run -s content:index -- <topic-id>` shows the path and code file names. Read that `code/<name>.java` (and the topic's `en.yaml` for the facts the captions must match). Note the 1-based line numbers each step points at.
- Choose the scene type, simplest first:
  - **DiagramScene** (boxes, arrows, moving tokens): a data spec, no component. Copy `scenes/diagrams/tokenBucket.ts` or `threadStates.ts`.
  - **TwoThreadsScene** (two threads + one shared value): frames only, like `RaceConditionScene.tsx`.
  - **Hand-written SVG** only if neither fits: copy `HashMapScene.tsx`.

## 2. Write (one name = `<name>`, camelCase)

1. `src/content/animations/<name>.ts`: `export const <name>Animation: TopicAnimation = { scene, code, steps: [{ line }], text: { en, vi } }`. Add a comment with the code file path and what each line number is. Captions: one per step in every language, short, backticks for code, accurate (say "simplified" when the picture simplifies).
2. Scene:
   - DiagramScene: `src/components/StepAnimation/scenes/diagrams/<name>.ts` exporting `<NAME>: DiagramSpec`, one frame per step, viewBox 420 × `height`.
   - Component: `scenes/<Name>Scene.tsx` (+ `.css` beside it), `className="kit-scene"`, viewBox 420 wide, built from `sceneKit.tsx`; per-step state in a `FRAMES` array indexed by `step`.
3. Register:
   - `src/content/animations/index.ts`: `'<topic-id>': <name>Animation`. A topic that already has one takes an array (`[a, b]`): every animation in it needs `text.<lang>.name`, its short label in the switcher.
   - `src/components/StepAnimation/scenes/index.ts`: `<name>: diagram(<NAME>)` or the component
4. Locale keys in **both** `src/i18n/locales/en.json` and `vi.json` under `scenes.<name>` (at least `label`, the aria label). Reuse `scenes.words.*` for shared words (client, database, committed…) and add new shared ones there.

## Rules that bite

- Code text in scenes is literal; every UI word goes through `t('scenes.…')`.
- No `style` props, no hex colors (also not in motion `animate`): use `Tone` / CSS classes and `var(--…)` tokens.
- frames count = steps count = captions count per language.
- `line` must point at the right line of the topic's code file: re-check after any edit to the `.java` file.

## 3. Verify

- `npm run build` (types + content validation).
- Load the page (`npm run dev`), open the topic, step through every frame in both languages and at least one dark theme: text must not overflow boxes, tokens must land where intended. Use the `run` skill if available.
- Update `docs/animation-plan.md` ("Done already" line) if the animation was in the plan.
