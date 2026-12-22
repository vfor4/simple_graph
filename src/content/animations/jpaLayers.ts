import type { TopicAnimation } from '../types'

export const jpaLayersAnimation: TopicAnimation = {
  scene: 'jpaLayers',
  code: 'layers',
  // Lines in content/spring-data/jpa-hibernate-spring-data/code/layers.java:
  // 3 = orders.save, 6 = entityManager.persist, 10 = session.persist, 13 = flush to JDBC, 15 = executeUpdate, 17 = the database
  steps: [{ line: 3 }, { line: 6 }, { line: 10 }, { line: 13 }, { line: 15 }, { line: 17 }],
  text: {
    en: {
      name: 'Layers',
      title: 'One save() through Spring Data, JPA, Hibernate and JDBC',
      steps: [
        'You call `orders.save(order)` on an interface. Spring Data generated its implementation, `SimpleJpaRepository`, at startup.',
        '`save()` sees a new entity (its id is `null`) and calls the JPA API: `entityManager.persist(order)`. JPA is only interfaces; the object behind them is Hibernate\'s.',
        'Hibernate\'s `Session` puts `order` in the persistence context (it is now managed) and queues an insert. No SQL is sent: the database still has 0 rows. (Simplified: with `IDENTITY` ids the insert runs at once.)',
        'When the transaction commits, or before a query that needs the data, Hibernate flushes: it turns the queued action into SQL and hands it to JDBC.',
        'JDBC sends `insert into orders …` to the database on the transaction\'s connection. The row exists, but other transactions cannot see it yet.',
        'The commit makes the row permanent. Each layer added one job: Spring Data wrote the repository, JPA defined the API, Hibernate tracked the object and wrote the SQL, JDBC carried it.',
      ],
    },
    vi: {
      name: 'Các tầng',
      title: 'Một lần save() qua Spring Data, JPA, Hibernate và JDBC',
      steps: [
        'Bạn gọi `orders.save(order)` trên một interface. Spring Data đã sinh bản cài đặt của nó, `SimpleJpaRepository`, lúc khởi động.',
        '`save()` thấy entity mới (id là `null`) và gọi API của JPA: `entityManager.persist(order)`. JPA chỉ là các interface; đối tượng phía sau là của Hibernate.',
        '`Session` của Hibernate đưa `order` vào persistence context (giờ nó là managed) và xếp một lệnh insert vào hàng đợi. Chưa có SQL nào được gửi: database vẫn có 0 dòng. (Đơn giản hóa: với id `IDENTITY` lệnh insert chạy ngay.)',
        'Khi transaction commit, hoặc trước một truy vấn cần dữ liệu đó, Hibernate flush: chuyển hành động trong hàng đợi thành SQL và đưa cho JDBC.',
        'JDBC gửi `insert into orders …` tới database trên connection của transaction. Dòng đã tồn tại, nhưng các transaction khác chưa thấy được.',
        'Commit làm dòng được lưu vĩnh viễn. Mỗi tầng thêm một việc: Spring Data viết repository, JPA định nghĩa API, Hibernate theo dõi đối tượng và viết SQL, JDBC chuyển nó đi.',
      ],
    },
  },
}
