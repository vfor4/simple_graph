import type { TopicAnimation } from '../types'

export const dirtyCheckingAnimation: TopicAnimation = {
  scene: 'dirtyChecking',
  code: 'dirtyChecking',
  // Lines in content/spring-data/jpa-hibernate-spring-data/code/dirtyChecking.java:
  // 2 = pay(), 3 = findById, 4 = setStatus, 5 = no save(), 6 = end of method: commit and flush
  steps: [{ line: 2 }, { line: 3 }, { line: 4 }, { line: 5 }, { line: 6 }, { line: 6 }],
  text: {
    en: {
      name: 'Dirty checking',
      title: 'Dirty checking: an update without save()',
      steps: [
        '`pay(42)` is `@Transactional`: the transaction starts, and with it an empty persistence context.',
        '`findById` runs a `SELECT`. Hibernate builds the `Order` object, makes it managed, and keeps a snapshot: a copy of the loaded values.',
        '`setStatus("PAID")` only changes the Java object. The snapshot and the database still say `NEW`, and no SQL is sent.',
        'There is no `save()` call. The method returns, the transaction commits, and Hibernate flushes: it compares each managed entity with its snapshot and finds `status` changed.',
        'For each changed entity it writes an `UPDATE` (Hibernate\'s default lists all columns, unless the entity has `@DynamicUpdate`). Then the transaction commits.',
        'The persistence context closes with the transaction: `order` is now detached. Changes made to it after this point are not tracked and never reach the database.',
      ],
    },
    vi: {
      name: 'Dirty checking',
      title: 'Dirty checking: cập nhật mà không cần save()',
      steps: [
        '`pay(42)` có `@Transactional`: transaction bắt đầu, cùng với một persistence context rỗng.',
        '`findById` chạy một `SELECT`. Hibernate tạo đối tượng `Order`, đưa nó thành managed, và giữ một snapshot: bản sao các giá trị đã nạp.',
        '`setStatus("PAID")` chỉ thay đổi đối tượng Java. Snapshot và database vẫn là `NEW`, và chưa có SQL nào được gửi.',
        'Không có lời gọi `save()`. Phương thức trả về, transaction commit, và Hibernate flush: so sánh mỗi entity managed với snapshot của nó và thấy `status` đã đổi.',
        'Với mỗi entity đã đổi, nó ghi một `UPDATE` (mặc định Hibernate liệt kê mọi cột, trừ khi entity có `@DynamicUpdate`). Sau đó transaction commit.',
        'Persistence context đóng cùng transaction: `order` giờ là detached. Thay đổi trên nó sau thời điểm này không được theo dõi và không bao giờ tới database.',
      ],
    },
  },
}
