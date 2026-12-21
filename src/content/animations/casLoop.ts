import type { TopicAnimation } from '../types'

export const casLoopAnimation: TopicAnimation = {
  scene: 'casLoop',
  code: 'casLoop',
  // Lines in content/java/concurrency/atomics-cas/code/casLoop.java: 1 = max, 7 = read, 9 = compareAndSet
  steps: [{ line: 1 }, { line: 7 }, { line: 7 }, { line: 9 }, { line: 9 }, { line: 7 }, { line: 9 }],
  text: {
    en: {
      title: 'A CAS loop: read, try, retry',
      steps: [
        '`max` is an `AtomicInteger` holding 5. Thread A calls `recordMax(8)` and Thread B calls `recordMax(7)` at the same time.',
        'A reads `current = 5`. 8 is bigger, so A will try to publish it.',
        'B also reads `current = 5` and will try to publish 7.',
        'B goes first: `compareAndSet(5, 7)` checks that `max` is still 5 and sets it to 7, in one atomic step.',
        'A tries `compareAndSet(5, 8)`, but `max` is now 7, not 5. The CAS fails and changes nothing. No lock and no waiting: A just learns that it lost.',
        'A loops and reads `current = 7`. 8 is still bigger, so it tries again.',
        '`compareAndSet(7, 8)` succeeds and `max` is 8. Lock-free code is this loop: read, compute, CAS, and retry when another thread got there first.',
      ],
    },
    vi: {
      title: 'Vòng lặp CAS: đọc, thử, thử lại',
      steps: [
        '`max` là một `AtomicInteger` đang giữ 5. Thread A gọi `recordMax(8)` và Thread B gọi `recordMax(7)` cùng lúc.',
        'A đọc `current = 5`. 8 lớn hơn, nên A sẽ thử ghi nó.',
        'B cũng đọc `current = 5` và sẽ thử ghi 7.',
        'B chạy trước: `compareAndSet(5, 7)` kiểm tra `max` vẫn là 5 rồi đặt thành 7, trong một bước atomic.',
        'A thử `compareAndSet(5, 8)`, nhưng `max` giờ là 7, không phải 5. CAS thất bại và không thay đổi gì. Không lock, không chờ: A chỉ biết là mình đã thua.',
        'A lặp lại và đọc `current = 7`. 8 vẫn lớn hơn, nên nó thử lần nữa.',
        '`compareAndSet(7, 8)` thành công và `max` là 8. Code lock-free chính là vòng lặp này: đọc, tính, CAS, và thử lại khi thread khác đã làm trước.',
      ],
    },
  },
}
