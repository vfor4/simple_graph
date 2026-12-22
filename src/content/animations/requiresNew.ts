import type { TopicAnimation } from '../types'

export const requiresNewAnimation: TopicAnimation = {
  scene: 'requiresNew',
  code: 'requiresNew',
  // Lines in content/spring-data/programmatic-transactions/code/requiresNew.java:
  // 14 = T1 starts, 6 = REQUIRES_NEW template, 7 = audit insert, 16 = save, 17 = throw, 22 = result
  steps: [{ line: 14 }, { line: 6 }, { line: 7 }, { line: 16 }, { line: 17 }, { line: 22 }],
  text: {
    en: {
      name: 'REQUIRES_NEW',
      title: 'REQUIRES_NEW: a transaction inside a transaction',
      steps: [
        '`place()` starts transaction T1 with the default `REQUIRED` template.',
        '`auditLog.record()` uses a `REQUIRES_NEW` template: Spring suspends T1 (unbinds its connection from the thread) and starts T2 on a second connection.',
        'The insert into `audit` runs in T2. When the callback returns, T2 commits on its own: the audit row is permanent.',
        'Back in `place()`, T1 is bound to the thread again and `orders.save(order)` writes the order inside T1. It is not committed yet.',
        '`PaymentDeclinedException` is a `RuntimeException`, so T1 rolls back and the order row disappears.',
        'Result: no order, but the audit row `"attempt 42"` is kept. T2 needed a second connection while T1 held the first, so the pool must be larger than the number of concurrent threads, or `REQUIRES_NEW` calls can wait forever for a connection.',
      ],
    },
    vi: {
      name: 'REQUIRES_NEW',
      title: 'REQUIRES_NEW: transaction bên trong transaction',
      steps: [
        '`place()` bắt đầu transaction T1 bằng template `REQUIRED` mặc định.',
        '`auditLog.record()` dùng template `REQUIRES_NEW`: Spring tạm dừng T1 (gỡ connection của nó khỏi luồng) và mở T2 trên một connection thứ hai.',
        'Lệnh insert vào `audit` chạy trong T2. Khi callback trả về, T2 tự commit: row audit được lưu vĩnh viễn.',
        'Quay lại `place()`, T1 được gắn lại vào luồng và `orders.save(order)` ghi order trong T1. Chưa commit.',
        '`PaymentDeclinedException` là `RuntimeException`, nên T1 rollback và row order biến mất.',
        'Kết quả: không có order, nhưng row audit `"attempt 42"` vẫn còn. T2 cần connection thứ hai trong khi T1 giữ connection đầu, nên pool phải lớn hơn số luồng chạy đồng thời, nếu không các lời gọi `REQUIRES_NEW` có thể chờ connection mãi mãi.',
      ],
    },
  },
}
