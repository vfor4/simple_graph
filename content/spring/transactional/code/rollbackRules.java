@Service
public class OrderService {
    @Transactional
    public void failUnchecked() {
        jdbc.update("insert into orders values ('r1')");
        throw new IllegalStateException();       // RuntimeException: rolled back
    }

    @Transactional
    public void failChecked() throws IOException {
        jdbc.update("insert into orders values ('c1')");
        throw new IOException();                 // checked: COMMITTED, the row stays
    }

    @Transactional(rollbackFor = Exception.class)
    public void failCheckedRollback() throws IOException {
        jdbc.update("insert into orders values ('c2')");
        throw new IOException();                 // rolled back because of rollbackFor
    }
}

// Table afterwards: [c1]
