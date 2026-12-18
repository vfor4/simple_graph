// HashSet is a thin wrapper around a HashMap
public class HashSet<E> {
    private transient HashMap<E, Object> map;
    private static final Object PRESENT = new Object();

    public boolean add(E e) {
        return map.put(e, PRESENT) == null;     // true if the key was new
    }

    public boolean contains(Object o) {
        return map.containsKey(o);
    }
}
// (simplified from the JDK source)
