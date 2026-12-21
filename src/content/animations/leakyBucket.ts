import type { TopicAnimation } from '../types'

export const leakyBucketAnimation: TopicAnimation = {
  scene: 'leakyBucket',
  code: 'leakyBucket',
  // Lines in content/system-design/fundamentals/rate-limiting/code/leakyBucket.java:
  // 11 = worker scheduled at a fixed rate, 15 = offer into the queue, 19 = poll one per tick, 20 = run it
  steps: [{ line: 11 }, { line: 15 }, { line: 15 }, { line: 19 }, { line: 20 }],
  text: {
    en: {
      name: 'Leaky bucket',
      title: 'A leaky bucket with a burst: 4 queue slots, 2 requests out per second',
      steps: [
        'The queue is empty. A worker takes one request out every 0.5 s (2 per second), however fast requests arrive. A burst of 6 requests is about to arrive at once.',
        'The burst arrives at t = 0. `queue.offer()` accepts the first 4: they wait in the queue instead of running now.',
        'The queue is full, so `offer()` returns false for the other 2, and they are rejected with 429.',
        'At t = 0.5 s the worker\'s first tick: `poll()` takes one request out and runs it. 3 still wait.',
        'One more every 0.5 s: the queue is empty at t = 2 s. The output stayed a steady 2 per second although the input was a burst, but the last request waited 2 s. A token bucket would have served the burst at once.',
      ],
    },
    vi: {
      name: 'Leaky bucket',
      title: 'Leaky bucket gặp burst: hàng đợi 4 chỗ, xử lý 2 request mỗi giây',
      steps: [
        'Hàng đợi đang trống. Một worker lấy ra một request mỗi 0.5 s (2 request mỗi giây), dù request đến nhanh đến đâu. Một burst 6 request sắp đến cùng lúc.',
        'Burst đến tại t = 0. `queue.offer()` nhận 4 request đầu: chúng chờ trong hàng đợi thay vì chạy ngay.',
        'Hàng đợi đã đầy, nên `offer()` trả về false cho 2 request còn lại, và chúng bị từ chối với 429.',
        'Tại t = 0.5 s, lần chạy đầu tiên của worker: `poll()` lấy một request ra và chạy nó. Còn 3 request đang chờ.',
        'Cứ 0.5 s thêm một request: hàng đợi trống tại t = 2 s. Đầu ra giữ đều 2 request mỗi giây dù đầu vào là một burst, nhưng request cuối phải chờ 2 s. Token bucket thì sẽ xử lý cả burst ngay lập tức.',
      ],
    },
  },
}
