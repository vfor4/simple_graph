import type { TopicAnimation } from '../types'

export const slidingWindowAnimation: TopicAnimation = {
  scene: 'slidingWindow',
  code: 'slidingWindow',
  // Lines in content/system-design/fundamentals/rate-limiting/code/slidingWindow.java:
  // 17 = the fixed window `now` falls in, 19 = previous window's count kept, 24 = weighted estimate, 25 = reject over the limit
  steps: [{ line: 17 }, { line: 17 }, { line: 24 }, { line: 19 }, { line: 25 }, { line: 24 }],
  text: {
    en: {
      name: 'Sliding window',
      title: 'A burst at a window boundary: fixed window vs sliding window counter, limit 5 per second',
      steps: [
        'Fixed window first. A client sends a burst of 5 requests at t = 0.9 s, just before the window 0–1 s ends. The count reaches 5, the limit, so all pass.',
        'At t = 1.1 s a new window starts with a count of 0, so a second burst of 5 passes too: 10 requests in 0.2 s, twice the limit.',
        'Same traffic with a sliding window counter. At t = 0.9 s there is no previous window, so the estimate is just the current count: the 5th request sees 4 + 1 ≤ 5 and passes.',
        'At t = 1.1 s a new fixed window begins, but its counter keeps the old one\'s count as `previous` = 5. The last second still overlaps 90% of the old window, so the estimate is 5 × 0.9 + 0 = 4.5.',
        '4.5 + 1 = 5.5 is over the limit, so the whole second burst is rejected with 429. The boundary burst is gone.',
        'At t = 1.5 s only half of the old window overlaps: 5 × 0.5 = 2.5. Two more requests pass (2.5, then 3.5), a third would make 5.5 and is rejected. Simplified: the counter assumes the previous window\'s requests were spread evenly, so the result is a close estimate, not an exact count.',
      ],
    },
    vi: {
      name: 'Sliding window',
      title: 'Burst tại ranh giới cửa sổ: fixed window so với sliding window counter, giới hạn 5 mỗi giây',
      steps: [
        'Trước hết là fixed window. Một client gửi burst 5 request tại t = 0.9 s, ngay trước khi cửa sổ 0–1 s kết thúc. Bộ đếm đạt 5, đúng giới hạn, nên tất cả đều qua.',
        'Tại t = 1.1 s một cửa sổ mới bắt đầu với bộ đếm bằng 0, nên burst thứ hai gồm 5 request cũng qua: 10 request trong 0.2 s, gấp đôi giới hạn.',
        'Cùng lưu lượng đó với sliding window counter. Tại t = 0.9 s chưa có cửa sổ trước, nên ước lượng chỉ là bộ đếm hiện tại: request thứ 5 thấy 4 + 1 ≤ 5 và được qua.',
        'Tại t = 1.1 s một fixed window mới bắt đầu, nhưng bộ đếm giữ số của cửa sổ cũ làm `previous` = 5. Một giây gần nhất vẫn trùng 90% cửa sổ cũ, nên ước lượng là 5 × 0.9 + 0 = 4.5.',
        '4.5 + 1 = 5.5 vượt giới hạn, nên cả burst thứ hai bị từ chối với 429. Burst tại ranh giới không còn nữa.',
        'Tại t = 1.5 s chỉ còn một nửa cửa sổ cũ trùng: 5 × 0.5 = 2.5. Thêm hai request được qua (2.5, rồi 3.5), request thứ ba sẽ thành 5.5 và bị từ chối. Đây là mô hình đơn giản hóa: bộ đếm giả định các request của cửa sổ trước rải đều, nên kết quả là ước lượng gần đúng, không phải số đếm chính xác.',
      ],
    },
  },
}
