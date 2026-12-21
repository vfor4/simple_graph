import type { TopicAnimation } from '../types'

export const threadMemoryAnimation: TopicAnimation = {
  scene: 'threadMemory',
  code: 'threadMemory',
  // Lines in content/java/concurrency/java-memory-model/code/threadMemory.java:
  // 4 = new Counter(), 8 = int local, 9 = Counter c, 11 = c.count++, 13/14 = start()
  steps: [{ line: 4 }, { line: 13 }, { line: 8 }, { line: 9 }, { line: 14 }, { line: 9 }, { line: 11 }],
  text: {
    en: {
      title: 'What a thread owns and what it shares',
      steps: [
        '`new Counter()` creates one object on the heap. There is one heap for the whole JVM, and every thread can reach it.',
        '`start()` creates Thread 1, and the JVM gives it its own stack. (`main` also runs on a thread with its own stack, not shown here.)',
        'Thread 1 runs the task. The local variable `local` is stored in Thread 1\'s stack.',
        '`Counter c` is a reference: the variable lives on the stack, but the object it points to stays on the heap.',
        'Thread 2 starts with a new, empty stack. Nothing in Thread 1\'s stack is visible to it.',
        'Thread 2 gets its own `local` and its own `c`, but both `c` variables point to the same `Counter` on the heap.',
        'Each `local++` changes only that thread\'s copy, so both are 1. `c.count++` changes the one shared object, so both threads touch the same `count`. Shared objects like this need synchronization, or an update can be lost.',
      ],
    },
    vi: {
      title: 'Thread sở hữu gì và chia sẻ gì',
      steps: [
        '`new Counter()` tạo một object trên heap. Cả JVM chỉ có một heap, và mọi thread đều truy cập được.',
        '`start()` tạo Thread 1, và JVM cấp cho nó một stack riêng. (`main` cũng chạy trên một thread có stack riêng, không vẽ ở đây.)',
        'Thread 1 chạy task. Biến cục bộ `local` được lưu trong stack của Thread 1.',
        '`Counter c` là một reference: biến nằm trên stack, còn object mà nó trỏ tới vẫn ở trên heap.',
        'Thread 2 bắt đầu với một stack mới, trống. Nó không thấy được gì trong stack của Thread 1.',
        'Thread 2 có `local` riêng và `c` riêng, nhưng cả hai biến `c` đều trỏ tới cùng một `Counter` trên heap.',
        'Mỗi `local++` chỉ đổi bản sao của thread đó, nên cả hai đều là 1. `c.count++` đổi object dùng chung, nên hai thread cùng chạm vào một `count`. Object dùng chung như vậy cần đồng bộ hóa, nếu không có thể mất cập nhật.',
      ],
    },
  },
}
