# Animation plan (Tier 1 + Tier 2)

Done already: synchronized, string, java-memory-model, hashmap, race-condition, atomics-cas, aop-proxies, mvcc, streams, thread (session A), transactional, row-locking, isolation-levels, rate-limiting (session C; later also leaky bucket + sliding window, shown with a switcher), jpa-hibernate-spring-data (layers + dirty checking, switcher), programmatic-transactions (lifecycle + REQUIRED + REQUIRES_NEW, moved from transactional), transactional (now: through the proxy).
DiagramScene is built: `scenes/DiagramScene.tsx`; specs live in `scenes/diagrams/<name>.ts`, registered as `diagram(SPEC)`. Extras beyond the sketch below: spec-level `arrows` (drawn every step), `align: 'start'` on a box, per-frame `label` overrides (status words such as `scenes.words.committed`; a label stacks above the box's code text), tokens may sit on any `Anchor` (box id = center). Examples: `streamsLaziness.ts`, `threadStates.ts`.
Patterns to copy: `HashMapScene.tsx` (hand-written SVG), `RaceConditionScene.tsx` (frames on a shared scene).

## How to add one

1. `src/content/animations/<name>.ts`: `{ scene, code, steps: [{ line }], text: { en, vi } }`. One caption per step, `line` = 1-based line in the topic's `code/<code>.java`. Captions: short, backticks for code, accurate (say "simplified" where a picture simplifies).
2. Scene in `src/components/StepAnimation/scenes/`: SVG, `className="kit-scene"`, viewBox 420 wide, built from `sceneKit.tsx` (`Arrow`, `Chip`, `Tone`, `fade`, `swap`). Code text is literal; UI words via `t('scenes.<scene>.*')`, with an aria `label` key.
3. Register: topic id → animation in `animations/index.ts`; scene id → component in `scenes/index.ts`; locale keys in `en.json` and `vi.json`.
4. One `npm run build` per batch.

## Step 0: `DiagramScene` (generic, data-driven) — done

Most topics below are boxes, arrows and a moving token, so build one renderer and make each scene a spec:

```ts
interface DiagramSpec {
  height: number                    // viewBox is 420 × height
  label: string                     // i18n key for aria-label
  boxes: DBox[]
  frames: DFrame[]                  // one per step
}
interface DBox {
  id: string; x: number; y: number; w: number; h: number
  kind?: 'box' | 'zone' | 'pill' | 'cell'   // zone = dashed container with title top-left
  title?: string                    // i18n key, small uppercase label
  label?: string                    // i18n key, centered sans text
  text?: string | string[]          // code, centered mono lines
}
interface DFrame {
  hide?: string[]                   // box ids not shown in this step
  tone?: Record<string, Tone>
  text?: Record<string, string | string[]>  // per-step code text override
  arrows?: { from: Anchor; to: Anchor; tone?: Tone; dashed?: boolean; label?: string }[]
  tokens?: { id: string; at: string | Point; text?: string; tone?: Tone }[]  // animated between steps (motion x/y)
  chips?: { x: number; y: number; text: string; tone?: Tone; anchor?: 'start' | 'middle' | 'end' }[]
}
type Anchor = `${string}.${'t' | 'r' | 'b' | 'l'}` | Point   // box edge midpoint, or a point
```
Arrow axis follows the side (`l`/`r` → horizontal, `t`/`b` → vertical). Shared UI words go in `scenes.words.*` (client, database, cache, queue, worker, pool, waiting, committed, rolledBack…), scene-specific ones in `scenes.<scene>.*`.

## Tier 1

**1. streams**: `laziness` (DiagramScene with tokens)
Elements column a, bb, ccc, dddd → stages filter, map, findFirst; output log box.
L11 nothing runs until the terminal op · L2 "a" rejected by filter (log `filter a`) · L2 "bb" passes (`filter bb`) · L3 "bb" → map → "BB" (`map bb`) · L4 findFirst takes "BB" and stops; ccc, dddd greyed, never touched.

**2. thread**: `states` (DiagramScene, one token moving between state boxes)
States: NEW, RUNNABLE, BLOCKED, WAITING, TIMED_WAITING, TERMINATED.
L1 NEW · L2 start → RUNNABLE · L5 monitor held elsewhere → BLOCKED, back on acquire · L6 wait() → WAITING until notify · L7 sleep(100) → TIMED_WAITING · L11 run returns → TERMINATED (start() again throws IllegalThreadStateException).

**3. dispatcher-servlet**: `requestJourney` (DiagramScene, request token)
Boxes: Client, Tomcat thread, Filters, DispatcherServlet (hub), HandlerMapping, HandlerAdapter, OrderController, Jackson converter.
L1 `GET /orders/42` · L3 Tomcat picks a worker thread · L4 filter chain · L6 HandlerMapping → `OrderController#get(Long)` + interceptors · L7 adapter: `"42" → 42L` · L17 controller returns OrderDto · L9 converter → `{"id":42,...}` · L10 back out through the filters.

**4. n-plus-one**: `problem` (DiagramScene)
App box, DB box, SQL log with a query counter.
L10 1 query loads 50 orders (count 1) · L13 first `getCustomer().getName()` → +1 · L14 `getLines().size()` → +1 · L12 the loop repeats, log piles up, counter → 101 · L21 101 round trips for one page; caption points to the fix (fetch join / @EntityGraph, `fetchJoin` example).

**5. btree-indexes**: `howItWorks` (DiagramScene)
Root [500|1000]; leaves [100|200|300] [600|700|800] [1200|1500] linked left→right; heap rows below.
L1 index created · L10 `= 700`: root picks the middle child · L10 leaf finds 700 → arrow to heap row (page, row) · L11 BETWEEN 200 AND 700: find 200, then follow the leaf links · L12 ORDER BY … LIMIT 10: read leaves in order, no sort · L17 INSERT also updates the index (cost).

**6. volatile**: `stopFlag` (DiagramScene: main thread, worker with cached copy, memory)
L2 `running = true`; without volatile the worker may keep its own copy · L6 worker loops on that copy · L12 main writes false · L6 worker still sees true and never stops (red) · L2 with volatile every read sees the latest write: worker sees false and exits (green).
Caption note: caches are a simplification; in practice the JIT may also hoist the read out of the loop.

**7. transactional**: `requiresNew` (DiagramScene: two tx lanes + DB rows)
L12 place() starts T1 · L13 record() with REQUIRES_NEW: T1 suspended, T2 starts · L5 insert audit, T2 commits (row kept) · L14 T1 resumes, saves the order · L15 exception → T1 rolls back, order row gone · L19 result: audit kept, no order. Note: REQUIRES_NEW uses a second connection.

**8. row-locking**: `skipLocked` (DiagramScene: workers A, B + job groups 1–10, 11–20, 21–30, 31–40)
L14 without SKIP LOCKED: A locks 1–10, B asks for the same rows and waits (red) · L9 with SKIP LOCKED: B skips them and takes 11–20 at the same time · L11–12 A marks DONE and commits, locks released · L16 B crashes → rollback → 11–20 back to PENDING.

**9. isolation-levels**: `anomalies` (DiagramScene: two lanes T1/T2 over time, value box)
L5 T1 reads balance 100 · L6 T2 updates to 50 and commits · L7 READ COMMITTED: T1 reads 50 (non-repeatable read) · L7 REPEATABLE READ replay: T1 keeps its snapshot → 100 · L12 phantom: count 10 → 11 vs 10 · L21 write skew: both see 2 on call, both go off → 0; only SERIALIZABLE stops it (one tx fails).

**10. rate-limiting**: `tokenBucket` (DiagramScene; tokens as `●●●●○` text)
Capacity 5, refill 1/s. L13 starts full · L21 a request takes a token (4) · L21 burst of 4 more, all accepted (0 left) · L20 next request rejected (429) · L18 a second later, the next call refills lazily (no background thread) and is accepted.

## Tier 2

**11. connection-pooling**: `holdingConnections` (DiagramScene: pool of 10 cells)
L6 save() takes a connection · L7 2 s HTTP call: idle but held (amber) · L9 PDF rendering: still held, 2.5 s total · L11 10 checkouts hold all 10, the 11th waits → 4 checkouts/s · L14–17 short transactions only: connections free most of the time.

**12. caching**: `stampede` (DiagramScene: requests, Redis, inFlight map, DB)
L12 hits served from cache · L1 hot key expires, many requests miss at once · L2 all go to the DB (red, query counter) · L14 fix: computeIfAbsent, the first caller creates the future, the others wait on it · L16–17 one DB query, value cached · L20 every waiter gets the same result. Caption: across servers use a Redis lock (L23).

**13. bean-lifecycle**: `lifecycleOrder` (DiagramScene: vertical phase list, token)
L2 constructor · L3 dependencies injected · L4 Aware callbacks · L5–6 BPP before-init, @PostConstruct · L7–8 afterPropertiesSet, initMethod · L9 BPP after-init: AOP proxy wraps the bean here · L11–13 context closes: @PreDestroy, destroy(), destroyMethod.

**14. ioc-di**: `circular` (DiagramScene)
L2 creating A: its constructor needs B · L5 creating B: needs A · L6 A is still in creation → BeanCurrentlyInCreationException (red) · L14 field injection C↔D: C instantiated empty, exposed early, D gets it, then C gets D · L15 Boot 2.6+ refuses this by default · L18 fix: move shared logic into a third bean.

**15. fail-fast-iterators**: `modCount` (DiagramScene: list cells, modCount, iterator box)
L2 list a, b, c, modCount 3 · L5 iterator created, expectedModCount 3 · L8 next(): 3 == 3, returns a · L2 `list.remove("b")` in the loop → modCount 4 · L13–14 next(): 4 ≠ 3 → ConcurrentModificationException · L5 fix: `it.remove()` updates both counts.

**16. concurrent-hashmap**: `checkThenAct` (TwoThreadsScene, frames only)
Memory `sessions = {}`. L4 A containsKey → false · L4 B containsKey → false · L5 A puts S1 · L5 B puts S2, overwrites: two sessions created (red); each call is thread-safe, the pair is not · L9 computeIfAbsent is atomic per key: B gets A's session (green).

**17. message-queues**: `consumerAck` (DiagramScene: partition offsets, consumer, billing DB)
L5 consumer reads offset 7 · L7 creates the invoice · L8 ack → committed offset 8 · L7 next message: invoice created, crash before ack (red) · L7 restart: redelivered from 8, so processing must be idempotent · L10 committing before processing = at-most-once, a crash loses the message.

**18. composite-indexes**: `columnOrder` (DiagramScene: ~8 sorted index entries)
L2 entries sorted like a phone book · L5 `customer_id = 7` → one contiguous block (green) · L6 `+ status = 'PAID'` → a smaller block · L11 customer 7 + created_at (status skipped): scan the whole customer-7 block and filter (amber) · L14 `status = 'PAID'` alone: matches scattered, can't search (red) · L18–19 rule: equality columns first, range last.

## Suggested batches

- Session A: DiagramScene + 1 streams + 2 thread
- Session B: 3 dispatcher-servlet, 4 n-plus-one, 5 btree-indexes, 6 volatile
- Session C: 7 transactional, 8 row-locking, 9 isolation-levels, 10 rate-limiting
- Session D: 11–14 · Session E: 15–18
