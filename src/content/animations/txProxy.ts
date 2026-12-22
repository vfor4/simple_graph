import type { TopicAnimation } from '../types'

export const txProxyAnimation: TopicAnimation = {
  scene: 'txProxy',
  code: 'interceptorFlow',
  // Lines in content/spring-data/transactional/code/interceptorFlow.java:
  // 3 = invoke, 4 = read attributes, 8 = getTransaction, 11 = proceed, 17 = commit, 13 = rollback, 14 = commit on checked
  steps: [{ line: 3 }, { line: 4 }, { line: 8 }, { line: 11 }, { line: 17 }, { line: 13 }, { line: 14 }],
  text: {
    en: {
      name: 'Through the proxy',
      title: 'What happens around a @Transactional method',
      steps: [
        'A caller runs `orderService.place(order)`. It holds the proxy, not your object, so the call enters the proxy\'s `TransactionInterceptor` first.',
        'The interceptor reads the `@Transactional` settings: from the method, or from the class if the method has none. They become the `TransactionDefinition` (simplified: Spring caches them per method).',
        'It calls `tm.getTransaction(attr)`, exactly as in the core topic: a connection is taken and bound to the thread.',
        '`call.proceed()` runs your real `place()` on the target. Repositories inside it find the bound connection.',
        'If `place()` returns normally, the interceptor calls `tm.commit(status)` and passes the result back to the caller.',
        'If it throws a `RuntimeException` (or an `Error`), the rollback rules match: the interceptor calls `tm.rollback(status)` and rethrows the exception.',
        'The surprise: a checked exception, such as `IOException`, does not match the default rules, so the interceptor commits and then rethrows. The caller sees a failure, but the data is saved. Use `rollbackFor` to change that.',
      ],
    },
    vi: {
      name: 'Qua proxy',
      title: 'Điều gì xảy ra quanh một phương thức @Transactional',
      steps: [
        'Caller gọi `orderService.place(order)`. Nó giữ proxy, không phải object của bạn, nên lời gọi đi vào `TransactionInterceptor` của proxy trước.',
        'Interceptor đọc cấu hình `@Transactional`: từ phương thức, hoặc từ lớp nếu phương thức không có. Chúng trở thành `TransactionDefinition` (đơn giản hóa: Spring cache chúng theo từng phương thức).',
        'Nó gọi `tm.getTransaction(attr)`, đúng như trong chủ đề lõi: một connection được lấy ra và gắn vào luồng.',
        '`call.proceed()` chạy `place()` thật của bạn trên target. Các repository bên trong tìm thấy connection đã gắn.',
        'Nếu `place()` trả về bình thường, interceptor gọi `tm.commit(status)` và chuyển kết quả về cho caller.',
        'Nếu nó ném `RuntimeException` (hoặc `Error`), quy tắc rollback khớp: interceptor gọi `tm.rollback(status)` và ném lại exception.',
        'Điều bất ngờ: checked exception, như `IOException`, không khớp quy tắc mặc định, nên interceptor commit rồi mới ném lại. Caller thấy lỗi, nhưng dữ liệu đã được lưu. Dùng `rollbackFor` để thay đổi điều đó.',
      ],
    },
  },
}
