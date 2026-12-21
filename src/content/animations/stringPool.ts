import type { TopicAnimation } from '../types'

export const stringPoolAnimation: TopicAnimation = {
  scene: 'stringPool',
  code: 'pool',
  // Lines in content/java/core-language/string/code/pool.java: 1 = a, 2 = b, 3 = c (new String), 4 = d (intern), 9 = equals
  steps: [{ line: 1 }, { line: 2 }, { line: 3 }, { line: 4 }, { line: 9 }],
  text: {
    en: {
      title: 'Where string literals live',
      steps: [
        'The literal `"java"` is stored once in the string pool, and `a` points to it.',
        'The same literal again: the JVM reuses the pooled object, so `b` gets the same reference and `a == b` is true.',
        '`new String("java")` always creates a new object on the heap, outside the pool. Same text, different object: `a == c` is false.',
        '`c.intern()` returns the pooled object with the same content, so `d` points to it and `a == d` is true.',
        '`equals` compares the characters, not the references, so `a.equals(c)` is true. Always compare strings with `equals`.',
      ],
    },
    vi: {
      title: 'String literal nằm ở đâu',
      steps: [
        'Literal `"java"` được lưu một lần trong string pool, và `a` trỏ tới nó.',
        'Cùng literal đó: JVM dùng lại object trong pool, nên `b` nhận cùng reference và `a == b` là true.',
        '`new String("java")` luôn tạo object mới trên heap, nằm ngoài pool. Cùng nội dung nhưng khác object: `a == c` là false.',
        '`c.intern()` trả về object trong pool có cùng nội dung, nên `d` trỏ tới đó và `a == d` là true.',
        '`equals` so sánh từng ký tự, không so sánh reference, nên `a.equals(c)` là true. Luôn so sánh string bằng `equals`.',
      ],
    },
  },
}
