import type { TopicAnimation } from '../types'

export const proxyAnimation: TopicAnimation = {
  scene: 'proxy',
  code: 'selfInvocation',
  // Lines in content/spring-core/aop-proxies/code/selfInvocation.java: 2 = class, 3 = place, 4 = validate, 5 = this.audit, 19 = self.audit fix
  steps: [{ line: 2 }, { line: 3 }, { line: 4 }, { line: 5 }, { line: 19 }],
  text: {
    en: {
      title: 'Why a self-call skips the advice',
      steps: [
        'Spring sees `@Timed` and wraps `OrderService` in a proxy. Other beans are injected with the proxy, not with the real object.',
        'A caller runs `orderService.place(order)`. The call enters the proxy first, so the timing advice runs: `[around] place`.',
        'The advice then calls the real `place()` on the target object, which runs `validate(order)`.',
        '`audit(order)` really means `this.audit(order)`, and `this` is the target, not the proxy. The call never passes through the advice, so `audit` is not timed.',
        'Fix: make the call go through a proxy. Moving `audit()` into another bean is best; calling `self.audit(order)` on an injected proxy also works. Now the advice runs: `[around] audit`.',
      ],
    },
    vi: {
      title: 'Vì sao tự gọi method lại bỏ qua advice',
      steps: [
        'Spring thấy `@Timed` và bọc `OrderService` trong một proxy. Các bean khác được inject proxy, không phải object thật.',
        'Caller gọi `orderService.place(order)`. Lời gọi đi vào proxy trước, nên advice đo thời gian chạy: `[around] place`.',
        'Sau đó advice gọi `place()` thật trên object target, và nó chạy `validate(order)`.',
        '`audit(order)` thực chất là `this.audit(order)`, mà `this` là target, không phải proxy. Lời gọi không đi qua advice, nên `audit` không được đo.',
        'Cách sửa: cho lời gọi đi qua proxy. Tốt nhất là chuyển `audit()` sang bean khác; gọi `self.audit(order)` trên proxy được inject cũng được. Giờ advice chạy: `[around] audit`.',
      ],
    },
  },
}
