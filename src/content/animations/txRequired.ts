import type { TopicAnimation } from '../types'

export const txRequiredAnimation: TopicAnimation = {
  scene: 'txRequired',
  code: 'joinOuter',
  // Lines in content/spring-data/programmatic-transactions/code/joinOuter.java:
  // 4 = outer scope, 5 = save, 14 = inner scope joins, 15 = setRollbackOnly, 16 = inner end, 7 = outer commit
  steps: [{ line: 4 }, { line: 5 }, { line: 14 }, { line: 15 }, { line: 16 }, { line: 7 }],
  text: {
    en: {
      name: 'REQUIRED',
      title: 'REQUIRED: two scopes, one transaction',
      steps: [
        'The outer template call finds no active transaction, so it starts a physical one on `conn#1`. Its scope is the "owner" of this transaction.',
        '`orders.save(order)` writes the order inside it. Not committed yet.',
        '`tryReserve()` calls a template too. With `REQUIRED` it finds the active transaction and joins it: a second logical scope, but the same physical transaction and the same connection.',
        'The item is not available, so the inner scope calls `setRollbackOnly()`. Because the transaction is shared, the flag is set on the physical transaction, not only on the inner scope.',
        'The inner scope ends. It is not the owner, so nothing is committed or rolled back here. `tryReserve()` returns normally, and the outer code never sees a problem.',
        'The outer scope tries to commit, finds the rollback-only flag, rolls everything back (the order too) and throws `UnexpectedRollbackException`, so the caller knows its commit did not happen.',
      ],
    },
    vi: {
      name: 'REQUIRED',
      title: 'REQUIRED: hai phạm vi, một transaction',
      steps: [
        'Lời gọi template bên ngoài không thấy transaction nào đang chạy, nên nó bắt đầu một transaction vật lý trên `conn#1`. Phạm vi của nó là "chủ sở hữu" transaction này.',
        '`orders.save(order)` ghi đơn hàng bên trong nó. Chưa commit.',
        '`tryReserve()` cũng gọi một template. Với `REQUIRED` nó thấy transaction đang chạy và tham gia vào: một phạm vi logic thứ hai, nhưng cùng transaction vật lý và cùng connection.',
        'Món hàng không còn, nên phạm vi bên trong gọi `setRollbackOnly()`. Vì transaction được dùng chung, cờ được đặt trên transaction vật lý, không chỉ trên phạm vi bên trong.',
        'Phạm vi bên trong kết thúc. Nó không phải chủ sở hữu, nên không có gì được commit hay rollback ở đây. `tryReserve()` trả về bình thường, và code bên ngoài không thấy vấn đề gì.',
        'Phạm vi bên ngoài thử commit, thấy cờ rollback-only, rollback tất cả (cả đơn hàng) và ném `UnexpectedRollbackException`, để caller biết commit của nó đã không xảy ra.',
      ],
    },
  },
}
