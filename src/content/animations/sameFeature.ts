import type { TopicAnimation } from '../types'

export const sameFeatureAnimation: TopicAnimation = {
  scene: 'sameFeature',
  steps: [{}, {}, {}, {}, {}, {}],
  text: {
    en: {
      title: 'The same chat feature as REST and as RPC',
      steps: [
        'One feature, two API styles: send a message to chat "demo", then receive live updates. REST on top, RPC (gRPC) below.',
        'REST thinks in resources. Messages are a collection under the chat\'s URL, and `POST` on a collection creates a new member.',
        'The answer is an HTTP status: `201 Created`, with a `Location` header pointing at the new message. Every HTTP tool, cache and proxy understands it.',
        'RPC thinks in functions. The client calls `PerformAction` with a `send_message` command. It also travels over HTTP (a `POST` to `/chat.v1.ChatService/PerformAction`), but the result is a gRPC status in the trailers, not the HTTP status.',
        'Live updates: REST is request → response, so it adds a separate Server-Sent Events endpoint next to the API. gRPC declares `StreamTimeline` with `stream` in the `.proto` and keeps that call open, sending `TimelineEvent`s as they happen.',
        'The style is one choice and the format another. gRPC is RPC + protobuf, most public APIs are REST + JSON, JSON-RPC and Connect are RPC + JSON, and REST with protobuf works but is rare.',
      ],
    },
    vi: {
      title: 'Cùng một tính năng chat theo kiểu REST và kiểu RPC',
      steps: [
        'Một tính năng, hai phong cách API: gửi một tin nhắn vào chat "demo", rồi nhận cập nhật trực tiếp. REST ở trên, RPC (gRPC) ở dưới.',
        'REST nghĩ bằng tài nguyên. Các tin nhắn là một tập hợp nằm dưới URL của chat, và `POST` lên một tập hợp sẽ tạo một phần tử mới.',
        'Câu trả lời là một HTTP status: `201 Created`, với header `Location` trỏ đến tin nhắn mới. Mọi công cụ HTTP, cache và proxy đều hiểu nó.',
        'RPC nghĩ bằng hàm. Client gọi `PerformAction` với lệnh `send_message`. Nó cũng đi qua HTTP (một `POST` đến `/chat.v1.ChatService/PerformAction`), nhưng kết quả là một status của gRPC trong trailer, không phải HTTP status.',
        'Cập nhật trực tiếp: REST là request → response, nên nó thêm một endpoint Server-Sent Events riêng bên cạnh API. gRPC khai báo `StreamTimeline` với `stream` trong file `.proto` và giữ lời gọi đó mở, gửi các `TimelineEvent` ngay khi chúng xảy ra.',
        'Phong cách là một lựa chọn, định dạng là một lựa chọn khác. gRPC là RPC + protobuf, phần lớn API công khai là REST + JSON, JSON-RPC và Connect là RPC + JSON, còn REST với protobuf vẫn được nhưng hiếm.',
      ],
    },
  },
}
