import type { TopicAnimation } from '../types'

export const hashMapAnimation: TopicAnimation = {
  scene: 'hashMap',
  code: 'putFlow',
  // Lines in content/java/collections/map/hashmap/code/putFlow.java: 1 = new, 3 = put, 4-8 = the steps of put, 10-12 = merge, computeIfAbsent, getOrDefault
  steps: [{ line: 1 }, { line: 3 }, { line: 4 }, { line: 5 }, { line: 6 }, { line: 7 }, { line: 10 }, { line: 11 }, { line: 12 }],
  text: {
    en: {
      title: 'What put does inside a HashMap',
      steps: [
        '`new HashMap<>()` does not allocate the bucket array yet. The table is created by the first `put`.',
        'The first `put` allocates a table of 16 buckets, the default capacity.',
        'Step 1: take the key\'s `hashCode()`. For `"apple"` it is 93029210.',
        'Step 2: mix the high 16 bits into the low bits with `h ^ (h >>> 16)`. Only the low bits choose the bucket, so this keeps the high bits useful.',
        'Step 3: `index = (16 - 1) & hash` keeps the last 4 bits, which gives bucket 1. Without step 2 it would have been bucket 10.',
        'Bucket 1 is empty, so a new node `"apple" = 3` goes there.',
        '`merge` lands in the same bucket, finds a node with the same hash, and `equals` matches, so it replaces the value: 3 + 2 = 5. No new node.',
        '`"pear"` lands in bucket 2, which is empty, so `computeIfAbsent` adds `"pear" = 0`.',
        '`"kiwi"` also lands in bucket 2. The map walks the bucket: the only node, `"pear"`, has a different hash, so there is no match. It returns 0 and adds nothing.',
      ],
    },
    vi: {
      title: 'put làm gì bên trong HashMap',
      steps: [
        '`new HashMap<>()` chưa cấp phát mảng bucket. Table chỉ được tạo ở lần `put` đầu tiên.',
        'Lần `put` đầu tiên cấp phát table gồm 16 bucket, là capacity mặc định.',
        'Bước 1: lấy `hashCode()` của key. Với `"apple"` là 93029210.',
        'Bước 2: trộn 16 bit cao vào các bit thấp bằng `h ^ (h >>> 16)`. Chỉ các bit thấp quyết định bucket, nên bước này giúp các bit cao vẫn có ích.',
        'Bước 3: `index = (16 - 1) & hash` giữ lại 4 bit cuối, ra bucket 1. Nếu bỏ bước 2 thì sẽ là bucket 10.',
        'Bucket 1 đang trống, nên node mới `"apple" = 3` được đặt vào đó.',
        '`merge` rơi vào cùng bucket, gặp node có cùng hash, và `equals` khớp, nên thay giá trị: 3 + 2 = 5. Không tạo node mới.',
        '`"pear"` rơi vào bucket 2 đang trống, nên `computeIfAbsent` thêm `"pear" = 0`.',
        '`"kiwi"` cũng rơi vào bucket 2. Map duyệt bucket: node duy nhất là `"pear"` có hash khác, nên không khớp. Kết quả là 0 và không thêm gì.',
      ],
    },
  },
}
