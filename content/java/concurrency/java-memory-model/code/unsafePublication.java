class Holder {
    private int n;
    Holder(int n) { this.n = n; }
    void check() {
        if (n != n) throw new AssertionError("impossible?");   // can fail in theory
    }
}

class Unsafe {
    public Holder holder;                 // plain, non-final, non-volatile
    void init() { holder = new Holder(42); }
}
// Another thread may see `holder` != null but `n` still 0, because the write
// of the reference can become visible before the constructor's write.
// Fix: make n final, make holder volatile, or publish under a lock.
