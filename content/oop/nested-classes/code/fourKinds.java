public class Outer {
    private int count = 0;
    private static int created = 0;

    // 1. Static nested class: no Outer instance; can use Outer's static members, even private ones
    static class Counter {
        int next() { return ++created; }
    }

    // 2. Inner class (non-static member): every instance belongs to one Outer instance
    class Incrementer {
        void run() { count++; }      // means Outer.this.count++
    }

    void demo() {
        int step = 2;                // effectively final: never reassigned

        // 3. Local class: declared inside a block, can use effectively final locals
        class Stepper {
            int apply(int x) { return x + step; }
        }

        // 4. Anonymous class: declared and instantiated in one expression
        Runnable r = new Runnable() {
            @Override public void run() { count += step; }
        };

        new Stepper().apply(1);
        r.run();
    }
}

// From outside Outer:
Outer.Counter counter = new Outer.Counter();          // no Outer needed
Outer outer = new Outer();
Outer.Incrementer inc = outer.new Incrementer();      // needs an Outer instance
