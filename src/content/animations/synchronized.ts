import type { TopicAnimation } from '../types'

export const synchronizedAnimation: TopicAnimation = {
  scene: 'synchronized',
  code: 'block',
  // Lines in content/java/concurrency/synchronized/code/block.java: 6 = synchronized (lock), 7 = count++, 8 = end of block
  steps: [{ line: 6 }, { line: 7 }, { line: 6 }, { line: 8 }, { line: 7 }],
  text: {
    en: {
      title: 'How two threads share one monitor',
      steps: [
        'Thread A reaches `synchronized (lock)` and wants to enter the block.',
        'The monitor is free, so Thread A acquires the lock and runs the critical section.',
        'Thread B tries to enter, but Thread A holds the lock. Thread B is now BLOCKED.',
        'Thread A leaves the block and releases the lock automatically.',
        'Thread B acquires the lock and enters the block.',
      ],
    },
    vi: {
      title: 'Hai thread dùng chung một monitor',
      steps: [
        'Thread A đến `synchronized (lock)` và muốn vào khối code.',
        'Monitor đang trống, Thread A lấy lock và chạy critical section.',
        'Thread B cố vào nhưng lock đang do Thread A giữ. Thread B chuyển sang BLOCKED.',
        'Thread A rời khối code và tự động nhả lock.',
        'Thread B lấy được lock và vào khối code.',
      ],
    },
  },
}
