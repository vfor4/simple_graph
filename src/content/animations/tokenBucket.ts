import type { TopicAnimation } from '../types'

export const tokenBucketAnimation: TopicAnimation = {
  scene: 'tokenBucket',
  code: 'tokenBucket',
  // Lines in content/system-design/fundamentals/rate-limiting/code/tokenBucket.java: 13 = start full, 18 = refill, 20 = reject, 21 = take a token
  steps: [{ line: 13 }, { line: 21 }, { line: 21 }, { line: 20 }, { line: 18 }],
  text: {
    en: {
      name: 'Token bucket',
      title: 'A token bucket: capacity 5, refill 1 per second',
      steps: [
        'The bucket starts full: 5 tokens.',
        'A request takes one token and is accepted. 4 left.',
        'A burst of 4 more requests at the same moment: all accepted, and the bucket is empty. Bursts up to the capacity are allowed.',
        'Half a second later another request arrives. `tryAcquire()` refills first: 0.5 tokens, less than 1, so it returns false and the filter answers 429.',
        'At t = 1 s the next call refills again: 0.5 + 0.5 = 1 token, enough to accept it. No background thread is needed: the refill is computed from the time since the last call.',
      ],
    },
    vi: {
      name: 'Token bucket',
      title: 'Token bucket: sức chứa 5, nạp lại 1 mỗi giây',
      steps: [
        'Bucket bắt đầu đầy: 5 token.',
        'Một request lấy một token và được chấp nhận. Còn 4.',
        'Thêm 4 request cùng lúc: tất cả được chấp nhận, bucket hết token. Cho phép burst tối đa bằng sức chứa.',
        'Nửa giây sau có thêm một request. `tryAcquire()` nạp lại trước: 0.5 token, nhỏ hơn 1, nên trả về false và filter trả 429.',
        'Tại t = 1 s, lời gọi tiếp theo lại nạp: 0.5 + 0.5 = 1 token, đủ để chấp nhận. Không cần thread chạy nền: lượng nạp được tính từ thời gian kể từ lần gọi trước.',
      ],
    },
  },
}
