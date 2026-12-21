import type { TopicAnimation } from '../types'

export const requiresNewAnimation: TopicAnimation = {
  scene: 'requiresNew',
  code: 'requiresNew',
  // Lines in content/spring-data/transactional/code/requiresNew.java: 5 = audit insert, 12 = place, 13 = record, 14 = save, 15 = throw, 19 = result
  steps: [{ line: 12 }, { line: 13 }, { line: 5 }, { line: 14 }, { line: 15 }, { line: 19 }],
  text: {
    en: {
      title: 'REQUIRES_NEW: a transaction inside a transaction',
      steps: [
        '`place()` is `@Transactional`, so the proxy starts transaction T1 before the method runs.',
        '`auditLog.record()` uses `REQUIRES_NEW`: Spring suspends T1 and starts T2 on a second database connection.',
        'The insert into `audit` runs in T2. When `record()` returns, T2 commits on its own: the audit row is permanent.',
        'Back in `place()`, T1 resumes and `orders.save(order)` writes the order inside T1. It is not committed yet.',
        '`PaymentDeclinedException` is a `RuntimeException`, so T1 rolls back and the order row disappears.',
        'Result: no order, but the audit row `"attempt 42"` is kept. T2 needed a second connection while T1 held the first, so many concurrent `REQUIRES_NEW` calls can exhaust the pool.',
      ],
    },
    vi: {
      title: 'REQUIRES_NEW: transaction bên trong transaction',
      steps: [
        '`place()` có `@Transactional`, nên proxy mở transaction T1 trước khi method chạy.',
        '`auditLog.record()` dùng `REQUIRES_NEW`: Spring tạm dừng T1 và mở T2 trên một connection thứ hai.',
        'Lệnh insert vào `audit` chạy trong T2. Khi `record()` trả về, T2 tự commit: row audit được lưu vĩnh viễn.',
        'Quay lại `place()`, T1 chạy tiếp và `orders.save(order)` ghi order trong T1. Chưa commit.',
        '`PaymentDeclinedException` là `RuntimeException`, nên T1 rollback và row order biến mất.',
        'Kết quả: không có order, nhưng row audit `"attempt 42"` vẫn còn. T2 cần connection thứ hai trong khi T1 đang giữ connection đầu, nên nhiều lời gọi `REQUIRES_NEW` cùng lúc có thể làm cạn pool.',
      ],
    },
  },
}
