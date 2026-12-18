import type { TopicDefinition } from '../../types'

export const definition: TopicDefinition = {
  code: {
    block: `public class Counter {
    private final Object lock = new Object();
    private int count = 0;

    public void increment() {
        synchronized (lock) {
            count++;
        }
    }

    public int get() {
        synchronized (lock) {
            return count;
        }
    }
}`,
    method: `public class Inventory {
    private int stock = 10;
    private static int instances = 0;

    // Locks the current instance (this)
    public synchronized boolean reserve() {
        if (stock == 0) return false;
        stock--;
        return true;
    }

    // Locks Inventory.class
    public static synchronized void register() {
        instances++;
    }
}`,
    threads: `public static void main(String[] args) throws InterruptedException {
    Counter counter = new Counter();
    Runnable task = () -> {
        for (int i = 0; i < 10_000; i++) {
            counter.increment();
        }
    };

    Thread a = new Thread(task, "Thread A");
    Thread b = new Thread(task, "Thread B");
    a.start();
    b.start();
    a.join();
    b.join();

    System.out.println(counter.get()); // always 20000
}`,
    newLock: `// Wrong: every call creates a new lock, so nothing is protected
public void increment() {
    synchronized (new Object()) {
        count++;
    }
}

// Right: one shared lock for the shared field
private final Object lock = new Object();

public void increment() {
    synchronized (lock) {
        count++;
    }
}`,
    stringLock: `// Wrong: "LOCK" is interned and shared with any other code using it
synchronized ("LOCK") {
    count++;
}

// Right: a lock no other code can reach
private final Object lock = new Object();

synchronized (lock) {
    count++;
}`,
    slowWork: `public void refresh() {
    Config fresh = client.fetchConfig(); // slow call, no lock held
    synchronized (lock) {
        this.config = fresh;             // quick update under the lock
    }
}`,
    lazyInit: `private volatile PaymentClient client;

PaymentClient client() {
    PaymentClient local = client;
    if (local == null) {
        synchronized (this) {
            local = client;
            if (local == null) {
                client = local = PaymentClient.connect();
            }
        }
    }
    return local;
}`,
    cache: `@Service
public class RateCache {
    private final Map<String, BigDecimal> rates = new LinkedHashMap<>(16, 0.75f, true);

    public synchronized BigDecimal get(String currency) {
        return rates.get(currency);
    }

    public synchronized void put(String currency, BigDecimal rate) {
        rates.put(currency, rate);
        if (rates.size() > 100) {
            rates.remove(rates.keySet().iterator().next());
        }
    }
}`,
  },
  animation: {
    scene: 'synchronized',
    codeId: 'block',
    // Lines in the "block" snippet: 6 = synchronized (lock), 7 = count++, 8 = end of block
    steps: [{ line: 6 }, { line: 7 }, { line: 6 }, { line: 8 }, { line: 7 }],
  },
}
