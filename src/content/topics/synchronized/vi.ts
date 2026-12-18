import type { TopicText } from '../../types'

export const vi: TopicText = {
  reminder:
    '`synchronized` chỉ cho một thread giữ monitor lock của một đối tượng tại một thời điểm. Đoạn code được bảo vệ chạy lần lượt từng thread, và thay đổi của nó được thread tiếp theo lấy cùng lock nhìn thấy.',
  explanation: {
    intro:
      'Mỗi đối tượng Java có một lock tích hợp gọi là monitor. `synchronized` buộc thread phải lấy lock đó trước khi chạy một khối code và nhả lock khi chạy xong.',
    details: [
      'Khi một thread đến khối `synchronized`, nó cố lấy monitor của đối tượng trong ngoặc. Nếu chưa ai giữ, thread lấy lock và chạy tiếp. Nếu thread khác đang giữ, nó chuyển sang trạng thái BLOCKED cho đến khi lock được nhả.',
      'Lock được nhả tự động khi khối code kết thúc, dù chạy xong bình thường hay ném exception. Phương thức instance `synchronized` khóa `this`; phương thức static `synchronized` khóa đối tượng `Class`.',
      'Ngoài loại trừ lẫn nhau, `synchronized` còn đảm bảo tính hiển thị: mọi thứ một thread ghi trước khi nhả lock đều được thread tiếp theo lấy cùng lock nhìn thấy.',
    ],
    rules: [
      'Các thread chỉ loại trừ nhau khi khóa cùng một đối tượng.',
      'Lock có tính reentrant: thread đang giữ lock có thể vào lại mà không tự chặn chính mình.',
      'Giữ critical section thật ngắn. Mọi thread khác cần lock đều phải chờ.',
      'Thread đang BLOCKED chờ monitor không thể bị interrupt.',
    ],
    takeaways: [
      'Dùng để bảo vệ trạng thái dùng chung, có thể thay đổi, mà nhiều thread cùng đọc và ghi.',
      'Khóa trên một đối tượng private final do bạn kiểm soát.',
      'Khi cần timeout, fairness hay try-lock, hãy cân nhắc `ReentrantLock`.',
    ],
    note: '`synchronized` chỉ bảo vệ dữ liệu khi mọi truy cập vào dữ liệu đó đều đi qua cùng một lock, kể cả thao tác đọc.',
  },
  examples: [
    { codeId: 'block', title: 'Khối synchronized', description: 'Chỉ bảo vệ critical section bằng một đối tượng lock riêng. Hoạt ảnh đi theo ví dụ này.' },
    { codeId: 'method', title: 'Phương thức synchronized', description: 'Phương thức instance khóa `this`; phương thức static khóa class.' },
    { codeId: 'threads', title: 'Hai thread, một bộ đếm', description: 'Nếu không đồng bộ, kết quả in ra thường nhỏ hơn 20000.' },
  ],
  pitfalls: [
    {
      title: 'Khóa trên các đối tượng khác nhau',
      why: 'Mỗi đối tượng có monitor riêng. Nếu hai thread khóa hai instance khác nhau, hoặc một lock được tạo ngay trong phương thức, chúng không bao giờ chặn nhau.',
      fix: 'Dùng chung một đối tượng lock cho mọi đoạn code truy cập cùng dữ liệu, thường là một field private final.',
      codeId: 'newLock',
    },
    {
      title: 'Khóa trên String hoặc giá trị boxed',
      why: 'String literal và các giá trị Integer nhỏ được dùng chung trong toàn JVM, nên code không liên quan có thể khóa cùng đối tượng, gây tranh chấp hoặc deadlock.',
      fix: 'Khóa trên một Object private final mà code khác không truy cập được.',
      codeId: 'stringLock',
    },
    {
      title: 'Làm việc chậm bên trong lock',
      why: 'Gọi mạng, truy vấn database hay sleep trong khi giữ lock khiến mọi thread khác phải chờ, thông lượng giảm còn một request mỗi lúc.',
      fix: 'Làm phần chậm ở bên ngoài, sau đó chỉ khóa để đọc hoặc cập nhật trạng thái dùng chung.',
      codeId: 'slowWork',
    },
    {
      title: 'Quên đồng bộ thao tác đọc',
      why: 'Không có lock, thread đọc có thể thấy giá trị cũ hoặc cập nhật dở dang vì không có đảm bảo về tính hiển thị.',
      fix: 'Bảo vệ thao tác đọc bằng cùng lock, hoặc dùng `volatile` hay các lớp atomic cho giá trị đơn lẻ.',
    },
  ],
  useCases: [
    {
      title: 'Khởi tạo lười một client tốn tài nguyên',
      scenario: 'Một service chỉ tạo client nặng, ví dụ kết nối SDK, ở lần dùng đầu tiên. Nhiều thread xử lý request có thể gọi đến cùng lúc.',
      why: '`synchronized` kết hợp double-checked locking đảm bảo chỉ tạo một instance, còn `volatile` công bố instance đó một cách an toàn.',
      codeId: 'lazyInit',
    },
    {
      title: 'Cache nhỏ trong bộ nhớ của singleton bean',
      scenario: 'Một Spring singleton dùng `LinkedHashMap` làm LRU cache cho các tỷ giá vừa dùng. Mọi thread request dùng chung bean này.',
      why: '`LinkedHashMap` không thread-safe. Lock giữ cho đọc và ghi nhất quán mà không cần thêm thư viện.',
      codeId: 'cache',
    },
    {
      title: 'Giữ hai field luôn nhất quán',
      scenario: 'Aggregate đơn hàng cập nhật `reserved` và `available` cùng lúc. Thread đọc không bao giờ được thấy một field đã đổi còn field kia chưa.',
      why: 'Lớp atomic chỉ bảo vệ một giá trị. `synchronized` biến việc cập nhật nhiều field thành một bước duy nhất đối với các thread khác.',
    },
  ],
  animation: {
    title: 'Hai thread dùng chung một monitor',
    steps: [
      'Thread A đến `synchronized (lock)` và muốn vào khối code.',
      'Monitor đang trống, Thread A lấy lock và chạy critical section.',
      'Thread B cố vào nhưng lock đang do Thread A giữ. Thread B chuyển sang BLOCKED.',
      'Thread A rời khối code và tự động nhả lock.',
      'Thread B lấy được lock và vào khối code.',
    ],
  },
}
