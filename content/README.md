# Content

This folder is the topic database and the top of the tree ("All topics", whose text is in `en.yaml` / `vi.yaml` here). Every folder in it is a top-level topic, and folders inside a topic are its subtopics. The folder name is the topic id: lowercase letters, digits and dashes, such as `spring-boot`. Every id must be unique across the whole tree.

```
en.yaml, vi.yaml          title and description of the top of the tree
java/                     a top-level topic (spring-boot/ sits next to it)
  topic.yaml              settings: order among siblings
  en.yaml                 English text
  vi.yaml                 Vietnamese text
  concurrency/
    synchronized/
      topic.yaml
      en.yaml
      vi.yaml
      code/               Java files used by the lesson
        block.java
```

## Add a topic

1. Create a folder inside its parent topic, such as `java/jvm/class-loading/`, or directly in this folder for a new top-level topic, such as `kotlin/`. The id `root` is reserved.
2. Add `topic.yaml`:
   ```yaml
   order: 4
   ```
3. Add `en.yaml` and `vi.yaml` with at least a title and a description:
   ```yaml
   title: Class Loading
   description: How the JVM finds and loads classes.
   ```

That is enough for the topic to appear in the tree. Its lesson sections show as "Soon" until you add them.

## Add a lesson

Add any of these sections to `en.yaml` and `vi.yaml`: `reminder`, `explanation`, `examples`, `pitfalls`, `useCases` (shown in the Concept tab) and `questions` (the Questions tab). The full format, with a description of every field, is in [schema/lesson.schema.json](schema/lesson.schema.json). The `synchronized` topic is a complete example to copy from.

- Put code in `code/<name>.java` and refer to it as `code: <name>`.
- Text in `backticks` is shown as inline code.
- Every language must have the same sections, with the same number of items.
- `questions` has two numbered lists: `common` (asked most often in interviews) and `deep` (proves real understanding). Each question has an `answer` made of key points and an optional `code`. `hashmap` is a complete example.
- Write `[verify: note]` inside any text to flag a statement that still needs checking. The page shows it with a "Verify" badge, and `npm run check:content` lists every one.

## Check your changes

```
npm run check:content
```

This lists every problem with its file and field. `npm run build` runs the same check and refuses to build invalid content. In VS Code with the YAML extension (recommended by this repo), mistakes are underlined while you type.

Animations are not part of this folder yet. They are still written in code in `src/content/animations/`.
