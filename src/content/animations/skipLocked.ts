import type { TopicAnimation } from '../types'

export const skipLockedAnimation: TopicAnimation = {
  scene: 'skipLocked',
  code: 'skipLocked',
  // Lines in content/database/transactions/row-locking/code/skipLocked.java: 9 = SKIP LOCKED, 12 = COMMIT, 14 = without it, 16 = crash
  steps: [{ line: 14 }, { line: 9 }, { line: 12 }, { line: 16 }],
  text: {
    en: {
      title: 'A job queue with FOR UPDATE SKIP LOCKED',
      steps: [
        'Without `SKIP LOCKED`, both workers select the same first 10 pending rows. A locks jobs 1–10, and B waits until A commits.',
        'With `SKIP LOCKED`, B skips the rows A has locked and takes the next 10, jobs 11–20. Both workers run at the same time.',
        'A marks its jobs `DONE` and commits. That releases its row locks.',
        'B crashes before committing. Its transaction rolls back, so jobs 11–20 are `PENDING` and unlocked again, and the next worker picks them up. A job can then run twice, so processing should be idempotent.',
      ],
    },
    vi: {
      title: 'Hàng đợi job với FOR UPDATE SKIP LOCKED',
      steps: [
        'Không có `SKIP LOCKED`, cả hai worker cùng chọn 10 row pending đầu tiên. A lock job 1–10, còn B phải chờ tới khi A commit.',
        'Có `SKIP LOCKED`, B bỏ qua các row A đang lock và lấy 10 job tiếp theo, 11–20. Hai worker chạy cùng lúc.',
        'A đánh dấu các job của mình là `DONE` và commit. Lock trên các row được nhả ra.',
        'B bị crash trước khi commit. Transaction của nó rollback, nên job 11–20 trở lại `PENDING` và không còn bị lock, worker tiếp theo sẽ lấy chúng. Khi đó một job có thể chạy hai lần, nên xử lý job cần idempotent.',
      ],
    },
  },
}
