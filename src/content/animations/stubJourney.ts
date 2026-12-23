import type { TopicAnimation } from '../types'

export const stubJourneyAnimation: TopicAnimation = {
  scene: 'stubJourney',
  code: 'stubs',
  // Lines in content/system-design/rpc/rpc-idea/code/stubs.java:
  // 23 = your call, 7 = encodeCall, 8 = network.send, 16 = decodeCall, 17 = impl.add,
  // 18 = encodeInt, 9 = decodeInt
  steps: [{ line: 23 }, { line: 7 }, { line: 8 }, { line: 16 }, { line: 17 }, { line: 18 }, { line: 8 }, { line: 9 }],
  text: {
    en: {
      title: 'One remote call, add(2, 3), through the stubs',
      steps: [
        'Your code calls `calc.add(2, 3)`, the same line as a local call. But `calc` is a client stub: generated code that implements `Calculator` and talks to the network instead of adding anything.',
        'The client stub marshals the call: the method name and the arguments become bytes. These bytes use a made-up format to keep it short: the name\'s length `03`, the letters `61 64 64` ("add"), then `02` and `03`. Real systems use XDR, protobuf, JSON…',
        'The stub sends the bytes and waits. Your code is blocked on the call for the whole round trip, about a millisecond inside a data center, a million times longer than a local add.',
        'On the server, the server stub reads the bytes in the same agreed format and rebuilds the call: method `add`, arguments 2 and 3.',
        'Only now does the real method run, on the server: `2 + 3 = 5`. It never knows the call came over a network.',
        'The server stub marshals the result, `5`, into bytes (`05`) and sends them back.',
        'The reply crosses the network. Either way could fail here: if this reply is lost, the server has already done the work, but the client never hears about it.',
        'The client stub unmarshals `05` and returns 5, so `sum = 5`. Your code only saw a call and a result; the stubs and the network did everything in between. That is the whole idea of RPC, and also what it hides.',
      ],
    },
    vi: {
      title: 'Một lời gọi từ xa, add(2, 3), đi qua các stub',
      steps: [
        'Code của bạn gọi `calc.add(2, 3)`, cùng một dòng như lời gọi cục bộ. Nhưng `calc` là một client stub: code được sinh ra, hiện thực `Calculator` và nói chuyện với mạng thay vì cộng gì cả.',
        'Client stub marshal lời gọi: tên method và tham số thành byte. Để ngắn gọn, các byte này dùng một định dạng tự đặt: độ dài tên `03`, các chữ `61 64 64` ("add"), rồi `02` và `03`. Hệ thống thật dùng XDR, protobuf, JSON…',
        'Stub gửi byte đi và chờ. Code của bạn bị chặn ở lời gọi trong suốt vòng đi về, khoảng một mili giây trong data center, lâu gấp cỡ một triệu lần một phép cộng cục bộ.',
        'Trên server, server stub đọc byte theo đúng định dạng đã thống nhất và dựng lại lời gọi: method `add`, tham số 2 và 3.',
        'Đến lúc này hàm thật mới chạy, trên server: `2 + 3 = 5`. Nó không hề biết lời gọi đến qua mạng.',
        'Server stub marshal kết quả, `5`, thành byte (`05`) và gửi về.',
        'Phản hồi đi qua mạng. Chiều nào cũng có thể hỏng ở đây: nếu phản hồi này bị mất, server đã làm xong việc, nhưng client không bao giờ biết.',
        'Client stub unmarshal `05` và trả về 5, nên `sum = 5`. Code của bạn chỉ thấy một lời gọi và một kết quả; stub và mạng làm mọi thứ ở giữa. Đó là toàn bộ ý tưởng của RPC, và cũng là thứ nó che đi.',
      ],
    },
  },
}
