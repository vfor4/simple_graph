import type { TopicAnimation } from '../types'

export const threadStatesAnimation: TopicAnimation = {
  scene: 'threadStates',
  code: 'states',
  // Lines in content/java/concurrency/thread/code/states.java: 1 = new, 2 = start, 5 = synchronized, 6 = wait, 7 = sleep, 11 = TERMINATED
  steps: [{ line: 1 }, { line: 2 }, { line: 5 }, { line: 6 }, { line: 7 }, { line: 11 }],
  text: {
    en: {
      title: 'The states of a thread',
      steps: [
        '`new Thread(task)` creates the object, but no thread runs yet: the state is `NEW`.',
        '`start()` makes it `RUNNABLE`. Java uses one state for both running and ready to run (waiting for a CPU).',
        'It tries to enter a `synchronized` block whose monitor another thread holds: `BLOCKED`. It goes back to `RUNNABLE` once it gets the lock.',
        '`lock.wait()` releases the monitor and waits: `WAITING`, until `notify()` / `notifyAll()`. It then has to get the monitor back before it runs on. `join()` and `LockSupport.park()` also lead here.',
        '`Thread.sleep(100)` (or any wait with a timeout): `TIMED_WAITING`. It returns to `RUNNABLE` when the time is up. Sleeping keeps any locks the thread holds.',
        'When `run()` returns or throws, the thread is `TERMINATED`. A thread cannot be restarted: calling `start()` again throws `IllegalThreadStateException`.',
      ],
    },
    vi: {
      title: 'Các trạng thái của một thread',
      steps: [
        '`new Thread(task)` tạo ra object, nhưng chưa có thread nào chạy: trạng thái là `NEW`.',
        '`start()` chuyển nó sang `RUNNABLE`. Java dùng một trạng thái cho cả đang chạy lẫn sẵn sàng chạy (đang chờ CPU).',
        'Thread cố vào một khối `synchronized` mà monitor đang bị thread khác giữ: `BLOCKED`. Nó quay lại `RUNNABLE` khi lấy được lock.',
        '`lock.wait()` nhả monitor và chờ: `WAITING`, cho tới khi có `notify()` / `notifyAll()`. Sau đó nó phải lấy lại monitor mới chạy tiếp được. `join()` và `LockSupport.park()` cũng dẫn tới đây.',
        '`Thread.sleep(100)` (hoặc bất kỳ kiểu chờ nào có timeout): `TIMED_WAITING`. Hết thời gian thì nó quay lại `RUNNABLE`. Khi sleep, thread vẫn giữ các lock đang có.',
        'Khi `run()` trả về hoặc ném exception, thread ở trạng thái `TERMINATED`. Không thể chạy lại một thread: gọi `start()` lần nữa sẽ ném `IllegalThreadStateException`.',
      ],
    },
  },
}
