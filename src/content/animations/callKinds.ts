import type { TopicAnimation } from '../types'

// Code files in content/system-design/rpc/grpc-streaming/code/; line numbers per step.

export const unaryCallAnimation: TopicAnimation = {
  scene: 'unaryCall',
  code: 'unary',
  // 11 = client call, 4 = server method, 6 = onNext, 7 = onCompleted
  steps: [{ line: 11 }, { line: 4 }, { line: 6 }, { line: 7 }],
  text: {
    en: {
      name: 'Unary',
      title: 'Unary: one request, one response',
      steps: [
        'The client calls `stub.send(req)`. One HTTP/2 stream opens; the request goes out as headers plus one message, and the client half-closes its side (`END_STREAM`): it will send nothing more.',
        'The server method `send` is called with the whole request and a `StreamObserver` for the answer.',
        'It sends exactly one response with `onNext`.',
        '`onCompleted` sends the trailers with `grpc-status: 0`. The stream is closed and the blocking stub returns the response.',
      ],
    },
    vi: {
      name: 'Unary',
      title: 'Unary: một request, một response',
      steps: [
        'Client gọi `stub.send(req)`. Một stream HTTP/2 được mở; request đi ra dưới dạng header cộng một message, và client half-close phía của nó (`END_STREAM`): nó sẽ không gửi gì thêm.',
        'Method `send` phía server được gọi với toàn bộ request và một `StreamObserver` cho câu trả lời.',
        'Nó gửi đúng một response bằng `onNext`.',
        '`onCompleted` gửi trailer với `grpc-status: 0`. Stream đóng lại và blocking stub trả về response.',
      ],
    },
  },
}

export const serverStreamAnimation: TopicAnimation = {
  scene: 'serverStream',
  code: 'serverStreaming',
  // 13 = client call, 5 = snapshot, 7 = each event, 9 = how the call ends
  steps: [{ line: 13 }, { line: 5 }, { line: 7 }, { line: 7 }, { line: 9 }],
  text: {
    en: {
      name: 'Server streaming',
      title: 'Server streaming: one request, many responses',
      steps: [
        'The client calls `streamTimeline(request)` and half-closes: one request is all it sends. The blocking stub returns an `Iterator` straight away.',
        'The server sends a first message with what exists now, a snapshot. The client\'s `hasNext()` was waiting for it.',
        'Something changes in the chat, and the server sends it with another `onNext`. The call is still the same; the client reads it with `next()`.',
        'And again, for as long as there are events: seconds or hours. The server method returned long ago; a subscriber holds the observer and writes to it.',
        'The call ends when the server calls `onCompleted` (as here, trailers with status OK), when it fails with `onError`, or when the client cancels. Then `hasNext()` returns false.',
      ],
    },
    vi: {
      name: 'Server streaming',
      title: 'Server streaming: một request, nhiều response',
      steps: [
        'Client gọi `streamTimeline(request)` và half-close: nó chỉ gửi một request. Blocking stub trả về một `Iterator` ngay lập tức.',
        'Server gửi message đầu tiên với những gì đang có, một snapshot. `hasNext()` của client đã chờ nó.',
        'Có gì đó thay đổi trong chat, và server gửi nó bằng một `onNext` nữa. Vẫn là lời gọi đó; client đọc nó bằng `next()`.',
        'Và lại thế, bao lâu còn sự kiện: vài giây hay vài giờ. Method phía server đã return từ lâu; một subscriber giữ observer và ghi vào nó.',
        'Lời gọi kết thúc khi server gọi `onCompleted` (như ở đây, trailer với status OK), khi nó thất bại bằng `onError`, hoặc khi client hủy. Khi đó `hasNext()` trả về false.',
      ],
    },
  },
}

export const clientStreamAnimation: TopicAnimation = {
  scene: 'clientStream',
  code: 'clientStreaming',
  // 19 = client opens the call, 7 = server onNext per chunk, 8 = running total,
  // 21 = client onCompleted, 12 = the one response
  steps: [{ line: 19 }, { line: 7 }, { line: 8 }, { line: 21 }, { line: 12 }],
  text: {
    en: {
      name: 'Client streaming',
      title: 'Client streaming: many requests, one response',
      steps: [
        'The client opens the call with the async stub. The server method runs at once and returns a `StreamObserver`: the object that will receive the client\'s messages.',
        'The client sends the first chunk with `onNext`; the server\'s observer gets it in its own `onNext` and adds up the bytes.',
        'More chunks follow on the same call. The server handles each one as it arrives, so the whole file never has to be in memory.',
        'The client calls `onCompleted`: a half-close that means "nothing more from me". Until now the server could not answer, because it did not know the upload was over.',
        'Now the server sends its single response, the summary, and completes the call with status OK.',
      ],
    },
    vi: {
      name: 'Client streaming',
      title: 'Client streaming: nhiều request, một response',
      steps: [
        'Client mở lời gọi bằng async stub. Method phía server chạy ngay và trả về một `StreamObserver`: object sẽ nhận các message của client.',
        'Client gửi chunk đầu tiên bằng `onNext`; observer phía server nhận nó trong `onNext` của chính nó và cộng dồn số byte.',
        'Thêm các chunk khác trên cùng lời gọi. Server xử lý từng cái khi nó đến, nên cả file không bao giờ phải nằm trong bộ nhớ.',
        'Client gọi `onCompleted`: một lần half-close nghĩa là "tôi không gửi gì nữa". Trước lúc này server chưa thể trả lời, vì nó không biết việc upload đã xong.',
        'Giờ server gửi response duy nhất của nó, bản tóm tắt, và hoàn tất lời gọi với status OK.',
      ],
    },
  },
}

export const bidiStreamAnimation: TopicAnimation = {
  scene: 'bidiStream',
  code: 'bidi',
  // 6 = server receives, 7 = answers, 15 = pushes on its own, 10 = both complete
  steps: [{ line: 6 }, { line: 7 }, { line: 15 }, { line: 10 }],
  text: {
    en: {
      name: 'Bidirectional',
      title: 'Bidirectional streaming: both sides send whenever they like',
      steps: [
        'The client sends "hi" on the open call. It does not have to wait for anything before sending more.',
        'The server answers "got hi" right away. That is its choice, not a rule: the two directions are independent.',
        'Both send at the same moment: the client sends "bye" while the server pushes "Ana joined", a message the client never asked for. Neither waits for the other.',
        'The client completes its side, the server completes its own, and the trailers end the call with status OK. Either side can also end it early with an error or a cancel.',
      ],
    },
    vi: {
      name: 'Hai chiều',
      title: 'Streaming hai chiều: mỗi phía gửi khi nào nó muốn',
      steps: [
        'Client gửi "hi" trên lời gọi đang mở. Nó không phải chờ gì trước khi gửi thêm.',
        'Server trả lời "got hi" ngay. Đó là lựa chọn của nó, không phải quy tắc: hai chiều độc lập với nhau.',
        'Cả hai cùng gửi một lúc: client gửi "bye" trong khi server đẩy "Ana joined", một message client không hề yêu cầu. Không bên nào chờ bên kia.',
        'Client hoàn tất phía của nó, server hoàn tất phía của mình, và trailer kết thúc lời gọi với status OK. Mỗi phía cũng có thể kết thúc sớm bằng lỗi hoặc hủy.',
      ],
    },
  },
}
