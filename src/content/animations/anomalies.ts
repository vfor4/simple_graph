import type { TopicAnimation } from '../types'

export const anomaliesAnimation: TopicAnimation = {
  scene: 'anomalies',
  code: 'anomalies',
  // Lines in content/database/transactions/isolation-levels/code/anomalies.java: 5-7 = non-repeatable read, 12 = phantom, 21 = write skew
  steps: [{ line: 5 }, { line: 6 }, { line: 7 }, { line: 7 }, { line: 12 }, { line: 21 }],
  text: {
    en: {
      title: 'Read anomalies in PostgreSQL, step by step',
      steps: [
        'T1 reads the balance: 100.',
        'T2 updates it to 50 and commits.',
        'In `READ COMMITTED` every statement takes a fresh snapshot, so T1 reads again and gets 50: a non-repeatable read.',
        'The same steps in `REPEATABLE READ`: T1 keeps the snapshot taken at its first query and still sees 100, although 50 is committed.',
        'Phantom read: T1 counts today\'s orders (10), T2 inserts one and commits, T1 counts again. `READ COMMITTED` gives 11, `REPEATABLE READ` still 10.',
        'Write skew: Ann and Bob are on call. T1 and T2 both count 2, so each lets one doctor go off call, on different rows. Nobody is left on call. Only `SERIALIZABLE` detects this: one transaction fails with 40001 and must retry.',
      ],
    },
    vi: {
      title: 'Các bất thường khi đọc trong PostgreSQL, từng bước',
      steps: [
        'T1 đọc balance: 100.',
        'T2 cập nhật thành 50 và commit.',
        'Ở `READ COMMITTED` mỗi câu lệnh lấy một snapshot mới, nên T1 đọc lại và được 50: non-repeatable read.',
        'Cũng các bước đó ở `REPEATABLE READ`: T1 giữ snapshot lấy ở câu query đầu tiên và vẫn thấy 100, dù 50 đã được commit.',
        'Phantom read: T1 đếm order hôm nay (10), T2 insert thêm một và commit, T1 đếm lại. `READ COMMITTED` ra 11, `REPEATABLE READ` vẫn là 10.',
        'Write skew: Ann và Bob đang trực. T1 và T2 cùng đếm được 2, nên mỗi bên cho một bác sĩ nghỉ trực, trên hai row khác nhau. Không còn ai trực. Chỉ `SERIALIZABLE` phát hiện được: một transaction lỗi với 40001 và phải retry.',
      ],
    },
  },
}
