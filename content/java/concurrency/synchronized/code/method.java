public class Inventory {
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
}
