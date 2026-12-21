class Counter { int count; }

public class Demo {
    static Counter shared = new Counter();     // one object on the heap

    public static void main(String[] args) {
        Runnable task = () -> {
            int local = 0;                     // primitive: in this thread's stack
            Counter c = shared;                // reference on the stack, object on the heap
            local++;                           // changes only this thread's copy
            c.count++;                         // changes the one shared object
        };
        new Thread(task).start();              // Thread 1: gets its own stack
        new Thread(task).start();              // Thread 2: another stack, same heap
    }
}
