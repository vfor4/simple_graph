import type { TopicAnimation } from '../types'

export const varintAnimation: TopicAnimation = {
  scene: 'varint',
  code: 'varint',
  // Lines in content/system-design/rpc/serialization/code/varint.java:
  // 40 = writeVarint(150), 21 = the loop test, 22 = write low 7 bits | 0x80, 23 = shift,
  // 25 = write the last byte, 33 = readVarint puts each group back, 42 = the field on the wire
  steps: [{ line: 40 }, { line: 21 }, { line: 22 }, { line: 23 }, { line: 25 }, { line: 33 }, { line: 42 }],
  text: {
    en: {
      name: 'Varint: 150',
      title: 'How protobuf writes the number 150 as two bytes, 96 01',
      steps: [
        '150 in binary is `1001 0110`: 8 bits. A varint byte carries only 7 bits of the number; its top bit is kept for a flag that says whether another byte follows.',
        '150 is at least `0x80` (128), so it does not fit in 7 bits. Split it into 7-bit groups starting from the low end: `001 0110` (22) and what is left, `000 0001` (1).',
        'The low group is written first. Its top bit is set to 1, meaning "more bytes follow": `1001 0110` = `0x96`. (That this equals 150 in hex is a coincidence of numbers from 128 to 255.)',
        'Shift the 7 written bits away: `150 >>> 7` = 1.',
        '1 is below `0x80`, so it is the last byte, written with its top bit 0: `0000 0001` = `0x01`. 150 is `96 01`. Every number below 128 takes a single byte.',
        'Reading it back: `0x96` has its top bit set, so keep its low 7 bits (22) and read on; `0x01` has it clear, so it is the last group, worth 1 × 128. 22 + 128 = 150.',
        'On the wire the field gets its tag first: field 1, wire type 0 (varint) is `(1 << 3) | 0` = `08`. The field is `08 96 01`, 3 bytes. The same field in JSON, `{"id":150}`, is 10 bytes, and the digits still have to be parsed into a number.',
      ],
    },
    vi: {
      name: 'Varint: 150',
      title: 'Protobuf ghi số 150 thành hai byte 96 01 như thế nào',
      steps: [
        '150 ở dạng nhị phân là `1001 0110`: 8 bit. Một byte varint chỉ chở 7 bit của số; bit cao nhất được dành cho một cờ cho biết còn byte tiếp theo hay không.',
        '150 lớn hơn hoặc bằng `0x80` (128), nên không vừa 7 bit. Chia nó thành các nhóm 7 bit bắt đầu từ phía bit thấp: `001 0110` (22) và phần còn lại, `000 0001` (1).',
        'Nhóm thấp được ghi trước. Bit cao nhất của nó được bật lên 1, nghĩa là "còn byte nữa": `1001 0110` = `0x96`. (Việc số này bằng 150 ở hệ hex chỉ là sự trùng hợp của các số từ 128 đến 255.)',
        'Dịch bỏ 7 bit đã ghi: `150 >>> 7` = 1.',
        '1 nhỏ hơn `0x80`, nên đó là byte cuối, được ghi với bit cao nhất bằng 0: `0000 0001` = `0x01`. 150 là `96 01`. Mọi số nhỏ hơn 128 chỉ tốn một byte.',
        'Đọc ngược lại: `0x96` có bit cao được bật, nên giữ 7 bit thấp của nó (22) và đọc tiếp; `0x01` có bit cao bằng 0, nên đó là nhóm cuối, có giá trị 1 × 128. 22 + 128 = 150.',
        'Trên dây, field có tag đi trước: field 1, wire type 0 (varint) là `(1 << 3) | 0` = `08`. Field đó là `08 96 01`, 3 byte. Cùng field ấy ở JSON, `{"id":150}`, là 10 byte, và các chữ số vẫn phải được phân tích thành số.',
      ],
    },
  },
}
