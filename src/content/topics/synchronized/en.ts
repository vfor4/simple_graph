import type { TopicText } from '../../types'

export const en: TopicText = {
  reminder:
    '`synchronized` lets only one thread at a time hold an object\'s monitor lock. The guarded code runs one thread at a time, and its changes are visible to the next thread that takes the same lock.',
  explanation: {
    intro:
      'Every Java object has a built-in lock called a monitor. `synchronized` makes a thread acquire that lock before running a block of code and release it afterwards.',
    details: [
      'When a thread reaches a `synchronized` block, it tries to acquire the monitor of the object in parentheses. If no other thread holds it, the thread takes the lock and continues. If another thread holds it, the thread is BLOCKED until the lock is released.',
      'The lock is released automatically when the block ends, whether it finishes normally or throws an exception. A synchronized instance method locks `this`; a static synchronized method locks the `Class` object.',
      'Besides mutual exclusion, `synchronized` guarantees visibility: everything a thread wrote before releasing a lock is visible to the next thread that acquires the same lock.',
    ],
    rules: [
      'Threads only exclude each other when they lock the same object.',
      'The lock is reentrant: a thread that already holds it can enter again without blocking itself.',
      'Keep the critical section short. Every other thread that needs the lock waits for it.',
      'A thread BLOCKED on a monitor cannot be interrupted while it waits.',
    ],
    takeaways: [
      'Use it to protect shared, mutable state that several threads read and write.',
      'Lock on a private final object you control.',
      'For timeouts, fairness or try-lock, consider `ReentrantLock`.',
    ],
    note: '`synchronized` protects data only if every access to that data goes through the same lock, including reads.',
  },
  examples: [
    { codeId: 'block', title: 'Synchronized block', description: 'Protect only the critical section with a private lock object. The animation follows this example.' },
    { codeId: 'method', title: 'Synchronized methods', description: 'An instance method locks `this`; a static method locks the class.' },
    { codeId: 'threads', title: 'Two threads, one counter', description: 'Without synchronization this would often print less than 20000.' },
  ],
  pitfalls: [
    {
      title: 'Locking on different objects',
      why: 'Each object has its own monitor. If two threads lock different instances, or a lock created inside the method, they never block each other.',
      fix: 'Share one lock object between all code that touches the same data, usually a private final field.',
      codeId: 'newLock',
    },
    {
      title: 'Locking on strings or boxed values',
      why: 'String literals and small Integer values are shared across the JVM, so unrelated code may lock the same object and cause contention or deadlocks.',
      fix: 'Lock on a private final Object that no other code can reach.',
      codeId: 'stringLock',
    },
    {
      title: 'Slow work inside the lock',
      why: 'Network calls, database queries or sleeping while holding the lock make every other thread wait, so throughput drops to one request at a time.',
      fix: 'Do the slow work outside, then lock only to read or update the shared state.',
      codeId: 'slowWork',
    },
    {
      title: 'Forgetting to synchronize reads',
      why: 'Without the lock, a reader can see a stale or half-updated value because there is no visibility guarantee.',
      fix: 'Guard reads with the same lock, or use `volatile` or atomic classes for single values.',
    },
  ],
  useCases: [
    {
      title: 'Lazy initialization of an expensive client',
      scenario: 'A service creates a heavy client, such as an SDK connection, only on first use. Several request threads may reach it at the same time.',
      why: '`synchronized` with double-checked locking makes sure only one instance is created, and `volatile` publishes it safely.',
      codeId: 'lazyInit',
    },
    {
      title: 'A small in-memory cache in a singleton bean',
      scenario: 'A Spring singleton keeps a `LinkedHashMap` as an LRU cache of recently used exchange rates. All request threads share the same bean.',
      why: '`LinkedHashMap` is not thread-safe. A lock keeps reads and writes consistent without adding a dependency.',
      codeId: 'cache',
    },
    {
      title: 'Keeping two fields consistent',
      scenario: 'An order aggregate updates `reserved` and `available` stock together. A reader must never see one updated without the other.',
      why: 'Atomic classes protect one value. `synchronized` makes the update of several fields a single step for other threads.',
    },
  ],
  animation: {
    title: 'How two threads share one monitor',
    steps: [
      'Thread A reaches `synchronized (lock)` and wants to enter the block.',
      'The monitor is free, so Thread A acquires the lock and runs the critical section.',
      'Thread B tries to enter, but Thread A holds the lock. Thread B is now BLOCKED.',
      'Thread A leaves the block and releases the lock automatically.',
      'Thread B acquires the lock and enters the block.',
    ],
  },
}
