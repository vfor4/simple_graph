import type { TopicAnimation } from '../types'

export const txLifecycleAnimation: TopicAnimation = {
  scene: 'txLifecycle',
  code: 'transactionManager',
  // Lines in content/spring-data/programmatic-transactions/code/transactionManager.java:
  // 8 = definition, 10 = getTransaction, 12 = withdraw, 18 = commit
  steps: [{ line: 8 }, { line: 10 }, { line: 10 }, { line: 12 }, { line: 18 }, { line: 18 }],
  text: {
    en: {
      name: 'Lifecycle',
      title: 'The life of one transaction',
      steps: [
        '`transfer()` describes the transaction it wants in a `TransactionDefinition`: a name and the `REPEATABLE_READ` isolation level. Nothing has happened yet.',
        '`tm.getTransaction(def)`: the transaction manager takes a free connection from the pool and turns auto-commit off. From now on, statements on this connection wait for a commit.',
        'The manager binds the connection to the current thread. This is the key idea: the transaction is "the connection bound to this thread".',
        '`accounts.withdraw()` and `deposit()` need a connection. They look on the thread, find `conn#1`, and use it. The changes exist in the database but are not committed.',
        '`tm.commit(status)` commits `conn#1`, and the changes become visible to everyone. If an exception had been thrown instead, the `catch` block would call `tm.rollback(status)` and both updates would disappear.',
        'Finally the manager unbinds the connection from the thread and returns it to the pool. `TransactionTemplate` and `@Transactional` run exactly these steps for you.',
      ],
    },
    vi: {
      name: 'Vòng đời',
      title: 'Vòng đời của một transaction',
      steps: [
        '`transfer()` mô tả transaction nó cần trong một `TransactionDefinition`: một cái tên và mức isolation `REPEATABLE_READ`. Chưa có gì xảy ra.',
        '`tm.getTransaction(def)`: transaction manager lấy một connection rảnh từ pool và tắt auto-commit. Từ giờ, các câu lệnh trên connection này chờ commit.',
        'Manager gắn connection vào luồng hiện tại. Đây là ý chính: transaction là "connection được gắn với luồng này".',
        '`accounts.withdraw()` và `deposit()` cần một connection. Chúng tìm trên luồng, thấy `conn#1`, và dùng nó. Thay đổi đã có trong database nhưng chưa được commit.',
        '`tm.commit(status)` commit `conn#1`, và mọi người đều thấy thay đổi. Nếu thay vào đó có exception, khối `catch` sẽ gọi `tm.rollback(status)` và cả hai cập nhật biến mất.',
        'Cuối cùng manager gỡ connection khỏi luồng và trả nó về pool. `TransactionTemplate` và `@Transactional` chạy đúng các bước này thay bạn.',
      ],
    },
  },
}
