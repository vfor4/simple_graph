import type { TopicAnimation } from '../types'

export const roundRobinAnimation: TopicAnimation = {
  scene: 'roundRobin',
  code: 'algorithms',
  // Lines in content/system-design/fundamentals/load-balancing/code/algorithms.java:
  // 2 = the shared counter, 5 = next index modulo the server count, 6 = return that server
  steps: [{ line: 2 }, { line: 5 }, { line: 6 }, { line: 5 }, { line: 5 }],
  text: {
    en: {
      name: 'Round robin',
      title: 'Round robin with one slow request: servers A, B, C',
      steps: [
        'Three servers behind a round-robin balancer. A request arrives every 10 ms: r1 is a report that takes 10 s, r2–r7 take 15 ms. Simplified: each server works on one request at a time, so later requests wait behind the one running.',
        '`next` is 0, so r1 goes to A (0 % 3 = 0). A is busy for the next 10 s.',
        'r2 goes to B and r3 to C, the next turns. B has already finished r2; C is still on r3.',
        'r4: `next` = 3, and 3 % 3 = 0, so it is A\'s turn again. Round robin does not look at load: r4, a 15 ms request, now waits behind the 10 s report.',
        'r5 and r6 go to B and C, and r7 to A again. Every server got the same number of requests, but A holds 3, with r4 and r7 waiting about 10 s, while B and C are almost idle. Equal turns are not equal work when request costs differ.',
      ],
    },
    vi: {
      name: 'Round robin',
      title: 'Round robin với một request chậm: server A, B, C',
      steps: [
        'Ba server đứng sau một balancer round robin. Cứ 10 ms có một request: r1 là một báo cáo mất 10 s, r2–r7 mất 15 ms. Mô hình đơn giản hóa: mỗi server xử lý một request mỗi lúc, nên request đến sau phải chờ request đang chạy.',
        '`next` bằng 0, nên r1 vào A (0 % 3 = 0). A bận trong 10 s tới.',
        'r2 vào B và r3 vào C, theo lượt kế tiếp. B đã xong r2; C vẫn đang chạy r3.',
        'r4: `next` = 3, và 3 % 3 = 0, nên lại đến lượt A. Round robin không nhìn vào tải: r4, một request 15 ms, giờ phải chờ sau báo cáo 10 s.',
        'r5 và r6 vào B và C, r7 lại vào A. Mỗi server nhận số request như nhau, nhưng A đang giữ 3, trong đó r4 và r7 chờ khoảng 10 s, còn B và C gần như rảnh. Chia lượt đều không có nghĩa là chia việc đều khi chi phí của các request khác nhau.',
      ],
    },
  },
}
