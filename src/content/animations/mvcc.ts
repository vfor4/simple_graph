import type { TopicAnimation } from '../types'

export const mvccAnimation: TopicAnimation = {
  scene: 'mvcc',
  code: 'rowVersions',
  // Lines in content/database/transactions/mvcc/code/rowVersions.java: 7 = one version, 9 = UPDATE, 12 = old version, 13 = new version, 19 = VACUUM
  steps: [{ line: 7 }, { line: 9 }, { line: 12 }, { line: 13 }, { line: 19 }],
  text: {
    en: {
      title: 'An UPDATE writes a new row version',
      steps: [
        'Row `id = 1` has one version. Its hidden columns say who created it (`xmin = 1000`) and that nobody has replaced it yet (`xmax = 0`).',
        'Transaction 1005 runs `UPDATE ... SET stock = 9`. Postgres does not overwrite the row: it writes a new version with `xmin = 1005` and sets `xmax = 1005` on the old one.',
        'A snapshot taken before 1005 commits still sees the old version, `stock = 10`. Readers never wait for the writer, so no read locks are needed.',
        'After 1005 commits, new snapshots see the new version, `stock = 9`. Once no snapshot can see the old version any more, it is dead.',
        '`VACUUM` (usually autovacuum) removes dead versions so the space can be reused. A long-running transaction keeps old versions visible and delays this.',
      ],
    },
    vi: {
      title: 'UPDATE ghi ra một phiên bản row mới',
      steps: [
        'Row `id = 1` có một phiên bản. Các cột ẩn cho biết ai tạo ra nó (`xmin = 1000`) và chưa ai thay thế nó (`xmax = 0`).',
        'Transaction 1005 chạy `UPDATE ... SET stock = 9`. Postgres không ghi đè row: nó ghi một phiên bản mới với `xmin = 1005` và đặt `xmax = 1005` cho phiên bản cũ.',
        'Snapshot được lấy trước khi 1005 commit vẫn thấy phiên bản cũ, `stock = 10`. Reader không bao giờ phải chờ writer, nên không cần read lock.',
        'Sau khi 1005 commit, các snapshot mới thấy phiên bản mới, `stock = 9`. Khi không còn snapshot nào thấy được phiên bản cũ, nó trở thành dead.',
        '`VACUUM` (thường là autovacuum) xóa các phiên bản dead để tái sử dụng chỗ trống. Một transaction chạy lâu sẽ giữ phiên bản cũ còn thấy được và làm chậm việc này.',
      ],
    },
  },
}
