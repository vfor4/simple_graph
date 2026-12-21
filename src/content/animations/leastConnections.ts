import type { TopicAnimation } from '../types'

export const leastConnectionsAnimation: TopicAnimation = {
  scene: 'leastConnections',
  code: 'algorithms',
  // Lines in content/system-design/fundamentals/load-balancing/code/algorithms.java:
  // 11 = least connections, 12 = scan every server, 13 = the one with the fewest active requests
  steps: [{ line: 11 }, { line: 13 }, { line: 13 }, { line: 13 }, { line: 12 }],
  text: {
    en: {
      name: 'Least connections',
      title: 'Least connections with the same traffic: servers A, B, C',
      steps: [
        'Same traffic as round robin: r1 is a 10 s report, r2–r7 take 15 ms, one every 10 ms. The balancer tracks how many requests each server has in flight (`activeRequests`): all 0.',
        'r1 arrives. Every server has 0, so `min()` takes the first one, A. The 10 s report starts there.',
        'r2 arrives 10 ms later. A has 1, B and C have 0, so it goes to B.',
        'Each new request goes to the server with the fewest in flight: r3, r5 and r7 to C, r4 and r6 to B, as their 15 ms requests finish. A, still busy with the report, gets nothing more, and no request waits.',
        'The cost: for every request, `stream().min()` reads the count of every server, O(N). That is cheap for 3 servers but more work for hundreds, and with several balancer instances each one only sees its own connections. Power of two choices, in the same file, compares just two random servers instead.',
      ],
    },
    vi: {
      name: 'Least connections',
      title: 'Least connections với cùng lưu lượng: server A, B, C',
      steps: [
        'Cùng lưu lượng như round robin: r1 là một báo cáo mất 10 s, r2–r7 mất 15 ms, cứ 10 ms một request. Balancer theo dõi số request đang xử lý của mỗi server (`activeRequests`): tất cả bằng 0.',
        'r1 đến. Server nào cũng có 0, nên `min()` lấy server đầu tiên, A. Báo cáo 10 s bắt đầu chạy ở đó.',
        'r2 đến sau 10 ms. A có 1, B và C có 0, nên nó vào B.',
        'Mỗi request mới vào server đang xử lý ít request nhất: r3, r5 và r7 vào C, r4 và r6 vào B, khi các request 15 ms của chúng xong. A vẫn bận với báo cáo nên không nhận thêm gì, và không request nào phải chờ.',
        'Cái giá: với mỗi request, `stream().min()` đọc bộ đếm của mọi server, O(N). Với 3 server thì rẻ, nhưng với hàng trăm server thì tốn hơn, và khi có nhiều instance balancer, mỗi instance chỉ thấy các kết nối của chính nó. Power of two choices, trong cùng file, chỉ so sánh hai server ngẫu nhiên.',
      ],
    },
  },
}
