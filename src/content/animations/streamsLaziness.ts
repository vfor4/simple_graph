import type { TopicAnimation } from '../types'

export const streamsLazinessAnimation: TopicAnimation = {
  scene: 'streamsLaziness',
  code: 'laziness',
  // Lines in content/java/modern-java/streams/code/laziness.java: 2 = filter, 3 = map, 4 = findFirst, 11 = no terminal op
  steps: [{ line: 11 }, { line: 2 }, { line: 2 }, { line: 3 }, { line: 4 }],
  text: {
    en: {
      title: 'How a stream pulls elements one at a time',
      steps: [
        'Calling `filter` and `map` only describes the pipeline. Without a terminal operation such as `findFirst()`, nothing runs and nothing is printed.',
        '`findFirst()` pulls the first element. `"a"` enters `filter`, which prints `filter a`. Its length is 1, so it is dropped and never reaches `map`.',
        'The next element, `"bb"`, enters `filter` (`filter bb`) and passes.',
        '`"bb"` goes straight on to `map` before any other element is touched: `map bb` turns it into `"BB"`. Elements flow one at a time, not stage by stage.',
        '`findFirst()` has its result, `Optional[BB]`, and stops the pipeline. `"ccc"` and `"dddd"` are never filtered or mapped.',
      ],
    },
    vi: {
      title: 'Stream kéo từng phần tử một như thế nào',
      steps: [
        'Gọi `filter` và `map` chỉ mô tả pipeline. Không có thao tác kết thúc như `findFirst()` thì không có gì chạy và không in ra gì.',
        '`findFirst()` kéo phần tử đầu tiên. `"a"` đi vào `filter`, in ra `filter a`. Độ dài là 1 nên bị loại và không bao giờ tới `map`.',
        'Phần tử tiếp theo, `"bb"`, đi vào `filter` (`filter bb`) và được giữ lại.',
        '`"bb"` đi thẳng tới `map` trước khi phần tử nào khác được chạm tới: `map bb` biến nó thành `"BB"`. Phần tử chạy qua từng cái một, không phải chạy hết stage này rồi mới tới stage kia.',
        '`findFirst()` đã có kết quả `Optional[BB]` và dừng pipeline. `"ccc"` và `"dddd"` không bao giờ được filter hay map.',
      ],
    },
  },
}
