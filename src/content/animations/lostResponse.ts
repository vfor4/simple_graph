import type { TopicAnimation } from '../types'

export const lostResponseAnimation: TopicAnimation = {
  scene: 'lostResponse',
  code: 'lostResponse',
  // Lines in content/system-design/rpc/remote-failures/code/lostResponse.java:
  // 2 = the id, 8 = the call, 11 = retryable codes, 13 = backoff then retry,
  // 21 = a repeat returns the stored response, 22 = run the action, 23 = record it
  steps: [{ line: 8 }, { line: 22 }, { line: 23 }, { line: 11 }, { line: 13 }, { line: 21 }, { line: 8 }, { line: 2 }],
  text: {
    en: {
      title: 'A lost response, a retry, and why the same id makes it safe',
      steps: [
        'The client creates an id for this action, `a1`, once, before the first attempt, and sends it with the message "hello".',
        'The server has never seen `a1`, so it runs the action: "hello" is added to the chat.',
        'It records `a1` together with its response in the action log, then sends the response. The response is lost on the way back.',
        'The client\'s deadline passes: `DEADLINE_EXCEEDED`. From where it stands, it cannot tell "never arrived" from "done, reply lost". The outcome is unknown, not failed.',
        'It waits a moment (backoff with jitter) and retries: the same request with the same id, `a1`.',
        'The server finds `a1` in the log. It does not run the action again; it returns the response it stored the first time.',
        'The client gets its answer, and "hello" is in the chat exactly once. At-least-once sending plus deduplication by id gives an exactly-once effect.',
        'What if the retry had used a new id, `a2`? The server has no way to know it is the same action, runs it again, and the chat shows "hello" twice. Create the id once per action, never per attempt.',
      ],
    },
    vi: {
      title: 'Một phản hồi bị mất, một lần thử lại, và vì sao cùng một id làm nó an toàn',
      steps: [
        'Client tạo một id cho hành động này, `a1`, một lần, trước lần thử đầu tiên, và gửi nó kèm tin nhắn "hello".',
        'Server chưa từng thấy `a1`, nên nó chạy hành động: "hello" được thêm vào chat.',
        'Nó ghi `a1` cùng phản hồi vào action log, rồi gửi phản hồi đi. Phản hồi bị mất trên đường về.',
        'Deadline của client hết: `DEADLINE_EXCEEDED`. Từ chỗ của nó, nó không phân biệt được "chưa bao giờ đến" với "đã xong, mất phản hồi". Kết quả là không rõ, không phải thất bại.',
        'Nó chờ một chút (backoff có jitter) rồi thử lại: cùng request với cùng id, `a1`.',
        'Server tìm thấy `a1` trong log. Nó không chạy lại hành động; nó trả về phản hồi đã lưu lần đầu.',
        'Client nhận được câu trả lời, và "hello" nằm trong chat đúng một lần. Gửi ít nhất một lần cộng với loại trùng theo id cho ra tác dụng đúng một lần.',
        'Nếu lần thử lại dùng id mới, `a2` thì sao? Server không có cách nào biết đó là cùng một hành động, chạy nó lần nữa, và chat hiện "hello" hai lần. Hãy tạo id một lần cho mỗi hành động, không bao giờ cho mỗi lần thử.',
      ],
    },
  },
}
