import type { TopicAnimation } from '../types'

export const encodeHelloAnimation: TopicAnimation = {
  scene: 'encodeHello',
  code: 'encodeHello',
  // Lines in content/system-design/rpc/serialization/code/encodeHello.java:
  // 3 = the object, 8 = the JSON bytes, 12 = tag, 13 = length, 14 = value, 17 = parseFrom
  steps: [{ line: 3 }, { line: 8 }, { line: 12 }, { line: 13 }, { line: 14 }, { line: 17 }],
  text: {
    en: {
      name: 'JSON vs protobuf',
      title: 'The same message, { text: "hi" }, as JSON bytes and as protobuf bytes',
      steps: [
        'One object, `Hello { text: "hi" }`, and its schema: field `text` has the number 1. Both the sender and the receiver have a copy of this schema. Now turn the object into bytes, two ways.',
        'JSON writes the characters, and the bytes are those characters in UTF-8: 13 bytes. `74 65 78 74` spells the field name `text`, and it travels inside every message.',
        'Protobuf starts with a tag: the field number shifted left by 3, plus the wire type. Field 1, wire type 2 (length-delimited, used for strings): `(1 << 3) | 2` = 10 = `0a`. One byte, and no name.',
        'Then the length of the value: `02`, 2 bytes. With it the reader knows exactly where the value ends, without looking for a closing quote.',
        'Then the value: `68 69`, "hi" in UTF-8, the same bytes JSON used. The whole message is 4 bytes, against 13.',
        'The receiver reads tag `0a`: field 1, length-delimited. Its own copy of the schema says field 1 is `text`. Without the schema, these 4 bytes say only "field 1 holds 2 bytes"; JSON could be read by anyone. That is the trade-off.',
      ],
    },
    vi: {
      name: 'JSON và protobuf',
      title: 'Cùng một message, { text: "hi" }, dưới dạng byte JSON và byte protobuf',
      steps: [
        'Một object, `Hello { text: "hi" }`, và schema của nó: field `text` mang số 1. Cả bên gửi lẫn bên nhận đều có một bản của schema này. Giờ hãy biến object thành byte, theo hai cách.',
        'JSON ghi các ký tự, và byte chính là các ký tự đó theo UTF-8: 13 byte. `74 65 78 74` là tên field `text`, và nó đi kèm trong mọi message.',
        'Protobuf bắt đầu bằng một tag: số field dịch trái 3 bit, cộng với wire type. Field 1, wire type 2 (có tiền tố độ dài, dùng cho chuỗi): `(1 << 3) | 2` = 10 = `0a`. Một byte, và không có tên.',
        'Tiếp theo là độ dài của giá trị: `02`, 2 byte. Nhờ nó bên đọc biết chính xác giá trị kết thúc ở đâu, không cần tìm dấu nháy đóng.',
        'Rồi đến giá trị: `68 69`, "hi" theo UTF-8, đúng những byte mà JSON đã dùng. Cả message là 4 byte, so với 13.',
        'Bên nhận đọc tag `0a`: field 1, có tiền tố độ dài. Bản schema của chính nó cho biết field 1 là `text`. Không có schema, 4 byte này chỉ nói "field 1 chứa 2 byte"; còn JSON thì ai cũng đọc được. Đó là sự đánh đổi.',
      ],
    },
  },
}
