import type { TopicAnimation } from '../types'

export const http2MultiplexAnimation: TopicAnimation = {
  scene: 'http2Multiplex',
  steps: [{}, {}, {}, {}, {}],
  text: {
    en: {
      name: 'HTTP/1.1 vs HTTP/2',
      title: 'Three requests on one connection: HTTP/1.1 one after another, HTTP/2 interleaved',
      steps: [
        'HTTP/1.1: the client needs /a, /b and /c from the same server over one connection. It sends `GET /a`; /b and /c must wait until the whole response to /a has come back.',
        '/a is slow. Its response is still being produced, and /b and /c, which would take milliseconds, sit behind it. This is head-of-line blocking; browsers work around it by opening several connections per host.',
        'HTTP/2: each request becomes a stream with its own id (client streams use odd numbers: 1, 3, 5). All three `HEADERS` frames go out at once on the same TCP connection.',
        'Responses come back as `DATA` frames tagged with their stream id, in whatever order they are ready. Streams 3 and 5 finish while stream 1 is still working.',
        'Stream 1 finishes too. The connection stays open for the next requests. One limit remains: all streams share one TCP byte stream, so a lost TCP segment still delays all of them; HTTP/3 over QUIC fixes that.',
      ],
    },
    vi: {
      name: 'HTTP/1.1 và HTTP/2',
      title: 'Ba request trên một kết nối: HTTP/1.1 lần lượt từng cái, HTTP/2 đan xen',
      steps: [
        'HTTP/1.1: client cần /a, /b và /c từ cùng một server qua một kết nối. Nó gửi `GET /a`; /b và /c phải chờ đến khi toàn bộ phản hồi của /a đã về.',
        '/a chậm. Phản hồi của nó vẫn đang được tạo ra, và /b, /c, vốn chỉ mất vài mili giây, phải nằm chờ phía sau. Đây là head-of-line blocking; trình duyệt né nó bằng cách mở nhiều kết nối đến mỗi host.',
        'HTTP/2: mỗi request trở thành một stream có id riêng (stream của client dùng số lẻ: 1, 3, 5). Cả ba frame `HEADERS` đi ra cùng lúc trên cùng một kết nối TCP.',
        'Phản hồi quay về dưới dạng frame `DATA` gắn stream id của nó, theo bất kỳ thứ tự nào sẵn sàng trước. Stream 3 và 5 xong trong khi stream 1 vẫn đang chạy.',
        'Stream 1 cũng xong. Kết nối vẫn mở cho các request tiếp theo. Còn một giới hạn: mọi stream dùng chung một dòng byte TCP, nên một segment TCP bị mất vẫn làm chậm tất cả; HTTP/3 trên QUIC sửa điều đó.',
      ],
    },
  },
}
