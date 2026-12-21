---
name: add-topic
description: Add a new topic (or subtopic) to the Knowledge Garden content tree, optionally with a full lesson (reminder, explanation, examples, pitfalls, useCases, questions) and Java code files. Use when the user asks to add, create or write a topic, lesson or subtopic under content/.
---

# Add a topic

`content/` is large: never glob, grep or read it broadly. The format is in `content/README.md` and `content/schema/lesson.schema.json`; read those, not other topics, except the one model topic named below.

## 1. Find where it goes

- `npm run -s content:index` for the whole tree, or `npm run -s content:index -- <parent-id>` for one subtree. Indentation = folder path.
- Pick the parent folder and an id: lowercase letters, digits, dashes, unique across the whole tree (search the index output for it). `root` is reserved.
- `order` = position among siblings: read the siblings' `topic.yaml` and pick the next number (or renumber if it belongs in the middle).

## 2. Create the files

```
<parent path>/<id>/
  topic.yaml        order: <n>
  en.yaml           title + description (+ lesson sections)
  vi.yaml           same sections, same item counts, Vietnamese
  code/<name>.java  only if a section uses `code: <name>`
```

- Title + description alone is valid: the lesson shows as "Soon".
- For a lesson, open one complete model first: `synchronized` (concept sections) and `hashmap` (questions). Find their paths with `content:index`.
- Every language listed in `src/i18n/locales/` (currently en, vi) needs its own yaml with the same sections and the same number of items in each.
- Text in `backticks` renders as inline code. Mark uncertain facts with `[verify: note]` rather than guessing.
- Java files: keep them short and compilable-looking; their line numbers may later be used by an animation.

## 3. Validate

```
npm run check:content
```

Fix every error it lists (file + field). It also lists `[verify]` marks: mention any you added to the user.

## 4. Optional

- An animation for this topic: use the `add-animation` skill.
- After big content changes run `npm run build` once (it runs the same validation plus type-checking).
