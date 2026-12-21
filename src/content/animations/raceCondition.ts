import type { TopicAnimation } from '../types'

export const raceConditionAnimation: TopicAnimation = {
  scene: 'raceCondition',
  code: 'lostUpdate',
  // Lines in content/java/concurrency/race-condition/code/lostUpdate.java: 11-15 = the interleaving, 21 = the atomic fix
  steps: [{ line: 11 }, { line: 12 }, { line: 13 }, { line: 14 }, { line: 15 }, { line: 21 }],
  text: {
    en: {
      title: 'How an update gets lost',
      steps: [
        '`hits` is 5. Threads A and B both call `hit()`, which runs `hits++`.',
        '`hits++` is three steps: read, add, write. Thread A reads 5 into a register.',
        'Before A writes back, Thread B also reads `hits`. It is still 5.',
        'Thread A adds 1 and writes 6.',
        'Thread B adds 1 to its own stale 5 and also writes 6. Two hits, but the counter only moved by one: A\'s update is lost.',
        'Fix: `AtomicInteger.incrementAndGet()` does the read, add and write as one atomic step, so the second thread starts from 6 and the result is 7.',
      ],
    },
    vi: {
      title: 'Một cập nhật bị mất như thế nào',
      steps: [
        '`hits` đang là 5. Thread A và B cùng gọi `hit()`, tức là chạy `hits++`.',
        '`hits++` gồm ba bước: đọc, cộng, ghi. Thread A đọc 5 vào register.',
        'Trước khi A ghi lại, Thread B cũng đọc `hits`. Giá trị vẫn là 5.',
        'Thread A cộng 1 và ghi 6.',
        'Thread B cộng 1 vào giá trị 5 cũ của nó và cũng ghi 6. Hai lần hit nhưng bộ đếm chỉ tăng một: cập nhật của A bị mất.',
        'Cách sửa: `AtomicInteger.incrementAndGet()` thực hiện đọc, cộng và ghi trong một bước atomic, nên thread thứ hai bắt đầu từ 6 và kết quả là 7.',
      ],
    },
  },
}
