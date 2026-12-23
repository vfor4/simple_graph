import type { TopicAnimation } from '../types'

export const tcpDeliveryAnimation: TopicAnimation = {
  scene: 'tcpDelivery',
  steps: [{}, {}, {}, {}, {}, {}],
  text: {
    en: {
      name: 'TCP delivery',
      title: 'How TCP turns lost packets into a complete, ordered byte stream',
      steps: [
        'The sending app writes one HTTP request. TCP cuts the bytes into segments and numbers them, and keeps a copy of each until the other side confirms it. Simplified: real TCP numbers every byte, not every segment.',
        'IP delivers segments on a best-effort basis. Here #1 and #3 arrive, and #2 is lost somewhere on the way. The receiver now has a gap.',
        'The receiver passes only the in-order part to its app (#1) and holds #3 back. Its acknowledgement names the next thing it needs: `ACK 2`, meaning "everything before 2 arrived".',
        'The sender retransmits #2 from its copy, after a timeout or after several acknowledgements that keep asking for 2.',
        'Now the bytes are complete and in order, so the app reads the rest. `ACK 4` tells the sender it can drop its copies. The app never saw the loss, only a little delay.',
        'Flow control: if the app stops reading, the receiver\'s buffer fills and it advertises `window = 0`. The sender must wait until there is room again, instead of flooding the receiver.',
      ],
    },
    vi: {
      name: 'TCP giao byte',
      title: 'TCP biến những gói tin bị mất thành một dòng byte đầy đủ, đúng thứ tự như thế nào',
      steps: [
        'Ứng dụng bên gửi ghi một HTTP request. TCP cắt các byte thành segment và đánh số chúng, và giữ một bản sao của mỗi segment cho đến khi phía bên kia xác nhận. Đơn giản hóa: TCP thật đánh số từng byte, không phải từng segment.',
        'IP giao segment theo kiểu cố gắng hết sức. Ở đây #1 và #3 đến nơi, còn #2 bị mất đâu đó trên đường. Bên nhận giờ có một khoảng trống.',
        'Bên nhận chỉ đưa phần đúng thứ tự cho ứng dụng của nó (#1) và giữ #3 lại. Lời xác nhận của nó ghi thứ tiếp theo nó cần: `ACK 2`, nghĩa là "mọi thứ trước 2 đã đến".',
        'Bên gửi gửi lại #2 từ bản sao của nó, sau một khoảng timeout hoặc sau vài lời xác nhận liên tục đòi 2.',
        'Giờ các byte đã đầy đủ và đúng thứ tự, nên ứng dụng đọc phần còn lại. `ACK 4` báo bên gửi rằng nó có thể bỏ các bản sao. Ứng dụng không hề thấy việc mất gói, chỉ thấy chậm đi một chút.',
        'Kiểm soát luồng: nếu ứng dụng ngừng đọc, bộ đệm của bên nhận đầy lên và nó báo `window = 0`. Bên gửi phải chờ đến khi có chỗ trở lại, thay vì làm ngập bên nhận.',
      ],
    },
  },
}
